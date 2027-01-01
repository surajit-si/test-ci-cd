# Batch 1: Level 1 - Introduction to GitHub Actions

## Task 1: Your First Workflow (Manual Trigger)
- **Goal & Workflow File:** Create [.github/workflows/1-manual.yml](.github/workflows/1-manual.yml). Automate a simple workflow that triggers manually (`workflow_dispatch`) and prints a welcome message to the console.
- **Minimal Code/Config Hints:** Use `on: [workflow_dispatch]`, a `jobs:` block, `runs-on: ubuntu-latest`, and a `steps:` list containing a `run: echo "..."` command.
- **Success Check:** Push to GitHub, go to the **Actions** tab, select your workflow, click **Run workflow**, and verify that the logs show your printed message.
- **"Break It on Purpose" Drill:** Intentionally misindent the `runs-on` line under your job, push, and observe how GitHub Actions rejects or fails the YAML file parser. Fix it afterward.
- **Reflection Note Block:** Fill in your `notes.md` under Task 1.

---

## Task 2: Automatic Trigger on Push
- **Goal & Workflow File:** Create [.github/workflows/2-push.yml](.github/workflows/2-push.yml). Configure it to run automatically whenever code is pushed to the `master` branch.
- **Minimal Code/Config Hints:** Replace `workflow_dispatch` with `push: { branches: [ "master" ] }`.
- **Success Check:** Commit a small change and push to `master`. Check the **Actions** tab to confirm the workflow triggered automatically without manual intervention.
- **"Break It on Purpose" Drill:** Change the branch filter to a non-existent branch name like `staging`, push, and observe why the workflow doesn't trigger on your `master` push. Revert it back.
- **Reflection Note Block:** Fill in your `notes.md` under Task 2.

---

## Task 3: Checking Out Code & Running Tests (Without Node Setup)
- **Goal & Workflow File:** Create [.github/workflows/3-checkout.yml](.github/workflows/3-checkout.yml). Trigger on push to `master`, add the official checkout action (`actions/checkout@v4`), and try running `npm test`.
- **Minimal Code/Config Hints:** 
  ```yaml
  steps:
    - name: Checkout repository
      uses: actions/checkout@v4
    - name: Run tests
      run: npm test
  ```
- **Success Check:** Watch the workflow run. Notice what happens with Node.js versions and `npm test` on a bare runner environment.
- **"Break It on Purpose" Drill:** Remove the `actions/checkout@v4` step entirely, push, and examine the test log output to see why the runner can't find your `package.json` or test files.
- **Reflection Note Block:** Fill in your `notes.md` under Task 3.

---

## Task 4: Introducing Node.js Environment Setup
- **Goal & Workflow File:** Create [.github/workflows/4-setup-node.yml](.github/workflows/4-setup-node.yml). Update your workflow to install Node.js using `actions/setup-node@v4` before running installs and tests.
- **Minimal Code/Config Hints:**
  ```yaml
  - name: Set up Node.js
    uses: actions/setup-node@v4
    with:
      node-version: '20'
  ```
- **Success Check:** Verify that the workflow successfully installs Node, runs `npm install`, and executes `npm test` cleanly with passing results in the logs.
- **"Break It on Purpose" Drill:** Specify an invalid Node version string (e.g., `node-version: 'abc'`), push, and check the error message provided by `setup-node`. Fix it to `'20'`.
- **Reflection Note Block:** Fill in your `notes.md` under Task 4.

---

## Task 5: Multi-Step Build & Test Pipeline
- **Goal & Workflow File:** Create [.github/workflows/5-pipeline.yml](.github/workflows/5-pipeline.yml). Build a complete pipeline that checks out code, sets up Node.js, installs dependencies, builds the TypeScript project (`npm run build`), and runs tests (`npm test`).
- **Minimal Code/Config Hints:** Chain multiple `run` steps sequentially: `npm install`, `npm run build`, and `npm test`.
- **Success Check:** Verify all steps execute successfully in order, producing green checkmarks across the entire job in the GitHub Actions UI.
- **"Break It on Purpose" Drill:** Introduce a deliberate TypeScript type error in `src/index.ts` (e.g., assigning a string to a typed number variable), push, and see the `npm run build` step fail the build. Fix the error.
- **Reflection Note Block:** Fill in your `notes.md` under Task 5.
