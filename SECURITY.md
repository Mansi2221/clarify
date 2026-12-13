# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| latest  | Yes       |

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Email**: mansianilpatil2425@gmail.com
2. **Subject**: `[SECURITY] clarify — <brief description>`
3. **Response time**: Within 48 hours

Please do not open public issues for security vulnerabilities.

## Security Controls

- Security response headers (X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy) via Next.js config
- API key stored in environment variables, never committed
- Input sanitization on user briefs before LLM processing
- No user data persistence — all conversations are ephemeral
- Dependabot enabled for automated dependency updates
