# Constraints (quality bar)

Enforced by `npm run check` and CI. Do not lower these.

| Dimension    | Rule                                                                          | Enforced by                       |
| ------------ | ----------------------------------------------------------------------------- | --------------------------------- |
| Types        | `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, no unused | `tsc --noEmit`                    |
| Lint         | `typescript-eslint` strict, no `any`, no `@ts-*` comments                     | `eslint .`                        |
| Safety       | No interpolation in GraphQL documents                                         | `no-restricted-syntax` rule       |
| Format       | Prettier                                                                      | `prettier --check`                |
| Completeness | No undefined or pending steps; unknown steps fail the run                     | Cucumber `strict: true`           |
| Coverage     | >= 5 queries, >= 1 mutation, >= 3 negative cases                              | SPEC.md table, review             |
| Tagging      | Each scenario has a test-type tag; no unknown tags                            | `features/support/tags.ts` + hook |
| Stability    | Scenario retries: 1 locally, 2 in CI                                          | `cucumber.mjs` (`ci` profile)     |
| Suppressions | No `eslint-disable` without a written reason                                  | review                            |
| Docs         | `testcases.md` matches the `.feature` files                                   | review                            |
