# 🌿 jonaebert.de

[![Lizenz: GPL v3](https://img.shields.io/github/license/jonaebert/jonaebert.de)](LICENSE)
[![Release](https://img.shields.io/github/v/release/jonaebert/jonaebert.de?logo=github)](https://github.com/jonaebert/jonaebert.de/releases)
![Node.js](https://img.shields.io/badge/node-%3E%3D22.17-blue?logo=nodedotjs)

**Persönliche Website von Jona Ebert (they/them)**
Erstellt mit **SvelteKit** und **Tailwind CSS**, selbst gehostet auf einem **Hetzner**-Server mit **Coolify**, mit einem Basisdesign von **BÜNDNIS 90/DIE GRÜNEN**.

---

## 🚀 Technik

- **Frontend**: SvelteKit 3 mit Svelte 5, Server-Side Rendering über `@sveltejs/adapter-node`
- **Styling**: Tailwind CSS 4 (Farben und Schriften nach dem GRÜNEN CI)
- **CMS**: Strapi (selbst gehostet), Inhalte und Medien kommen per API; Medien laufen über den Proxy unter `/cms`, der Bilder (AVIF, PNG, JPEG, GIF, TIFF) als WebP ausliefert
- **Kontaktformular**: n8n-Webhook, geschützt mit Cloudflare Turnstile
- **Features**: Blog, Kalender mit ICS-Export, RSS-Feed, Sitemap, Dark Mode, Skeleton-Ladezustände (boneyard)

## ⚙️ Konfiguration

Die Konfiguration wird **zur Laufzeit** aus der Umgebung gelesen. Es stecken keine Werte im Build oder im Image und es gibt keine `VITE_`-Variablen. Alle Werte sind nur serverseitig verfügbar.

| Variable                | Bedeutung                                                     |
| ----------------------- | ------------------------------------------------------------- |
| `JE_API_BASE_URL`       | Basis-URL der jonaebert.de-API                                |
| `JE_CMS_BASE_URL`       | Basis-URL des CMS                                             |
| `JE_N8N_CONTACT_URL`    | n8n-Webhook für das Kontaktformular                           |
| `JE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile Site-Key (im Browser ohnehin öffentlich) |

Vorlage: [`.env.example`](.env.example). Lokal nach `.env.local` kopieren und ausfüllen. `.env*`-Dateien sind per `.gitignore` ausgeschlossen.

## 💻 Lokale Entwicklung

Voraussetzung: Node.js ≥ 22.17.

```bash
git clone https://github.com/jonaebert/jonaebert.de.git
cd jonaebert.de
cp .env.example .env.local   # Werte eintragen
npm ci
npm run dev
```

Nützliche Skripte:

| Befehl           | Zweck                                                           |
| ---------------- | --------------------------------------------------------------- |
| `npm run dev`    | Entwicklungsserver (erzeugt vorher die API-Typen mit `gen:api`) |
| `npm run build`  | Produktions-Build                                               |
| `npm run check`  | `svelte-check` (Typen)                                          |
| `npm run lint`   | Prettier und ESLint                                             |
| `npm run format` | Code formatieren                                                |

`npm run gen:api` erzeugt `src/lib/api/openapi.ts` aus der OpenAPI-Beschreibung der API (`JE_API_BASE_URL`). Die Datei ist generiert und nicht im Repository.

## 🐳 Docker

Das [`Dockerfile`](Dockerfile) baut ein schlankes Production-Image (Multi-Stage, `node:24-alpine`, läuft als `node`-Benutzer auf Port 3000, Health-Endpoint `/health`). Es enthält keine Konfigurationswerte, diese werden beim Start als Umgebungsvariablen übergeben:

```bash
docker build -t jonaebert.de .
docker run --rm -p 3000:3000 \
  -e JE_API_BASE_URL=... -e JE_CMS_BASE_URL=... \
  -e JE_N8N_CONTACT_URL=... -e JE_TURNSTILE_SITE_KEY=... \
  jonaebert.de
```

## 🔄 Branches und Releases

- `production` ist der einzige Hauptzweig, alle PRs gehen direkt dorthin (PR-Previews unter `pr-<n>.test.jonaebert.de`). Dependabot arbeitet dagegen, samstags um 06:00 Uhr (Europe/Berlin).
- Ein Release entsteht, wenn ein PR mit angehobener Version in `package.json` (Schema `YY.MM.N`) nach `production` gemergt wird. Ist die Version bereits getaggt (z. B. Dependabot-Merge), hebt der Workflow sie automatisch auf die nächste `YY.MM.N` an und committet das auf `production`.
- Bei jedem Push auf `production` legt der Workflow [`release-on-production.yml`](.github/workflows/release-on-production.yml) Tag und GitHub-Release an (falls die Version neu ist) und zieht den Zweig `latest` nach.
- Der Workflow [`docker-image.yml`](.github/workflows/docker-image.yml) baut dabei das Image und pusht es nach `ghcr.io/jonaebert/jonaebert.de` (Tags: Version und `latest`).
- Coolify deployt derzeit noch per Git-Build (Railpack) vom Zweig `latest`. Die Umstellung auf das GHCR-Image ist vorbereitet.

## 📄 Lizenz

Der Quellcode steht unter der [GNU General Public License v3.0](LICENSE). **Ausgenommen** sind Logos und Marken Dritter (`static/about_logos/`) sowie eigene Medien, Namen und Logos. Details stehen in [`NOTICE.md`](NOTICE.md). Verhaltenskodex: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
