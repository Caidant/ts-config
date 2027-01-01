# @caidant/ts-config

The TypeScript configurations of Caidant, for TypeScript 7.1.

## Installation

```bash
pnpm add -D @caidant/ts-config typescript
```

## Usage

```json
{
    "extends": "@caidant/ts-config/next.json",
    "compilerOptions": {
        "paths": { "@/*": ["./*"] }
    },
    "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
    "exclude": ["node_modules"]
}
```

`paths`, `include` and `exclude` belong to the project.

| Config         | For                                                 | Needs         |
| -------------- | --------------------------------------------------- | ------------- |
| `base.json`    | code without a runtime of its own                   |               |
| `node.json`    | code which Node.js runs without a bundler           | `@types/node` |
| `react.json`   | React packages which a bundler builds               |               |
| `next.json`    | Next.js apps                                        | `@types/node` |
| `library.json` | packages published with their built files in `dist` | `@types/node` |

## Release

1. Set the `version` in `package.json`, remove `(unreleased)` from its section in `CHANGELOG.md`, commit and push
2. Push the tag: `git tag -m v1.0.0 v1.0.0 && git push origin v1.0.0`

The [workflow](.github/workflows/publish.yml) checks that tag, `package.json` and changelog match, tests, publishes
to npmjs.com and creates the GitHub release.

## License

[Apache-2.0](LICENSE)
