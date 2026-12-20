# License Audit: SWE311 Lab 01

Repository: https://github.com/ogbonnaciugt2613-tech/sweng-futmswe311-w1-open-source-ecosystems-licensing-9664

## 1. Dependency License Summary

Command run: `npx license-checker --summary`

| License | Packages | Share |
|---------|----------|-------|
| MIT | 69 | 90.8% |
| ISC | 5 | 6.6% |
| Apache-2.0 | 1 | 1.3% |
| BSD-3-Clause | 1 | 1.3% |
| **Total** | **76** | **100%** |

All dependencies use permissive licenses. No GPL or AGPL packages were found.

## 2. License Comparison

| Feature | MIT | Apache-2.0 | GPLv3 | AGPLv3 |
|---------|-----|------------|-------|--------|
| Type | Permissive | Permissive | Strong copyleft | Strong copyleft |
| Use in proprietary product | Yes | Yes | No | No |
| Must share source code | No | No | Yes, when distributed | Yes, when distributed or used over a network |
| Explicit patent grant | No | Yes | Yes | Yes |
| Notice requirement | Keep copyright and license text | Keep license, NOTICE file, and state changes | Keep license and copyright notices | Keep license and copyright notices |
| Network use triggers source sharing | No | No | No | Yes |

## 3. Compatibility Matrix

Can code under the row license be included in a project released under the column license?

| Dependency license | MIT project | Apache-2.0 project | GPLv3 project | AGPLv3 project | Proprietary product |
|--------------------|-------------|--------------------|---------------|----------------|---------------------|
| MIT | Yes | Yes | Yes | Yes | Yes |
| Apache-2.0 | Yes | Yes | Yes | Yes | Yes |
| GPLv3 | No | No | Yes | Yes | No |
| AGPLv3 | No | No | Yes | Yes | No |

"No" means the combined work would have to be released under the stronger copyleft license.
## 4. Compatibility Issues in a Proprietary Commercial Product

**MIT, ISC and BSD-3-Clause (75 of 76 packages with these or similar terms).** These are safe to use in closed-source software. The only obligation is to keep the copyright notice and license text with any distribution. BSD-3-Clause also forbids using the authors' names to endorse the product.

**Apache-2.0.** Also safe for proprietary use. The product must include a copy of the license, keep the contents of any NOTICE file, and mark files that were modified. It adds an explicit patent grant from contributors, but that grant ends if the user starts a patent lawsuit over the work.

**GPLv3.** This is the main risk. If a product that combines or links GPLv3 code is distributed to customers, the whole combined work must be released under GPLv3, with its source code available. That is incompatible with keeping the product's source proprietary. GPLv3 also adds rules about installation information on consumer devices and its own patent terms. Using GPL code purely inside the company without distributing it does not trigger these duties.

**AGPLv3.** It has all the GPLv3 obligations plus a network clause, covered in Section 5.

**Direction matters.** Compatibility is one-way. MIT and Apache-2.0 code can flow into GPL or AGPL projects, but GPL or AGPL code cannot flow into a proprietary product.

**Transitive dependencies.** A single copyleft package deep in the dependency tree can still impose its terms. This is why the audit uses `license-checker`, which covers direct and transitive packages. The current result shows no GPL or AGPL packages, so the project is clear for proprietary use.

**Practical steps.** Keep a record of third-party notices, re-run the audit whenever dependencies change, and block copyleft licenses in review.

## 5. Implications of Adding an AGPL-3.0 Library

### Legal implications

- **Network clause.** Under AGPLv3 Section 13, if users interact with the software remotely over a network, the operator must offer them the complete corresponding source code. Hosting the product as a service is enough to trigger this, even if nothing is distributed.
- **Reach into proprietary code.** If the AGPL library is linked into the same program (for example, loaded with `require()` in the same Node process), the combined work is a covered work. The product's own proprietary source would then have to be offered under AGPLv3.
- **No proprietary relicensing.** The product could not be kept closed-source, and no additional restrictions may be placed on recipients.
- **Risk of non-compliance.** Violating the license can end the right to use the library and can lead to legal claims, forced disclosure, or removal of the product from the market.

### Architectural implications

- **Replace it.** The safest option is to use a permissively licensed alternative (MIT, Apache-2.0 or BSD).
- **Buy a commercial license.** Some AGPL projects offer a separate paid license from the copyright holder, which removes the copyleft obligations.
- **Isolate it.** Run the AGPL component as a separate service, container or process that communicates through a network API or command line, and keep it unmodified. This reduces the chance that the proprietary code counts as part of the covered work, but the boundary is legally uncertain and should be reviewed by counsel.
- **Avoid modifying it.** Changes to the AGPL code must be shared with users, so keep changes out of the component or be ready to publish them.
- **Add controls to the pipeline.** Run the license audit in CI, block AGPL and GPL packages by default, and keep a software bill of materials with SPDX identifiers so new copyleft dependencies are caught early.

### Conclusion

The current dependencies (express, lodash and mysql2, with their transitive packages) are all permissive. Adding an AGPL-3.0 library would change that, and should only happen after replacing it, licensing it commercially, or isolating it in a separate service.

## 6. SPDX Header Verification

Command run from the repository root:

`grep -rn "SPDX-License-Identifier" --include="*.js" --exclude-dir=node_modules --exclude-dir=.git .`

Result:

| File | Line | Header |
|------|------|--------|
| ./index.js | 1 | `// SPDX-License-Identifier: Apache-2.0` |
| ./swe311-lab01/index.js | 1 | `// SPDX-License-Identifier: Apache-2.0` |

Every JavaScript source file in the repository carries the SPDX identifier on its first line.

## 7. License Files

- `LICENSE`: full Apache License 2.0 text, present in the repository root and in `swe311-lab01/`.
- `NOTICE`: attribution notice, present in the repository root and in `swe311-lab01/`.