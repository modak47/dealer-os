# Standalone Bike Buyer source and isolation evidence

Recorded 3 December 2026. The new app lives at `apps/bikebuyer-uk` in DealerOS,
on `codex/bikebuyer-standalone-release-20261203`, based on GitHub main commit
`0a578ac9c744020bc0891e8519f1633de71d45b1`. Preparation and initial verification
used a separate clone at `782c5545f973bdf2bcdf19c2f102707d9ba667b4`; its eight
unrelated local commits were not included in the publishing branch. The app's
receiver-function test uses an exact SQL fixture inside the app, so publishing
does not require those commits. Its public UI is a copy of the saved
Bike Buyer release candidate; it does not require the CMS publication renderer.

## Original source and backup

- Repository: `https://github.com/modak47/motorcycle-cms`.
- Source branch: `codex/bike-buyer-release-candidate-20261023`.
- Exact source commit: `701d1b43a29303c0daec253ad902275f858be91e`.
- Backup: `sean-bikebuyer-original-701d1b4.zip`, stored beside the new DealerOS clone.
- SHA256: `15e9bb6eadb2b92ea481b36f334027f07b9d0e58afc11d69df93f32d7e89b220`.
- Scope: a Git archive of the exact commit, containing 1,448 tracked files.

This is a source snapshot backup. It is **not a full Git history backup** or a
backup of hosted databases, hosting settings, ignored local files or secrets.
The attempted all-history bundle was not usable because unrelated diagnostic
refs contained partial blob objects; it is not counted as a backup.

The original source worktree was independently compared with every tracked file
in that SHA256-verified archive. There were zero content differences after Git
CRLF conversion was normalized for UTF-8 text. This comparison reads the original
files without changing them. The copy and its commits use the separate DealerOS
clone; the original CMS repository and its GitHub branches are preserved.

## Copied UI checksums

`source-checksums.json` records each copied UI file, source SHA256, copy SHA256 and
comparison result. The comparison covers components, content helpers, source JSON,
global CSS and the entire `public/bike-buyer` asset folder.

- All **281 public assets are byte-for-byte identical** to the archived source.
- **44 inherited text files differ only in line endings**: 13 visible component
  files, 18 content helpers, 11 source JSON files and the two global CSS files.
- The metadata adapter `src/components/bike-buyer/PreviewSeo.tsx` selects the new
  deployment origin and indexing settings for canonical/social metadata and
  JSON-LD.
- One separately approved accessibility exception removes only the Google review
  badge's overriding `aria-label` in `HomepageTemplate.tsx`. Visible text and CSS
  are unchanged. Its original LF-normalized SHA256 is
  `3d4304ae53cf41fa7bd9770b2f6c5e05dee0a118e6cf9cb0b0b70bcc4a270abb`;
  the approved copy is
  `5880eaab3ce5c524b792d3b64462057227a08f240deac41a75f179acdb68a09a`.
  Independent text comparison found precisely that attribute removal and no
  other change to this component. The app integrity manifest retains the source
  hash and records this explicit exception; its test reconstructs the original
  attribute to check all other bytes. These are the only two modified inherited
  files in the UI comparison scope.
- Added files within the comparison scope are `site-deployment.ts`,
  `site-snapshot.ts` and the generated `frontend-source-integrity.json` manifest.
  New root routes, layout/configuration and private enquiry backend files are
  separate app adapters rather than modifications to the original repository.

`verify-source-copy.ps1` reproduces this independent comparison using the verified
archive, original source directory, copied app directory and output JSON path.
It reads the source commit from the archive's Git ZIP comment and emits only
paths, sizes and hashes. The app also has its own stricter frontend integrity
verification for production builds. Rendered comparisons and form acceptance
checks are recorded separately by the deployment task.

## DealerOS build and deployment isolation

The initial-copy counts above describe the source-preserving launch. Subsequent
explicit owner requests on 3 December authorize matching make/model dropdowns
and customer-facing technical-failure help in five inherited files. The original
hashes remain pinned; the manifest now records six exceptions including the
earlier accessibility fix. Exact current hashes, source provenance and rendered
verification are in `apps/bikebuyer-uk/docs/MAKE-MODEL-FAILURE-ACCEPTANCE.md`.
The original archive, static page JSON, media assets and Sean's CMS repository
remain preserved.

The root TypeScript exclusion and ESLint global ignore apply only to
`apps/bikebuyer-uk/**`. Parsed TypeScript file selection confirmed that no new app
files are included and every pre-existing app file remains included. ESLint's
path-ignore API confirmed the same boundary for DealerOS, MotorLeads and the
MotorGeeks portal paths.

The new app has its own package, lockfile, TypeScript aliases, ESLint and Next
configuration. It must be installed, checked and deployed from its own package
directory or from isolated release staging. Root `.vercelignore` excludes the
copy from DealerOS-root CLI uploads; its existing application paths remain
included. It does not control an isolated app upload. Existing Vercel project
links must never be copied into the new app.

Root Git ignores additionally cover only the new app's generated directories and
`/supabase/.temp/`. The latter is private local CLI cache and must never be staged.
Ignore matching verified that generated app output and the Supabase cache are
excluded while source and the example environment file remain eligible.

## Private store verification

The additive standalone store script is
`apps/bikebuyer-uk/docs/operations/001-private-store.sql`. It requires independently
verified DealerOS project and permanent Vercel-origin operator markers before any
mutation and refuses schema or runtime-role collisions. It creates only this
app's private queue, rate windows, photo sessions, photos, drafts and read-only
identity. Confirmation emails are absent; production references start at
`BBUK-100001` to avoid the earlier preview range.

`node --test tests/private-store-schema.test.mjs`, run from the app directory,
passed all four local PostgreSQL/PGlite checks. They exercised the real runtime
grants and RLS, successful queue/photo/draft writes, reference allocation, browser
and unrelated-role denial, immutable runtime identity, no enquiry deletion,
guard rejection and preservation of existing DealerOS objects. The script itself
does not generate credentials or configure hosting. Provider provisioning and
hosted acceptance are separate steps.
