# Rust development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Prefer ownership and borrowing over unnecessary cloning.
- Return Result for recoverable failures; avoid unwrap on external inputs.
- Run cargo fmt, clippy and tests.

## Completion
- Report what changed, checks actually run, and remaining limitations.
