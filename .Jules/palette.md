## 2024-07-26 - Isolate Changes from Dependency Side Effects

**Learning:** Including a `pnpm-lock.yaml` file in a pull request for a small feature change is a critical error. It introduces thousands of lines of unrelated changes, making the PR difficult to review and violating the principle of atomic commits. This can happen accidentally after running `pnpm install`.

**Action:** Before submitting, I will always run `git status` to review the list of changed files. If `pnpm-lock.yaml` is present in a feature branch, I will remove it before committing to ensure the PR is focused and clean.
