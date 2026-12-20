# Still Open?

**An open issue can be a closed job.** This local experiment asks which $200+ software jobs still merit human review. It never submits an application. All six issues are fictional. No user profiles or real conversations are involved.

[Open the interactive demo](https://spidey123134.github.io/still-open/?scene=4) or download this folder and open **index.html**. Use the arrow keys to step through the problem, the calls and the six decisions. Select a result to inspect its evidence. On Try it, change the amount to run the routing code in the browser. For unresolved cases the page reuses the recorded answer for the exact same note. No login needed. For live inference follow the steps below.

## Reproduce

Tested on Windows with Node 26, [llama.cpp b13526](https://github.com/ggml-org/llama.cpp/releases/tag/b13526) and [Qwen3-0.6B Q4_K_M](https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/blob/main/Qwen3-0.6B-Q4_K_M.gguf). Download that GGUF as model.gguf. Start the server in a separate terminal, with llama-server on PATH.

```sh
llama-server -m model.gguf --host 127.0.0.1 --port 18749 -c 4096 -t 5 -np 1 --jinja --reasoning off --alias Qwen3-0.6B
```

From this directory run

```sh
npm ci --ignore-scripts
npm start
npm test
```

Refresh index.html to see your run. A warm-up request precedes measurement. The SDK uses a local transport by default. It writes span batches to envelopes.json and overwrites results.js. To send the synthetic spans to your own test project, set SENTRY_DSN in your shell and run `node agent.mjs --send` instead of npm start. Keep your configuration out of version control. Check for successful ingestion responses and inspect both trace IDs under Sentry Traces.

## What to look for

* T1 through T4 have decisive structured fields. T5 and T6 require reading the latest maintainer note. The tool strips the expected outcome before routing. The two variants use the same cases.
* The baseline passes the whole synthetic thread to the model. The second version checks the minimum, funding, status and intake first. When intake is unknown the model gets just the note and a yes/no question. The grammar restricts output formatting.
* The SDK records gen_ai.invoke_agent, gen_ai.execute_tool and gen_ai.chat. Each model span carries usage from llama.cpp. The replay shows timings measured around the same calls. Small timing differences from the SDK are expected.
* The verifier checks two traces, parent relationships, per-case routing, actual model usage totals and the final six decisions. This is a small regression suite used during prompt development. It cannot predict accuracy on real listings. Timing depends on hardware. Local inference has no metered API charge. Hardware and electricity are excluded.

The demo was built with AI assistance. The source includes no model weights, SDK credentials or real job data.
