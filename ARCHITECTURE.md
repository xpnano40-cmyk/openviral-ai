# Architecture

The Vite app is a static React client. Hash routes work on repository subpaths without server rewrites. The built page loads bundled scripts, styles and artwork from the deployment origin.

| Module | Responsibility |
| --- | --- |
| `schema.ts` | Versioned Zod records, migration, file size and image validation |
| `storage.ts` | Transaction-complete IndexedDB reads, updates and deletes |
| `i18n.ts` | Localized script scaffold strings; interface copy is English |
| `creative.ts` | Templates, timing, continuity, prompt adapters and publishing review |
| `ollama.ts` | Provider interface, loopback validation, model discovery and NDJSON streaming |
| `export.ts` | Download formats and spreadsheet-safe escaping |
| `main.tsx`, `story.tsx`, `views.tsx`, `ui.tsx` | Workspace state, feature views, reusable controls and print layout |

## Project schema

A version 1 JSON project includes identity, brief, platform and timeline settings, script/provenance, alternate endings, scenes with cast ID links, character profiles, calendar entries, saved prompts, and reusable templates. IDs are unique within each collection. A character pack is an array of character records. A prompt pack is a `{version: 1, name, text}` object. Import assigns a new outer project ID and preserves internal relationships. Character pack import assigns new character IDs.

IndexedDB's database version manages store layout. Project schema versions manage record compatibility independently. The read path can normalize unversioned v1-shaped records and supplies defaults for later optional fields. Unknown future versions fail validation. When adding versions, introduce a stepwise migration before the current schema parse and test it against old JSON fixtures.

A provider supplies model discovery and streamed text generation. Add a prompt template through the typed adapter map. Add localized generation copy in `i18n.ts` and register the language in `schema.ts`. New formats should expose a pure serializer where feasible and use the same export menu and download helper.
