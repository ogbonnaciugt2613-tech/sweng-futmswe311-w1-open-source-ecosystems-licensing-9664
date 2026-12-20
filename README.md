# Lab 1: Open-Source Ecosystems, Licensing & Intellectual Property

**Course:** FUTM SWE311 · Open Source Software  
**Due:** Sunday 20 December 2026  
**Marks:** 100

## Overview

#### Core Concepts

Open-Source Software (OSS) is governed by the Open Source Definition (OSD) maintained by the Open Source Initiative (OSI). Selecting a software license dictates how downstream developers, institutions, and businesses may modify, distribute, and monetize code:

- Permissive Licenses (MIT, Apache 2.0, BSD): Allow proprietary relicensing with minimal obligations (preserving copyright and license notices). Apache 2.0 additionally provides an explicit patent grant.
- Weak Copyleft Licenses (LGPL, MPL 2.0): Require modifications to the licensed files or libraries themselves to remain open-source while allowing linking within proprietary applications.
- Strong Copyleft Licenses (GPLv3, AGPLv3): Require any derivative work—and under AGPLv3, network-accessible SaaS deployments—to be distributed under the exact same license.

#### Lab Exercise 1.1: License Compliance Audit & SPDX Integration

Objective: Audit project dependencies for license compatibility and enforce machine-readable compliance using SPDX headers.

1. Project Setup: Create a new directory named swe311-lab01 and initialize a Node.js project using npm init -y.
2. Install Dependencies: Install express, lodash, and mysql2 (or inspect an existing open-source repository cloned locally).
3. Audit Transitive Licenses: Execute npx license-checker --summary to inspect all direct and transitive dependency licenses.
4. Compatibility Analysis: Assume your organization plans to release a proprietary commercial product incorporating these libraries, and later decides to integrate an AGPL-3.0 library. Document the legal and architectural consequences.
5. Apply SPDX Headers: Add valid LICENSE (Apache-2.0) and NOTICE files to the repository root, and prepend standard SPDX identifiers (// SPDX-License-Identifier: Apache-2.0) to all source files.

> **Lab Deliverable 1.1: Submit a Markdown report (LICENSE_AUDIT.md) containing the dependency license summary table, a license compatibility matrix comparing MIT, Apache 2.0, GPLv3, and AGPLv3, and your Git repository URL with verified SPDX headers.**

## Exercises

### Exercise 1: Lab tasks (100 marks)

#### Core Concepts

Open-Source Software (OSS) is governed by the Open Source Definition (OSD) maintained by the Open Source Initiative (OSI). Selecting a software license dictates how downstream developers, institutions, and businesses may modify, distribute, and monetize code:

- Permissive Licenses (MIT, Apache 2.0, BSD): Allow proprietary relicensing with minimal obligations (preserving copyright and license notices). Apache 2.0 additionally provides an explicit patent grant.
- Weak Copyleft Licenses (LGPL, MPL 2.0): Require modifications to the licensed files or libraries themselves to remain open-source while allowing linking within proprietary applications.
- Strong Copyleft Licenses (GPLv3, AGPLv3): Require any derivative work—and under AGPLv3, network-accessible SaaS deployments—to be distributed under the exact same license.

#### Lab Exercise 1.1: License Compliance Audit & SPDX Integration

Objective: Audit project dependencies for license compatibility and enforce machine-readable compliance using SPDX headers.

1. Project Setup: Create a new directory named swe311-lab01 and initialize a Node.js project using npm init -y.
2. Install Dependencies: Install express, lodash, and mysql2 (or inspect an existing open-source repository cloned locally).
3. Audit Transitive Licenses: Execute npx license-checker --summary to inspect all direct and transitive dependency licenses.
4. Compatibility Analysis: Assume your organization plans to release a proprietary commercial product incorporating these libraries, and later decides to integrate an AGPL-3.0 library. Document the legal and architectural consequences.
5. Apply SPDX Headers: Add valid LICENSE (Apache-2.0) and NOTICE files to the repository root, and prepend standard SPDX identifiers (// SPDX-License-Identifier: Apache-2.0) to all source files.

> **Lab Deliverable 1.1: Submit a Markdown report (LICENSE_AUDIT.md) containing the dependency license summary table, a license compatibility matrix comparing MIT, Apache 2.0, GPLv3, and AGPLv3, and your Git repository URL with verified SPDX headers.**

## How to submit

1. Put each exercise in its own folder or package (for example `exercise_1_1/`).
2. Commit and push your work to the `main` branch. The build check runs on every push.
3. Add any written answers (reflections, explanations) to `ANSWERS.md` in this repository.
4. Open the lab in SWENG LAB and click **Submit for marking**. Your code is marked against these exercises.

---

*SWENG LAB · Software Engineering Laboratory*
