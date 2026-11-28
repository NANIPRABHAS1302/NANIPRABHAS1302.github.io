# Security Policy

## Scope
This repository hosts the static personal portfolio website (`https://naniprabhas1302.github.io/`), interactive client-side widgets, and automated validation/deployment GitHub Actions workflows.

## Security Guarantees
- **Zero Client-Side Secrets:** No API keys, Personal Access Tokens, or private credentials are stored in client-side JavaScript or committed to version control.
- **Least-Privilege CI/CD:** All GitHub Actions workflows pin third-party actions to full 40-character commit SHAs and declare explicit least-privilege `permissions:` blocks (`contents: read` by default).
- **Safe SVG Generation:** All generated GitHub README SVGs use pure CSS/SMIL animations with zero `<script>` elements.

## Reporting a Vulnerability
If you discover a security vulnerability (e.g., XSS, supply-chain issue, or misconfigured workflow permissions), please report it privately via email to **naniprabhas1302@gmail.com** with reproduction details. You will receive an acknowledgement within 72 hours.
