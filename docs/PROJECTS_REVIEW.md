# Projects and case studies

The case study module is available through `npm run dev`. Normal production builds hide the routes, navigation and homepage cards. For a local production-mode preview, set `VEYON_PROJECTS_PREVIEW=1` for both the build and the local start command. Preview pages use noindex and stay out of the sitemap. Keep preview builds local.

## Publication review

Confirm delivery attribution, installation counts, engineering scope and outcomes, and the wording of machine interlocking and safety functions. Confirm name spellings and obtain permission for client and manufacturer names, logos and each photograph. The CED draft slots follow the order in the case study source document. Apply approved labels only after review. Add PLC/HMI makes and models only once confirmed. The publication switch in `lib/projects.ts` controls public routes, navigation, homepage cards and sitemap entries.

The document phone matches the existing company phone. The site's company email is currently blank. Confirm the source document email before adding it to the public contact configuration.

## Approved image filenames

Use WebP files under `public/images/projects` and register each image in `data/projects.ts` with its intrinsic width, height and descriptive alt text.

| Case study directory | Cover | Gallery |
| --- | --- | --- |
| `ced-plant-automation/` | `cover.webp` | `site-1-01.webp` through `site-4-01.webp`, with additional numbered images per site |
| `zinc-nickel-electroplating/` | `cover.webp` | `gallery-01.webp`, `gallery-02.webp` and so on |
| `core-shooter-automation/` | `cover.webp` | `gallery-01.webp`, `gallery-02.webp` and so on |
| `automatic-car-wash/` | `cover.webp` | `gallery-01.webp`, `gallery-02.webp` and so on |

Only place approved photographs under `public/`, where files are independently addressable.
