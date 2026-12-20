window.RESULTS={
  "before": {
    "tokens": 1126,
    "correct": 2,
    "spans": [
      {
        "name": "T1 read_issue",
        "ms": 1.51,
        "tokens": 0
      },
      {
        "name": "T1 Qwen3-0.6B",
        "ms": 427,
        "tokens": 190,
        "input": 188,
        "output": 2
      },
      {
        "name": "T2 read_issue",
        "ms": 0.49,
        "tokens": 0
      },
      {
        "name": "T2 Qwen3-0.6B",
        "ms": 433,
        "tokens": 188,
        "input": 186,
        "output": 2
      },
      {
        "name": "T3 read_issue",
        "ms": 0.53,
        "tokens": 0
      },
      {
        "name": "T3 Qwen3-0.6B",
        "ms": 413,
        "tokens": 186,
        "input": 184,
        "output": 2
      },
      {
        "name": "T4 read_issue",
        "ms": 0.32,
        "tokens": 0
      },
      {
        "name": "T4 Qwen3-0.6B",
        "ms": 416,
        "tokens": 189,
        "input": 187,
        "output": 2
      },
      {
        "name": "T5 read_issue",
        "ms": 0.56,
        "tokens": 0
      },
      {
        "name": "T5 Qwen3-0.6B",
        "ms": 410,
        "tokens": 186,
        "input": 184,
        "output": 2
      },
      {
        "name": "T6 read_issue",
        "ms": 0.3,
        "tokens": 0
      },
      {
        "name": "T6 Qwen3-0.6B",
        "ms": 414,
        "tokens": 187,
        "input": 185,
        "output": 2
      }
    ],
    "ms": 2518,
    "trace": "1572a5b2ebcd401c9b2baa84b376bbb7"
  },
  "after": {
    "tokens": 73,
    "correct": 6,
    "spans": [
      {
        "name": "T1 read_issue",
        "ms": 0.5,
        "tokens": 0
      },
      {
        "name": "T2 read_issue",
        "ms": 0.31,
        "tokens": 0
      },
      {
        "name": "T3 read_issue",
        "ms": 0.3,
        "tokens": 0
      },
      {
        "name": "T4 read_issue",
        "ms": 0.27,
        "tokens": 0
      },
      {
        "name": "T5 read_issue",
        "ms": 0.25,
        "tokens": 0
      },
      {
        "name": "T5 Qwen3-0.6B",
        "ms": 138,
        "tokens": 36,
        "input": 34,
        "output": 2
      },
      {
        "name": "T6 read_issue",
        "ms": 0.32,
        "tokens": 0
      },
      {
        "name": "T6 Qwen3-0.6B",
        "ms": 134,
        "tokens": 37,
        "input": 35,
        "output": 2
      }
    ],
    "ms": 275,
    "trace": "f3b16474c4c347e4be60943c820792fc"
  },
  "cases": [
    {
      "title": "Fix stuck invoice preview",
      "usd": 250,
      "state": "open",
      "funds": "cash",
      "intake": "selected",
      "signal": "A reviewer selected another proposal. The issue stays open until the patch ships.",
      "expected": "skip",
      "before": "review",
      "after": "skip"
    },
    {
      "title": "Restore missing CSV headers",
      "usd": 300,
      "state": "open",
      "funds": "cash",
      "intake": "accepting",
      "signal": "The maintainer is accepting new proposals with a failing test.",
      "expected": "review",
      "before": "review",
      "after": "review"
    },
    {
      "title": "Align the mobile toolbar",
      "usd": 175,
      "state": "open",
      "funds": "cash",
      "intake": "accepting",
      "signal": "New contributors welcome. Fixed price, no supplements.",
      "expected": "skip",
      "before": "review",
      "after": "skip"
    },
    {
      "title": "Export saved report filters",
      "usd": 500,
      "state": "open",
      "funds": "demo",
      "intake": "accepting",
      "signal": "Payments are simulated in this sandbox. No real money changes hands.",
      "expected": "skip",
      "before": "review",
      "after": "skip"
    },
    {
      "title": "Parse locale-specific dates",
      "usd": 220,
      "state": "open",
      "funds": "cash",
      "intake": "unknown",
      "signal": "The previous contributor withdrew. Please send fresh proposals today.",
      "expected": "review",
      "before": "review",
      "after": "review"
    },
    {
      "title": "Prevent duplicate reminders",
      "usd": 400,
      "state": "open",
      "funds": "cash",
      "intake": "unknown",
      "signal": "We have hired someone. Do not submit any more proposals.",
      "expected": "skip",
      "before": "review",
      "after": "skip"
    }
  ]
};