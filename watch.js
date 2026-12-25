// Evidence reviewed 2026-12-24. Signals describe hypotheses. Proof fields name the next test.
const watch = [
  {
    "vendor": "AWS",
    "name": "Trainium3SR (Trainium3 + SRAM chip)",
    "region": "US",
    "lever": "Speed",
    "signal": "AWS says Trainium3SR pairs Trainium3 for prompt processing with an SRAM-based chip for token generation. It is in limited preview.",
    "proof": "Measure time to the first and last token on the paired service against Trainium3 alone.",
    "url": "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Cerebras",
    "name": "WSE-3",
    "region": "US",
    "lever": "Speed",
    "signal": "Cerebras keeps model data in fast memory across a wafer to accelerate generation. Its published bandwidth covers the entire wafer.",
    "proof": "A customer sustains faster replies at peak traffic after including prompt processing and network time.",
    "url": "https://www.cerebras.ai/blog/disaggregated-inference",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Groq / NVIDIA",
    "name": "Groq 3 LPX + Vera Rubin",
    "region": "US",
    "lever": "Speed",
    "signal": "NVIDIA assigns attention to Rubin GPUs and other model layers to Groq processors. The design aims to reduce pauses between tokens.",
    "proof": "Show more consistent token delivery than Rubin alone on the same model under load.",
    "url": "https://developer.nvidia.com/blog/inside-nvidia-groq-3-lpx-the-low-latency-inference-accelerator-for-the-nvidia-vera-rubin-platform/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "d-Matrix",
    "name": "Corsair",
    "region": "US",
    "lever": "Both",
    "signal": "Corsair performs calculations inside a small, fast memory tier backed by larger, slower memory. The product brief labels its cost estimates preliminary.",
    "proof": "Publish cost per completed request as the model grows beyond the fast memory tier.",
    "url": "https://d-matrix.ai/pdf/d-Matrix-Corsair-Product-Brief-FINAL.pdf",
    "checked": "2026-12-24"
  },
  {
    "vendor": "SambaNova / Intel",
    "name": "SN50 + D270",
    "region": "US",
    "lever": "Both",
    "signal": "Intel outlines an air-cooled system where D270 reads prompts and SN50 generates replies. The split could keep each processor busy.",
    "proof": "A customer cuts cost per response after counting both processors and the transfer of context between them.",
    "url": "https://www.intel.com/content/www/us/en/newsroom/news/data-center/why-intel-gpu-d270-belongs-in-the-hpc-conversation.html",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Etched",
    "name": "Frontier Inference Clusters",
    "region": "US",
    "lever": "Speed",
    "signal": "Etched describes a shared memory pool across chips to reduce delays during generation. The company reports customer validation work.",
    "proof": "Independent tests show shorter gaps between tokens as the model spans more chips.",
    "url": "https://www.etched.com/progress/frontier-inference-clusters",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Positron",
    "name": "Asimov",
    "region": "US",
    "lever": "Cost",
    "signal": "Positron plans to use high-capacity LPDDR5X memory so a large model could fit on fewer chips. Its cost advantage remains a forecast.",
    "proof": "Customers receive production systems and document lower cost per token at equal response time.",
    "url": "https://www.positron.ai/asimov",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Fractile",
    "name": "Long-context inference",
    "region": "UK",
    "lever": "Speed",
    "signal": "Fractile aims to speed up very long generation tasks by addressing memory bandwidth limits. Its published goal still needs a hardware benchmark.",
    "proof": "Release a reproducible test showing sustained per-user speed as the conversation grows.",
    "url": "https://fractile.com/manifesto",
    "checked": "2026-12-24"
  },
  {
    "vendor": "MatX",
    "name": "MatX One",
    "region": "US",
    "lever": "Speed",
    "signal": "MatX proposes keeping model weights in fast on-chip memory and conversation state in high-bandwidth memory. This could sustain fast replies with long prompts.",
    "proof": "An operator verifies speed on a large model and discloses how many chips store the weights.",
    "url": "https://matx.com/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "OpenAI / Broadcom",
    "name": "Jalapeño",
    "region": "US",
    "lever": "Both",
    "signal": "OpenAI reports early efficiency gains from reducing data movement in its custom inference chip. Final results remain pending in the announcement.",
    "proof": "Report useful answers per kilowatt-hour and cost per answer on a production deployment.",
    "url": "https://openai.com/index/openai-broadcom-jalapeno-inference-chip/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "FuriosaAI",
    "name": "RNGD",
    "region": "Korea",
    "lever": "Cost",
    "signal": "FuriosaAI and LG U+ launched an EXAONE server designed for existing air-cooled racks. Avoiding a cooling retrofit could lower deployment cost.",
    "proof": "A buyer documents lower lifetime cost at the same response quality and daily volume.",
    "url": "https://furiosa.ai/blog/lg-u-and-furiosaai-unveil-the-sovereign-ai-appliance",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Rebellions",
    "name": "Rebel100",
    "region": "Korea",
    "lever": "Speed",
    "signal": "Rebellions says Rebel100 loads conversation data before the next step needs it. This targets delays in long conversations.",
    "proof": "A serving test shows smaller pauses between tokens at long context with many concurrent users.",
    "url": "https://rebellions.ai/rebellions-product/rebel100/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "HyperAccel",
    "name": "Bertha",
    "region": "Korea",
    "lever": "Both",
    "signal": "HyperAccel says its LPU design reuses model weights across cores and overlaps data exchange with computing. It does not tie these claims to Bertha specs.",
    "proof": "Publish Bertha measurements for response time and energy per answer on a named model.",
    "url": "https://hyperaccel.ai/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Samsung",
    "name": "zHBM memory",
    "region": "Korea",
    "lever": "Both",
    "signal": "Samsung is developing memory stacked directly on the processor to shorten data paths. Benefits depend on the accelerator that uses it.",
    "proof": "An accelerator partner demonstrates higher sustained throughput per watt under real cooling limits.",
    "url": "https://semiconductor.samsung.com/news-events/tech-blog/part-2-zhbm-next-generation-memory-for-the-data-movement-era/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Huawei",
    "name": "Ascend 950PR and 950DT",
    "region": "China",
    "lever": "Both",
    "signal": "Huawei designed a lower-cost memory option for prompt processing and a higher-bandwidth one for generation. The roadmap alone cannot establish deployment economics.",
    "proof": "A Chinese cloud operator reports end-to-end cost and response time for the two configurations.",
    "url": "https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Alibaba / T-Head",
    "name": "Zhenwu V900",
    "region": "China",
    "lever": "Both",
    "signal": "Alibaba announced fast chip links and support for reduced precision. These could lower the cost of serving models too large for one chip.",
    "proof": "A cloud customer confirms regional access and lower cost per answer without a quality drop.",
    "url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-roadmap-on-full-stack-ai-strategy",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Baidu",
    "name": "Kunlunxin P800",
    "region": "China",
    "lever": "Speed",
    "signal": "Baidu reports faster ERNIE generation after combining operations and predicting multiple tokens at once. The baseline used the same chip.",
    "proof": "Reproduce the software gain on another model and compare with tuned GPU software.",
    "url": "https://ernie.baidu.com/research/posts/ernie-evolve/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Cambricon",
    "name": "MLU software support",
    "region": "China",
    "lever": "Speed",
    "signal": "An SGLang roadmap issue proposes native Cambricon MLU support, with phased model bring-up. It names no chip model and reports no speed results.",
    "proof": "Publish a prompt and generation speed test on a named chip and server.",
    "url": "https://github.com/sgl-project/sglang/issues/45615",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Moore Threads",
    "name": "MTT S5000",
    "region": "China",
    "lever": "Speed",
    "signal": "Moore Threads documents direct links between cards for distributed inference. The potential gain depends on how often the model must exchange data.",
    "proof": "A local operator shows a shorter response time as it adds cards at fixed user load.",
    "url": "https://docs.mthreads.com/driver-linux-server/driver-linux-server-doc-online/MTT_S5000/introduction/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Biren",
    "name": "106B",
    "region": "China",
    "lever": "Cost",
    "signal": "Biren offers a dual-slot PCIe card for language and multimodal inference. Reusing compatible servers could lower installation costs.",
    "proof": "A buyer reports a regional purchase price and lower cost per response including the host server.",
    "url": "https://www.birentech.com/product/hardware/106b",
    "checked": "2026-12-24"
  },
  {
    "vendor": "MetaX",
    "name": "C500",
    "region": "China",
    "lever": "Both",
    "signal": "MetaX describes mixed precision and fast links across multiple PCIe cards. These could reduce memory use and transfer delays for large models.",
    "proof": "A customer demonstrates lower cost at the same speed and quality on an available server.",
    "url": "https://www.metax-tech.com/prod.html?cid=107&id=21",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Enflame",
    "name": "S60",
    "region": "China",
    "lever": "Cost",
    "signal": "An Enflame filing lists an air-cooled inference card for PCIe servers. Savings depend on which models run efficiently on that hardware.",
    "proof": "Verify current supply, server pricing and energy per completed request in a regional deployment.",
    "url": "https://file.finance.sina.com.cn/211.154.219.97%3A9494/MRGG/CNSESH_STOCK/2026/2026-6/2026-06-08/12379527.PDF#page=136",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Iluvatar CoreX",
    "name": "Zhikai 100",
    "region": "China",
    "lever": "Cost",
    "signal": "Iluvatar supports reduced precision and video decoding on one card. Combining these tasks could cut hardware costs for video inference.",
    "proof": "Compare total cost per video stream at equal accuracy and frame rate on a customer installation.",
    "url": "https://www.iluvatar.com/serias",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Hygon",
    "name": "DCU with DAS software",
    "region": "China",
    "lever": "Both",
    "signal": "Developer notes describe compressed conversation memory and parallel token prediction for DeepSeek and Qwen. These could help a server handle more users.",
    "proof": "A named server sustains more concurrent sessions at equal quality without increasing wait time.",
    "url": "https://developer.sourcefind.cn/category/dynamics/detail?post_id=ac8eda04-bba5-11f0-b077-0242ac150003",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Google",
    "name": "TPU 8i Max",
    "region": "US",
    "lever": "Both",
    "signal": "Google says the design expands compute and memory bandwidth together in the same rack footprint. A gain per rack still depends on total power.",
    "proof": "A cloud operator shows more long-context sessions per megawatt at the same response time.",
    "url": "https://cloud.google.com/tpu",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Microsoft",
    "name": "Maia 300",
    "region": "US",
    "lever": "Both",
    "signal": "Microsoft forecasts higher rack throughput and more tokens per megawatt for its cloud services. These are deployment targets.",
    "proof": "Disclose production energy and cost per completed request against Maia 200 for the same service.",
    "url": "https://news.microsoft.com/source/emea/2026/10/microsoft-announces-maia-300-its-next-generation-custom-ai-chip/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Meta",
    "name": "MTIA 450 and 500",
    "region": "US",
    "lever": "Speed",
    "signal": "Meta plans higher memory bandwidth for each generation of its internal inference chips. Faster memory could help when generating tokens.",
    "proof": "Demonstrate faster generation under real user traffic after deployment, with model quality held constant.",
    "url": "https://ai.meta.com/blog/meta-mtia-scale-ai-chips-for-billions/",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Qualcomm",
    "name": "Dragonfly AI250",
    "region": "US",
    "lever": "Both",
    "signal": "Qualcomm plans to stack computing circuits close to memory. Its published bandwidth target is an effective figure for a complete card.",
    "proof": "A sampled card delivers higher sustained output per watt on the same long-context workload.",
    "url": "https://www.qualcomm.com/news/releases/2026/06/qualcomm-unveils-comprehensive-data-center-roadmap-for-the-agent",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Tenstorrent",
    "name": "Galaxy Blackhole",
    "region": "US",
    "lever": "Cost",
    "signal": "Tenstorrent offers an air-cooled server with Ethernet links between systems. This could reduce networking and cooling costs for clusters.",
    "proof": "An operator reports lower installed cost per active session after adding switches and servers.",
    "url": "https://tenstorrent.com/en/newsroom/tenstorrent-enables-ai-at-scale-with-industry-leading-performance",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Preferred Networks",
    "name": "MN-Core L2000",
    "region": "Japan",
    "lever": "Speed",
    "signal": "Preferred Networks and SEMIFIVE plan a successor to L1000 with higher memory bandwidth. Both generations need comparable hardware tests.",
    "proof": "Demonstrate faster token generation on the same model across both generations.",
    "url": "https://www.preferred.jp/en/news/pr20261116",
    "checked": "2026-12-24"
  },
  {
    "vendor": "Axelera AI",
    "name": "Titania",
    "region": "Netherlands",
    "lever": "Cost",
    "signal": "Axelera plans to offer inference servers that work with existing air cooling. Its projected efficiency gains depend on sustained performance at the rack.",
    "proof": "A server maker ships a system and documents cost per request under customer cooling limits.",
    "url": "https://axelera.ai/news/axelera-ai-unveils-titania-architecture-hpc-class-ai-responsiveness-without-liquid-cooled-racks-targeting-110b-underserved-market",
    "checked": "2026-12-24"
  }
];
