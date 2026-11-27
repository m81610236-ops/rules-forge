# Go development rules

## Workflow
- Inspect the repository and existing conventions before editing.
- Keep changes focused; preserve unrelated user work.

## Domain rules
- Pass context through cancellable operations.
- Wrap errors meaningfully; close resources and avoid leaked goroutines.
- Run gofmt, go vet and go test.

## Completion
- Report what changed, checks actually run, and remaining limitations.
