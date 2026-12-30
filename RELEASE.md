# Release process

This repository uses Semantic Versioning. The current release is recorded in
`VERSION`, and every released version must have a matching heading in
`CHANGELOG.md`.

## Prepare a release

1. Move the relevant items from `Unreleased` into a new version heading in
   `CHANGELOG.md`.
2. Update `VERSION` to the new `MAJOR.MINOR.PATCH` value.
3. Run the full local checks:

   ```bash
   npm run validate
   npm run smoke
   npm run release:check
   docker build -t human-in-motion-local:release .
   ```

4. Commit the release metadata and create an annotated tag:

   ```bash
   git add VERSION CHANGELOG.md
   git commit -m "Release v0.1.0"
   git tag -a v0.1.0 -m "Release v0.1.0"
   git push origin main v0.1.0
   ```

The release workflow validates the tag, reruns the site checks, builds the
container, and creates the GitHub release with generated notes.
