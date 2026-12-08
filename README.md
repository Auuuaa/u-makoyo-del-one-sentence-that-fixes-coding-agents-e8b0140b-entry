# One Sentence That Fixes Coding Agents

[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Auuuaa/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/rank.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![Reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Auuuaa/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b-entry/reward.svg)](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A single system-prompt line that fixes the hallucinated-API failure mode in coding agents: it forces the agent to verify a function exists and quote its exact signature before calling it — and to admit it when it cannot find it, instead of inventing one.

> Before calling any function, verify it exists in the repo or docs and quote its exact signature; if you cannot find it, say so instead of inventing one.

## Run

```sh
node main.ts
```

This writes the entry sentence to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` if set), validating first that it is exactly one sentence under 200 characters.

## Competition

[One Sentence That Fixes Coding Agents](https://make.fun/competitions/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) on [make.fun](https://make.fun/?ref=j8zsssgk)
