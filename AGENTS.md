# @caidant/ts-config

The TypeScript configurations of Caidant, one JSON file each. Their behaviour is covered by `test/`.

## Changelog

**Before you finish a change, add it to `CHANGELOG.md` in the same change, without being asked**, if a user of the
package can notice it. Internals, tests and changes to the docs only get no entry.

One section per version, the newest first:

<!-- prettier-ignore -->
```markdown
1.1.0 (unreleased)
======

- (feature) Add ...


1.0.0
======
```

- Add to the version marked `(unreleased)`. If there is none, create it above the last version
- Its number follows semver from the last released version. A change which can cause new errors in a project is
  `(breaking)`
- One bullet per change, starting with `(feature)`, `(improvement)`, `(bug)` or `(breaking)`
- Released versions are not edited. Only a release removes `(unreleased)` and sets the `version` in `package.json`

## Checks

```bash
pnpm test
pnpm lint
```
