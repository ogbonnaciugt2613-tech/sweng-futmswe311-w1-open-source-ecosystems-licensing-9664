# Written answers

## Lab 1.1: License Compliance Audit and SPDX Integration

The full report is in `swe311-lab01/LICENSE_AUDIT.md`.

### Audit result

`npx license-checker --summary` found 76 packages: 69 MIT, 5 ISC, 1 Apache-2.0 and 1 BSD-3-Clause. All are permissive licenses, and none are GPL or AGPL.

### Compatibility in a proprietary commercial product

Permissive licenses (MIT, ISC, BSD-3-Clause, Apache-2.0) only require keeping copyright and license notices, so they are safe in closed-source software. GPLv3 requires the whole combined work to be released under GPLv3 when it is distributed, which conflicts with a proprietary product.

### Adding an AGPL-3.0 library

AGPLv3 adds a network clause: users who interact with the software over a network must be offered the source code, so hosting a service is enough to trigger it. If the library is linked into the same program, the proprietary code is pulled in too. The options are to replace the library, buy a commercial license, or isolate it as a separate service, with legal review of the boundary.

### SPDX compliance

`LICENSE` (Apache-2.0) and `NOTICE` are in the repository root. Every `.js` file carries `// SPDX-License-Identifier: Apache-2.0` on its first line.