<p align="center"><img src="public/logo.svg" width="72" alt="OpenViral AI logo"></p>

# OpenViral AI

**Create more. Pay nothing. Own everything.**

OpenViral AI is a local-first workspace for writing a short film, breaking it into shots, and carrying recurring character details from one prompt to the next. Use the templates immediately or connect your own Ollama installation for original script and dialogue generation.

![MIT license](https://img.shields.io/badge/License-MIT-brightgreen) ![React](https://img.shields.io/badge/React-19-149eca) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6) ![Vite](https://img.shields.io/badge/Vite-7-646cff)

![OpenViral AI storyboard workspace with The Last Signal example](docs/screenshots/storyboards.png)

[Story Studio screenshot](docs/screenshots/story-studio.png) · [Mobile screenshot](docs/screenshots/mobile.png)

## What you can do

- Draft short scripts and dialogue in English, French, Arabic, and Spanish. Set genre, tone, audience, platform and duration. Generate alternatives using templates or local Ollama.
- Convert scripts to editable scenes. Reorder via drag and drop or move controls. Assign performers, set timing and aspect ratio, and copy image and image-to-video briefs.
- Reuse or exchange character descriptions and reference images. Create and share typed prompt packs or use one of ten external-tool prompt templates.
- Generate publishing drafts and run an editorial pacing and clarity review. Plan posting dates locally.
- Save unlimited project records within browser quota. Back up complete project data to JSON. Share TXT, Markdown, CSV, or a browser-generated PDF.

## Run locally

Install Node.js 24 and npm. Extract the release archive or clone the repository after publication. From the folder containing `package.json`, run:

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. The first run includes the illustrated **The Last Signal** example. To preview the same static build used for Pages, run `npm run build` and then `npm run preview`. Keep using the same URL and browser profile to see the same local projects.

## Optional Ollama setup

Install [Ollama](https://ollama.com/download) and pull a compatible local model, for example `ollama pull qwen2.5:3b`. Model licenses and hardware requirements vary. On a shell-managed install, stop the old server before launching:

```sh
OLLAMA_NO_CLOUD=1 OLLAMA_ORIGINS=http://localhost:5173 ollama serve
```

For desktop and service installations, configure those variables using the [Ollama FAQ for your OS](https://docs.ollama.com/faq), then restart Ollama. Replace the example origin with the exact origin of the app. For GitHub Pages that means the site's scheme and hostname, such as `https://YOUR_HANDLE.github.io`, without the repository path. Keep Ollama bound to loopback.

Open **Settings → Enable local Ollama → Discover models** and pick a model. In Story Studio choose **Generate with Ollama**. Browser local-network permission, HTTPS policy or organization policy can affect hosted access. If that happens, open the local app.

## Publish on GitHub Pages

Create an empty repository named `openviral-ai` on GitHub. Keep it private while reviewing. From the extracted repository directory, run:

```sh
git init -b main
git add .
git commit -m "Initial release of OpenViral AI"
git remote add origin https://github.com/YOUR_HANDLE/openviral-ai.git
git push -u origin main
```

When ready to publish, set the repository visibility to **Public** for GitHub Free Pages. Open **Settings → Pages**, choose **GitHub Actions** as the source, then run **Actions → Deploy GitHub Pages → Run workflow**. Open the deployment URL shown in the job. Follow [GitHub's Pages setup instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) if the menus differ.

## Privacy

OpenViral AI has no accounts or telemetry. Projects and references live in the current browser. Local model discovery checks only the configured loopback server. Clicking Generate with Ollama sends the brief and written character details to that server. Static hosting can receive normal page request metadata. See [Security](SECURITY.md) for limits and deletion guidance.

## FAQ

**Does it render videos?** The app writes scripts, boards and prompts. Bring those to the media generator or editor you already use. Access and pricing for optional third-party tools vary.

**Can I keep character references consistent?** Text prompts carry your locked descriptions and selected cast. Attach the matching reference image manually in your external tool. Each generator controls its own output.

**How do I save a PDF?** Use **Export → Print / Save PDF**, then select **Save as PDF** in the print dialog. Use JSON for a restorable backup.

**Can I use it offline?** A local build and downloaded Ollama models can run offline. The hosted app needs to load its static assets and does not install a service worker.

**Does the toolkit know what's trending?** The toolkit derives suggestions and pacing estimates from your project. It does not query trends, measure engagement or forecast views.

## Contribute

See [Contributing](CONTRIBUTING.md), [Architecture](ARCHITECTURE.md), [Roadmap](ROADMAP.md), [Troubleshooting](docs/TROUBLESHOOTING.md), and the [Launch Kit](docs/LAUNCH-KIT.md). The application source is released under the [MIT license](LICENSE).

## Examples and verification

The [example projects](examples) include a rooftop sci-fi short, an 18-second dialogue comedy, a character pack, a locked-camera prompt template, and a sample storyboard PDF. See [test results and known limitations](docs/VERIFICATION.md) and [product research](docs/RESEARCH.md).
