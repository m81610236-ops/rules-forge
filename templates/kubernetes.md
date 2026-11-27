# Kubernetes development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Use resource requests, probes and least-privilege service accounts.
- Keep secrets out of manifests and plan rollout/rollback.
- Validate manifests and test in a non-production namespace.

## Completion
- Report what changed, checks actually run, and remaining limitations.
