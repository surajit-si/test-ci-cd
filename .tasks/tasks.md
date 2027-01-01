# GitHub Actions: 30 Tasks

For a web developer (Node.js, Express, MongoDB, Next.js, TypeScript, Docker).

**How to work**

- Write each workflow yourself first, then check the YAML Key Reference or the docs.
- A task is done only when you see the **Done when** result in the Actions tab.
- The examples use `master`. Change it if your default branch is `main`.

## Do this first

1. Create a new **public** repository called `actions-lab`.
2. Clone it, then run `npm init -y`.
3. Create the folder `.github/workflows/`.
4. Keep one workflow file per topic. Names are suggested in each task.

## Level 1 · Basics

- [x] **1. Hello workflow** (`hello.yml`): on `push`, print your name.
      Done when: the log shows it.
- [x] **2. Manual run:** add `workflow_dispatch`.
      Done when: you can start it with the "Run workflow" button.
- [x] **3. Inputs:** add a `choice` input (`staging`, `production`) and print the value.
      Done when: the log shows your choice.
- [x] **4. Context:** print the branch, commit SHA, actor and event name.
      Done when: all four are correct.
- [x] **5. Checkout:** list the files before and after `actions/checkout`.
      Done when: you can explain the difference.
- [ ] **6. First real test** (`test.yml`): write a small validator and test it with `node --test`.
      Done when: you get one red run, then a green one.

## Level 2 · Triggers and job flow

- [ ] **7. Pull request check:** run the tests on PRs to `master`.
      Done when: the check appears on the PR.
- [ ] **8. Path filter:** run only when `src/**` changes.
      Done when: a README-only commit starts no run of this workflow.
- [ ] **9. Schedule:** run daily at 9 AM `Asia/Kolkata`.
      Done when: one scheduled run appears (it may be late).
- [ ] **10. Two jobs:** create `lint` and `test` in parallel.
      Done when: the run graph shows them side by side.
- [ ] **11. `needs`:** add `build` after both. Break the lint on purpose.
      Done when: `build` is skipped.
- [ ] **12. Conditions:** add a job that runs only on push to `master`, and a step that runs only on failure.
      Done when: both behave correctly on a PR and on `master`.
- [ ] **13. Job outputs:** read the version from `package.json` in one job and print it in another.
      Done when: the second job shows the version.

## Level 3 · CI for your stack

- [ ] **14. Express API CI** (`api.yml`): add a `/health` route and one test, then run `npm ci` and `npm test`.
      Done when: a PR runs them.
- [ ] **15. TypeScript:** add a `typecheck` step. Push a type error.
      Done when: CI catches it, then passes after the fix.
- [ ] **16. MongoDB service:** write an integration test that saves and reads one document.
      Done when: it passes without any Atlas URI.
- [ ] **17. Next.js CI** (`web.yml`): lint and build an app in a `web/` folder.
      Done when: the build passes using `working-directory`.
- [ ] **18. Build variables:** pass `NEXT_PUBLIC_API_URL` from an Actions variable.
      Done when: the built app shows the value.
- [ ] **19. Browser test:** add one Playwright test for the homepage.
      Done when: it passes in CI.

## Level 4 · Speed and reuse

- [ ] **20. Cache:** enable npm caching and run twice.
      Done when: the second log shows a cache hit.
- [ ] **21. Matrix:** test on Node 24 and 26.
      Done when: two jobs run.
- [ ] **22. Artifacts:** upload the Playwright report only on failure.
      Done when: you can download and open it.
- [ ] **23. Concurrency:** cancel older runs of the same branch.
      Done when: two quick pushes leave the first run cancelled.
- [ ] **24. Reusable workflow:** move the Node test job into `reusable.yml` and call it from two workflows.
      Done when: both callers pass.
- [ ] **25. Composite action:** combine setup-node and `npm ci` in `.github/actions/setup/action.yml`.
      Done when: a job uses it after checkout.

## Level 5 · Docker, security, release

- [ ] **26. Docker smoke test:** build your API image, run it and call `/health`.
      Done when: a wrong port fails and the right port passes.
- [ ] **27. Push to GHCR:** publish the image from `master` only, with `packages: write` on that job.
      Done when: the package appears on GitHub.
- [ ] **28. Environments:** create `production` with yourself as required reviewer. Use a dummy secret.
      Done when: the job waits for your approval.
- [ ] **29. Branch ruleset:** require a PR and a passing check on `master`.
      Done when: a failing PR cannot be merged normally.
- [ ] **30. Final project:** on your own app, build this flow: PR → lint, typecheck, test, build → merge → image → approval → deploy (or a simulated deploy).
      Done when: one change goes through the whole flow.

## After each level

Answer in your own words: What triggered it? Which jobs ran, and why? Where would you look if it failed?
