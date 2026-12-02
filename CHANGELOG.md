# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [14.1.3](https://github.com/brmorillo/util/compare/v14.1.2...v14.1.3) (2026-12-02)

### Bug Fixes

* **deps:** downgrade ua-parser-js to 1.x (MIT) to drop AGPL-3.0 license from the dependency tree ([e5596ec](https://github.com/brmorillo/util/commit/e5596ec2da2fa5a7b19bee80382baf00ae78d16d))

## [14.1.2](https://github.com/brmorillo/util/compare/v14.1.1...v14.1.2) (2026-12-02)

### Styling

* apply prettier 3.10 formatting ([33a837c](https://github.com/brmorillo/util/commit/33a837c06c7cf52599ae6cbfc3f99c9085e5ca82))

## [14.1.1](https://github.com/brmorillo/util/compare/v14.1.0...v14.1.1) (2026-06-17)


### Documentation

* add CI badge, CONTRIBUTING.md, PR template and issue templates ([e6b8b9b](https://github.com/brmorillo/util/commit/e6b8b9b0482cbe26edd8f277ccf330fa1832b132))

## [14.1.0](https://github.com/brmorillo/util/compare/v14.0.2...v14.1.0) (2026-06-17)


### Features

* package metadata, SECURITY.md and CI Node 24 ([#25](https://github.com/brmorillo/utils/issues/25)) ([395b7dc](https://github.com/brmorillo/util/commit/395b7dc885ea9f77512af5aa4e2ed9f0cc34a043))


### Documentation

* link Security Policy from README ([4c707e5](https://github.com/brmorillo/util/commit/4c707e5f87e9770f96c45dfdf82f16c6bf3bbc25))

## [14.0.2](https://github.com/brmorillo/util/compare/v14.0.1...v14.0.2) (2026-06-17)

## [14.0.1](https://github.com/brmorillo/util/compare/v12.0.0...v14.0.1) (2026-06-17)


### Bug Fixes

* correct repository URL in package.json (util -> utils) ([beb3e49](https://github.com/brmorillo/util/commit/beb3e49d58d268877f7784912ab8e3f5299882e5))
* dist path ([efd332e](https://github.com/brmorillo/util/commit/efd332e761ec752a9da36fcdf7215845507fc8c1))

## [14.0.0](https://github.com/brmorillo/util/compare/v12.0.0...v14.0.0) (2026-06-17)


### ⚠ BREAKING CHANGES

* **object:** unflattenObject is non-mutating by default (+inPlace)
* pre-v13 audit hardening — security, validation, contracts (BREAKING)
* standardize errors, signatures and names (BREAKING, v13)

### Features

* inPlace option on all data-transforming Array/Object methods ([c213e5d](https://github.com/brmorillo/util/commit/c213e5d69b3c101ac8636a1f7ee701d68423ecb1))
* **sort:** add additive inPlace option; test: lock project invariants ([0d65194](https://github.com/brmorillo/util/commit/0d65194db70a93e8ec9d9cd42ed4f50de3cd5ea8))


### Bug Fixes

* dist path ([efd332e](https://github.com/brmorillo/util/commit/efd332e761ec752a9da36fcdf7215845507fc8c1))
* timSort must not mutate input; isValidSnowflake accepts bigint ([cd45735](https://github.com/brmorillo/util/commit/cd45735842787d9458dc30794c0331dbe92cda8f))


### Documentation

* add contributing guidelines and dependency update policy to README ([32bfab1](https://github.com/brmorillo/util/commit/32bfab15332815dd749e92ef616e17c27f75b8ea))
* add TSDoc to all internal adapter classes and helpers ([c012069](https://github.com/brmorillo/util/commit/c012069627c971ce9eda21f1fe2372c0abebc89b))
* **CLAUDE:** reflect expanded inPlace coverage and the two mutability invariants ([dfefbe4](https://github.com/brmorillo/util/commit/dfefbe46bc151dfc3bcd02b9c728c98fd1aa3971))
* reconcile every module doc with the v13 implementation ([932ac11](https://github.com/brmorillo/util/commit/932ac119a36f649648bda5a0a46fb152d89dd62f))
* refresh CLAUDE.md and docs index for v13 conventions ([d012106](https://github.com/brmorillo/util/commit/d012106ba4f0909dd61c38deeebe69ebb1b4a5f6))
* restructure into per-module docs, add CLAUDE.md, rewrite README ([3e2db9e](https://github.com/brmorillo/util/commit/3e2db9ef67d8f5d57e72248cc6e0a83ac3b0ba76))


### Code Refactoring

* **object:** unflattenObject is non-mutating by default (+inPlace) ([c9c1c1f](https://github.com/brmorillo/util/commit/c9c1c1f51f47ed07d1119ddafd31d296c39b361e))
* pre-v13 audit hardening — security, validation, contracts (BREAKING) ([cb9d189](https://github.com/brmorillo/util/commit/cb9d189da645e8110a7df7e8cb9041417d5bbe0d))
* standardize errors, signatures and names (BREAKING, v13) ([8cbdaac](https://github.com/brmorillo/util/commit/8cbdaac1a172906c3b53e12c8319ab5bb8324115))


### Tests

* raise unit coverage to ~98% lines / 93% branches ([f3919ed](https://github.com/brmorillo/util/commit/f3919eda563b0109fc186268738d4d97a2154e01))

## [11.3.0](https://github.com/brmorillo/util/compare/v11.2.3...v11.3.0) (2025-06-18)


### Features

* **methods:** log, file, event and retry ([ab8e4ae](https://github.com/brmorillo/util/commit/ab8e4ae6c9e7649f5941d21c701ba5865173f8b8))

### [11.2.3](https://github.com/brmorillo/util/compare/v11.2.2...v11.2.3) (2025-06-18)

### [11.2.2](https://github.com/brmorillo/util/compare/v11.2.1...v11.2.2) (2025-06-18)


### Documentation

* **examples:** reduce readme and create examples.md ([702d4df](https://github.com/brmorillo/util/commit/702d4df7b119d2dd04138a3ead9378a159aae133))

### [11.2.1](https://github.com/brmorillo/util/compare/v11.2.0...v11.2.1) (2025-06-18)

## [11.2.0](https://github.com/brmorillo/util/compare/v11.1.3...v11.2.0) (2025-06-18)


### Features

* **queue:** add queue utils ([fe0dda2](https://github.com/brmorillo/util/commit/fe0dda2f243e34c6f96ca1ac07fec2dbb9974b88))

### [11.1.3](https://github.com/brmorillo/util/compare/v11.1.2...v11.1.3) (2025-06-17)

### [11.1.2](https://github.com/brmorillo/util/compare/v11.1.1...v11.1.2) (2025-06-17)


### Documentation

* **readme:** update jwt in readme ([36a17ba](https://github.com/brmorillo/util/commit/36a17ba804e4d4d797c50e1949e713cf8903ff3d))

### [11.1.1](https://github.com/brmorillo/util/compare/v11.1.0...v11.1.1) (2025-06-17)

## [11.1.0](https://github.com/brmorillo/util/compare/v10.3.11...v11.1.0) (2025-06-17)


### Features

* **jwt:** create jwt ([b2c3b85](https://github.com/brmorillo/util/commit/b2c3b8518831e2f5290dffb57f19a86700b1cbea))

### [10.3.12](https://github.com/brmorillo/util/compare/v10.3.11...v10.3.12) (2025-06-18)


### ⚠ BREAKING CHANGES

* **date:** Changed default value of `utc` parameter in DateUtils.now() from false to true

### Code Refactoring

* **date:** Changed default value of `utc` parameter in DateUtils.now() from false to true ([d10d179](https://github.com/brmorillo/util/commit/d10d17936b685f12a03f0beeb180542b1ac8e5df))

### [10.3.11](https://github.com/brmorillo/util/compare/v10.3.10...v10.3.11) (2025-06-17)


### Code Refactoring

* **function-name:** refactor methods names ([d10d178](https://github.com/brmorillo/util/commit/d10d17836b685f12a03f0beeb180542b1ac8e5de))

### [10.3.10](https://github.com/brmorillo/util/compare/v10.3.9...v10.3.10) (2025-06-17)

### [10.3.9](https://github.com/brmorillo/util/compare/v10.3.8...v10.3.9) (2025-06-17)


### Documentation

* **readme:** english Readme ([a851329](https://github.com/brmorillo/util/commit/a851329a48373ce5d1c3b3a65ca90822e1246d78))

### [10.3.8](https://github.com/brmorillo/util/compare/v10.3.7...v10.3.8) (2025-06-17)

### [10.3.7](https://github.com/brmorillo/util/compare/v10.3.6...v10.3.7) (2025-06-17)


### Documentation

* **readme:** return old readme docs ([1fc3bfb](https://github.com/brmorillo/util/commit/1fc3bfb165bef7dee9df00407408725e9e933944))

### [10.3.6](https://github.com/brmorillo/util/compare/v10.3.5...v10.3.6) (2025-06-16)

### [10.3.5](https://github.com/brmorillo/util/compare/v10.3.4...v10.3.5) (2025-06-16)

### [10.3.4](https://github.com/brmorillo/util/compare/v10.3.3...v10.3.4) (2025-06-16)

### [10.3.3](https://github.com/brmorillo/util/compare/v10.3.2...v10.3.3) (2025-06-16)

### [10.3.2](https://github.com/brmorillo/util/compare/v10.3.1...v10.3.2) (2025-06-16)

### [10.3.1](https://github.com/brmorillo/util/compare/v10.2.4...v10.3.1) (2025-06-16)


### Tests

* **tests:** writed tests for lib ([39a410b](https://github.com/brmorillo/util/commit/39a410b3bf47494ef1dea85c22fd9d8526d6e141))

### [10.2.4](https://github.com/brmorillo/util/compare/v10.2.3...v10.2.4) (2025-06-15)


### Tests

* **test:** add tests for lib ([7b51118](https://github.com/brmorillo/util/commit/7b5111811479e9edde05425cd1b0b2a5bee44814))

### [10.2.3](https://github.com/brmorillo/util/compare/v9.0.0...v10.2.3) (2025-06-14)


### Bug Fixes

* replace ocurrencies ([061a820](https://github.com/brmorillo/util/commit/061a820a3557f09b3ddd6277637467b6e1ba1091))
* timezone on remove date ([66402c8](https://github.com/brmorillo/util/commit/66402c86be9c77dbde24cc9a350ba7191ef69899))

### [10.2.2](https://github.com/brmorillo/util/compare/v9.0.0...v10.2.2) (2025-06-14)


### Bug Fixes

* replace ocurrencies ([061a820](https://github.com/brmorillo/util/commit/061a820a3557f09b3ddd6277637467b6e1ba1091))
* timezone on remove date ([66402c8](https://github.com/brmorillo/util/commit/66402c86be9c77dbde24cc9a350ba7191ef69899))

### [10.2.1](https://github.com/brmorillo/util/compare/v9.0.0...v10.2.1) (2025-06-14)


### Bug Fixes

* replace ocurrencies ([061a820](https://github.com/brmorillo/util/commit/061a820a3557f09b3ddd6277637467b6e1ba1091))
* timezone on remove date ([66402c8](https://github.com/brmorillo/util/commit/66402c86be9c77dbde24cc9a350ba7191ef69899))

## [10.2.0](https://github.com/brmorillo/util/compare/v10.0.3...v10.2.0) (2025-06-14)


### Features

* **test:** all lib test/usage example ([9e2ce6a](https://github.com/brmorillo/util/commit/9e2ce6a3a15d2c4cfaea3f024bff138a6c6a95f4))

## [10.1.0](https://github.com/brmorillo/util/compare/v10.0.3...v10.1.0) (2025-06-14)


### Features

* **test:** all lib test/usage example ([9e2ce6a](https://github.com/brmorillo/util/commit/9e2ce6a3a15d2c4cfaea3f024bff138a6c6a95f4))

### [10.0.3](https://github.com/brmorillo/util/compare/v10.0.2...v10.0.3) (2025-06-14)

### [10.0.2](https://github.com/brmorillo/util/compare/v10.0.1...v10.0.2) (2025-06-14)

### [10.0.1](https://github.com/brmorillo/util/compare/v10.0.0...v10.0.1) (2025-06-14)


### Bug Fixes

* **husky:** husky Loop ([d0d6f8e](https://github.com/brmorillo/util/commit/d0d6f8e873e259482c001716cf4cdcca684618f0))


### Documentation

* **format:** default docs and format code ([1f8a57b](https://github.com/brmorillo/util/commit/1f8a57b73fc1051af1a18de80b1b2a8e858047bc))

## [1.0.0] - 2023-10-25

### Features

- Initial release of the utility library
- Added ArrayUtils with methods for array manipulation
- Added ConvertUtils for unit and type conversions
- Added CryptUtils for encryption and decryption operations
- Added CuidUtils for generating and validating CUIDs
- Added DateUtils for date manipulation using Luxon
- Added HashUtils for hashing and comparing values
- Added MathUtils for mathematical operations
- Added NumberUtils for number manipulation
- Added ObjectUtils for object operations
- Added RequestUtils for HTTP request data extraction
- Added SnowflakeUtils for generating and decoding Snowflake IDs
- Added SortUtils with various sorting algorithms
- Added StringUtils for string manipulation
- Added UUIDUtils for generating and validating UUIDs
- Added ValidationUtils for data validation

### Code Refactoring

- Standardized all method signatures to use object parameters
- Improved JSDoc documentation with detailed examples
- Fixed bugs in various utility methods
- Added proper error handling throughout the library