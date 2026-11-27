# Docker development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Use minimal pinned base images and non-root runtime where feasible.
- Keep credentials out of build layers and exclude unnecessary context.
- Build the image and verify startup and health checks.

## Completion
- Report what changed, checks actually run, and remaining limitations.
