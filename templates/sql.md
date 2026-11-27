# SQL development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Use parameterized queries for external values.
- Keep migrations reversible where practical and inspect query plans.
- Test constraints, null behavior and transaction rollback.

## Completion
- Report what changed, checks actually run, and remaining limitations.
