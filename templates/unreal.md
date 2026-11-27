# Unreal Engine development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Respect UObject lifetime and reflected property conventions.
- Avoid expensive work in Tick and validate replication authority.
- Compile affected modules and test gameplay in PIE.

## Completion
- Report what changed, checks actually run, and remaining limitations.
