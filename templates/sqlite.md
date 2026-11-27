# SQLite development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Enable foreign keys where required and keep write transactions short.
- Use parameter binding and account for concurrent writers.
- Test migrations against a temporary database.

## Completion
- Report what changed, checks actually run, and remaining limitations.
