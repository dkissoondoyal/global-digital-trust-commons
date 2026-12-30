# Privacy principles

This experimental v0.1 does not collect account credentials, connect to external APIs, transmit questionnaire answers or store a server-side assessment history. Enter fictional data only.

The public standalone page contains all application logic inline and does not make network requests through its own code. The private WordPress deployment is embedded in an iframe with restrictive network policy. The surrounding WordPress host may have separate logging, analytics and cookies; these are outside the scope of the demonstration. A GitHub Pages deployment likewise inherits GitHub's hosting infrastructure and associated logs, even though the demonstration code does not send assessment answers.

No partner contact data, volunteer consent details, or security-relevant assessments belong in the public repository. Public releases should use synthetic or appropriately consented, de-identified evidence only.


## Separate products

This statement describes the public v0.1.0 synthetic demonstration only. It is not a privacy notice for Email Guardian or the controlled desktop pilot. Review the [Email Guardian Marketplace listing](https://workspace.google.com/marketplace/app/gdtc_email_guardian/618069521629), including its displayed permissions and product-specific privacy link, before installation. See [product status](PRODUCT_STATUS_2026-12-30.md) for the separate boundaries. Do not submit genuine mail, personal details, credentials or private assessment data to this demo or public GitHub issues.
