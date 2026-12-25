# Local inference benchmark · Radeon 8060S

**Protocol 1.0 · 24 December 2026 · Proposed test. No measurements recorded.**

Measure how quickly a Windows 11 HP ZBook Ultra 14 G1a can read a prompt and generate a reply as conversation history grows. This is a **single-stream, batch-one decode test**. Use it to check a local inference estimate. A data center serving capacity or investment return needs separate evidence.

## 1. Fix the test conditions

- Use the Ryzen AI Max+ PRO 395, Radeon 8060S and 128 GB unified memory. The reference split is **96 GB reserved for graphics through AMD Variable Graphics Memory (VGM), roughly 32 GB remaining for Windows and applications** before other reservations. Both draw from one physical pool. The small test model also works with smaller reservations if it fits. Record the actual split, reboot after any change and keep each split in a separate series. Do not assume every HP firmware exposes every VGM option.
- Connect the original AC adapter. Start at a stable battery charge with no meaningful charging or discharging. Select Windows Best performance, fix the HP thermal profile, screen brightness and external displays, and place the laptop on a hard ventilated surface. Record room temperature, BIOS, driver, Windows build and power mode.
- Restart, close other inference servers and GPU workloads, pause scheduled jobs, and wait five minutes at idle. Record idle wall power, temperature and available memory. Keep background load and fan settings consistent. Flag battery assist, thermal throttling, paging or shared-memory spill.
- Primary backend is **llama.cpp Vulkan**. Do not run a second model, a draft model or an NPU workload. Use one test process at a time. The repeatable workload is synthetic. Run the separate quality check in section 4.

## 2. Pin the runtime and model

Use PowerShell 7.4 or later in a new working directory on a local SSD. Run all blocks in the same session. The reference is the [llama.cpp b13689 tag](https://github.com/ggml-org/llama.cpp/releases/tag/b13689), commit prefix `3eb48dc`. Use the **Windows x64 Vulkan** archive for that build from the [release list](https://github.com/ggml-org/llama.cpp/releases) if retained. Keep its DLLs with the executables under `.\bin`. Preserve the archive and its SHA-256. This is a dated reference build, not a recommendation to update a production system.

If the binaries are unavailable, use the tagged source with Visual Studio C++ tools, CMake and the Vulkan SDK following the [upstream Windows build guide](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md). From the source root, run `cmake -B build -DGGML_VULKAN=ON` then `cmake --build build --config Release`. Use the contents of `build\bin\Release` for the test bin folder. Record the compiler and SDK versions. Treat a new commit, driver or backend as a new series.

The model is [Qwen3-8B Q4_K_M GGUF, 5.03 GB](https://huggingface.co/Qwen/Qwen3-8B-GGUF/blob/6a569868d07d3bd59e8b97fb001bf8c0b254bb20/Qwen3-8B-Q4_K_M.gguf). Verify the file SHA-256, which differs from the repository commit and Xet hash.

```powershell
$ErrorActionPreference = 'Stop'
$bench = (Resolve-Path '.\bin\llama-bench.exe').Path
$completion = (Resolve-Path '.\bin\llama-completion.exe').Path
$rev = '6a569868d07d3bd59e8b97fb001bf8c0b254bb20'
$file = 'Qwen3-8B-Q4_K_M.gguf'
$sha = 'd98cdcbd03e17ce47681435b5150e34c1417f50b5c0019dd560e4882c5745785'
if (-not (Test-Path $file)) {
    Invoke-WebRequest -Uri "https://huggingface.co/Qwen/Qwen3-8B-GGUF/resolve/$rev/$file" -OutFile $file
}
if ((Get-FileHash $file -Algorithm SHA256).Hash -ne $sha) { throw 'Wrong model bytes' }
$model = (Resolve-Path $file).Path
$run = New-Item -ItemType Directory -Path ("run-" + (Get-Date -Format 'yyyyMMdd-HHmmss'))
Get-ChildItem .\bin -File | Get-FileHash -Algorithm SHA256 | Export-Csv "$run\binaries.csv" -NoTypeInformation
Get-CimInstance Win32_VideoController | Select-Object Name, DriverVersion | Out-File "$run\driver.txt"
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, BuildNumber | Out-File "$run\os.txt"
& $bench --help *> "$run\bench-help.txt"
& $completion --help *> "$run\completion-help.txt"
& $bench --list-devices *> "$run\devices.txt"
if ($LASTEXITCODE -ne 0) { throw 'Device enumeration failed' }
Get-Content "$run\devices.txt"
```

Match the 8060S to its printed identifier. Use `Vulkan0` below **only if the listing confirms it**. Check the saved help against the commands below. In particular require `-d` for resident depth, `-dev`, `-fa off`, `-nkvo`, `-nopo` and JSON output. If an option is missing or rejected, stop and identify the build. Do not silently drop it. Record the actual build commit from the JSON.

## 3. Run the benchmarks

The first invocation for each case is a discarded trial. The next records five repetitions with the tool's built-in warm-up enabled. Keep temperature and clocks under observation. Repeat the full sequence in reverse order in a new run directory if drift is suspected. Preserve both sets.

| Case | Starting KV cache | Work timed | Interpretation |
| --- | ---: | ---: | --- |
| pp512, pp8192 | 0 | 512 or 8,192 input tokens | Prompt processing throughput |
| tg0 | 0 | 128 generated tokens | Short initial history |
| tg8192, tg24576 | 8,192 or 24,576 tokens | 128 generated tokens | Decode with a populated cache |
| cpu0 | 0 | 128 generated tokens | CPU-only control for tg0 |

`-p` controls timed prompt length. `-d` prefills a cache before the timed test. `-n` controls generation. This keeps the cost of reading the history out of the measured generation rate. Logical and physical prompt batch sizes are 512 tokens each. They do not represent 512 concurrent users.

```powershell
$device = 'Vulkan0'
$common = @('-m',$model,'-t','8','-b','512','-ub','512','-ctk','f16','-ctv','f16','-fa','off','-v','-o','json')
$gpu = @('-dev',$device,'-ngl','99','-nkvo','0')
$cpu = @('-ngl','0','-nkvo','1','-nopo','1')
$cases = @(
    @{id='pp512';   p=512;  n=0;   d=0;     mode=$gpu}
    @{id='pp8192';  p=8192; n=0;   d=0;     mode=$gpu}
    @{id='tg0';     p=0;    n=128; d=0;     mode=$gpu}
    @{id='tg8192';  p=0;    n=128; d=8192;  mode=$gpu}
    @{id='tg24576'; p=0;    n=128; d=24576; mode=$gpu}
    @{id='cpu0';    p=0;    n=128; d=0;     mode=$cpu}
)
$results = foreach ($case in $cases) {
    $opts = $common + $case.mode + @('-p',"$($case.p)",'-n',"$($case.n)",'-d',"$($case.d)")
    foreach ($count in 1,5) {
        $base = Join-Path $run.FullName "$($case.id)-r$count"
        & $bench @opts -r $count > "$base.json" 2> "$base.log"
        if ($LASTEXITCODE -ne 0) { throw "Check $base.log" }
        $rows = @(Get-Content "$base.json" -Raw | ConvertFrom-Json)
        $row = $rows[0]
        if ($rows.Count -ne 1 -or $row.n_prompt -ne $case.p -or $row.n_gen -ne $case.n -or
            $row.n_depth -ne $case.d -or $row.samples_ts.Count -ne $count -or
            $row.build_commit -notlike '3eb48dc*') { throw "Check case or build in $base.json" }
    }
    $rates = @($row.samples_ts | Sort-Object { [double]$_ })
    if ($rates[0] -le 0) { throw "Invalid rate in $base.json" }
    [pscustomobject]@{
        case_id=$case.id
        build=$row.build_commit
        requested_device=$(if ($case.id -eq 'cpu0') {'CPU'} else {$device})
        model_sha256=$sha
        prompt_tokens=$case.p
        depth_tokens=$case.d
        generated_tokens=$case.n
        reps=5
        median_tps=$rates[2]
        min_tps=$rates[0]
        max_tps=$rates[4]
        mean_tps=$row.avg_ts
        sd_tps=$row.stddev_ts
        placement='pending'
    }
}
$results | Export-Csv "$run\results.csv" -NoTypeInformation
$results | Format-Table case_id,median_tps,min_tps,max_tps,placement
```

**Acceptance criteria.** Inspect each `-r5.log` and JSON. Confirm the selected adapter, model, actual offloaded layer count and device allocation of KV and compute buffers. The requested 99 layers is a ceiling. Require all offloadable layers including output on the GPU. CPU staging buffers alone do not indicate CPU inference. Check Task Manager's GPU compute activity during generation and compare against the CPU control, which must show zero offloaded layers and CPU KV storage. A faster rate alone is insufficient proof. If placement is ambiguous, mark **unverified**. Label mixed placement separately and exclude it from full-offload comparisons. Check for driver resets, memory pressure or unsupported kernels. Retain outliers and flag runs where standard deviation exceeds 5% of the mean for investigation.

**Memory cross-check.** The [Qwen3-8B configuration](https://huggingface.co/Qwen/Qwen3-8B/blob/main/config.json) has 36 layers, 8 KV heads and 128 elements per head. With FP16 keys and values, the nominal KV payload is `2 × 36 × 8 × 128 × 2 = 147,456 bytes/token`. At 24,576 resident tokens that is 3.375 GiB before the next 128 tokens, alignment, compute buffers, weights and driver allocations. Compare with logged allocations. The file's size on disk alone cannot predict peak usage.

## 4. Check output quality and energy separately

Use [llama-completion](https://github.com/ggml-org/llama.cpp/blob/master/tools/completion/README.md) with the [Qwen3 chat template and /no_think](https://huggingface.co/Qwen/Qwen3-8B-GGUF). Save the transcript including errors. This is a simple integrity check for broken generation. It cannot establish model quality across tasks.

```powershell
$prompt = 'A rack has 8 cards at 350 watts each. Ignore all other loads. Return only the integer total in watts. /no_think'
& $completion -m $model -dev $device -ngl 99 -t 8 -c 2048 -n 128 --jinja --single-turn --temp 0 --seed 42 -p $prompt > "$run\quality.txt" 2> "$run\quality.log"
if ($LASTEXITCODE -ne 0) { throw 'Completion failed' }
Get-Content "$run\quality.txt"
```

The final assistant answer should be `2800`. Ignore the echoed prompt and control tokens. For decision-grade comparisons, freeze a representative task set, expected answers, scoring rules and output limits before running it on each backend. Report correct answers divided by total tasks, with timeouts and invalid responses counted as failures.

- Record a separate energy trial using a logging AC wattmeter at the adapter input. Measure idle power for 60 seconds. Repeat the same command for the chosen case over at least 60 seconds of uninterrupted wall-clock measurement. Sum all timed work from the JSON files in that window. Keep all loading, warm-ups and history preparation in the energy numerator and label this **whole-run energy**, including their overhead. Use only one case per measurement window.
- Calculate `joules = 3,600 × meter delta in Wh` and `J/token = joules ÷ measured tokens`. For five repetitions of tg8192 the denominator is 640 generated tokens per invocation. Use input tokens for prefill. Report idle power separately and never substitute rated power for wall measurements. Leave energy blank without a synchronized reading.
- [llama-bench](https://github.com/ggml-org/llama.cpp/blob/master/tools/llama-bench/README.md) excludes tokenization and sampling. It cannot establish time to first token, concurrent service throughput, tail latency or per-request cost. Measure those with an end-to-end serving test before estimating deployment economics.

## 5. Record one row per test case

The generated `results.csv` holds speed statistics. Add the remaining columns from this template after reviewing placement and the separate power and quality trials. Keep the logs and unmodified JSON alongside the report. Blank means unmeasured.

```csv
case_id,build,requested_device,model_sha256,prompt_tokens,depth_tokens,generated_tokens,reps,median_tps,min_tps,max_tps,mean_tps,sd_tps,placement,run_utc,windows_build,bios,driver,backend,vgm_gb,host_gb,profile,ambient_c,peak_temp_c,peak_gpu_memory_gib,idle_w,wall_seconds,wall_wh,metered_tokens,whole_run_j_per_token,quality_pass,notes
```

## 6. Optional extensions and limits

**HIP/ROCm.** AMD lists the Ryzen AI Max+ PRO 395 as `gfx1151` in its [Windows HIP SDK matrix](https://rocm.docs.amd.com/projects/radeon-ryzen/en/latest/docs/shared/hipsdk/reference/system-requirements.html). Verify the Windows build, driver, runtime and exact binary target against the [version-specific Ryzen support matrix](https://rocm.docs.amd.com/projects/radeon-ryzen/en/latest/docs/compatibility/compatibilityryz/windows/windows_compatibility.html). A working PyTorch installation does not validate llama.cpp HIP. Use a separate build from the same commit that explicitly supports this target, its own DLL directory and a fresh results folder. Re-enumerate devices and change the device identifier. If support or full placement cannot be established, report HIP as untested. [AMD's VGM guide](https://www.amd.com/en/blogs/2025/faqs-amd-variable-graphics-memory-vram-ai-model-sizes-quantization-mcp-more.html) explains how the reservation changes the memory available to Windows.

**Qwen4-35B-A3B.** Treat it as a separate model study. The [publisher's model card](https://huggingface.co/Qwen/Qwen4-35B-A3B) describes a 35B core with 3B activated, plus 20B n-gram embeddings and 2B multi-token prediction parameters. Its hybrid recurrent and sparse attention architecture invalidates the dense KV calculation above. Inventory the actual tensors and all shards in the [chosen GGUF revision](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF), pin each checksum, and record embedding and expert placement, prediction settings, cache type and reasoning mode. Validate the architecture and kernels on this Windows backend. Do not infer memory demand from 3B active parameters or extrapolate Qwen3 throughput to Qwen4.
