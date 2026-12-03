# Security and privacy

Report sensitive findings privately using GitHub Security → Report a vulnerability once the repository owner enables private reporting. If unavailable, contact a maintainer through the contact method on their profile. Include affected version, impact and safe reproduction details. Please redact project content and reference images.

## Review

The app has no credentials, accounts, paid APIs, or analytics. Project content is rendered as React text. Imports are bounded to 20 MB, parsed with Zod, and receive a fresh project ID. Character image references accept embedded PNG, JPEG or WebP data URLs. Local uploads also check image signatures and cap each file at 2 MB. CSV exports escape quotes and prefix common formula triggers. Production CSP restricts scripts and external destinations. Ollama connections are explicitly enabled, limited to loopback origins, omit credentials and reject redirects. No project content is sent during model discovery.

## Limits

Local browser storage is accessible to the browser profile and any app served from the same origin. Keep separate profiles or dedicated origins for shared machines or unrelated deployments. Browser extensions and a compromised host or loopback process are outside the app's trust boundary. Enable Ollama's server-side cloud disable setting for local-only inference. Hosting providers can receive standard page request metadata. Downloaded project files are plaintext, may include reference images, and are not removed when browser data is deleted. Markdown and CSV should be opened with current viewers and their normal protections enabled. Total storage is browser-quota dependent and writes in different tabs can overwrite one another. This is a project-level review, not an independent audit.
