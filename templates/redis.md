# Redis development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Define key namespaces and expiration behavior deliberately.
- Avoid blocking scans and unbounded keys.
- Test cache misses, expiration and connection failures.

## Completion
- Report what changed, checks actually run, and remaining limitations.
