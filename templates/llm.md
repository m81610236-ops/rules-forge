# LLM Integration development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Treat model responses as untrusted and validate structured outputs.
- Set timeouts, token limits and explicit retry policies.
- Test malformed responses, rate limits and tool failures.

## Completion
- Report what changed, checks actually run, and remaining limitations.
