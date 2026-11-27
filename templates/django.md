# Django development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Use ORM and migrations rather than ad hoc schema changes.
- Preserve CSRF, permissions and transaction boundaries.
- Run Django checks and tests; inspect generated migrations.

## Completion
- Report what changed, checks actually run, and remaining limitations.
