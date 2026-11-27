# CLI Applications development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Keep stdout for results and stderr for diagnostics.
- Use meaningful exit codes and avoid destructive default actions.
- Test help, invalid flags and paths containing spaces.

## Completion
- Report what changed, checks actually run, and remaining limitations.
