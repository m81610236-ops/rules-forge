# PostgreSQL development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Use explicit transactions for multi-step writes.
- Choose indexes from observed query patterns; avoid unsafe migrations.
- Test on representative data and inspect EXPLAIN plans.

## Completion
- Report what changed, checks actually run, and remaining limitations.
