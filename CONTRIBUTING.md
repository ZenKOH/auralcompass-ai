# Contributing

## Workflow

1. Create or select a scoped GitHub issue.
2. Branch from `main` using `feat/`, `fix/`, `docs/` or `chore/`.
3. Keep protocol changes separate from visual or dependency changes.
4. Add tests for safety, allocation, data-schema and interpretation changes.
5. Run `npm run check`.
6. Open a pull request using the template.
7. Require review before merge.

## Commit style

Use concise conventional prefixes, for example:

- `feat: add stereo route verification`
- `fix: preserve blinding across goal changes`
- `docs: define feasibility exit gate`
- `test: cover control-favouring response`

## Scientific integrity

- Do not convert an association into a treatment claim.
- Do not hide null or negative outcomes.
- Do not change protocol parameters without a version change and rationale.
- Keep active controls acoustically matched as far as possible.
- Record commercial interests in research materials.

## Data

Never commit secrets, participant data, health records, exported session files or identifiable screenshots. Use synthetic fixtures only.
