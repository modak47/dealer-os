# BikeBuyer automatic Git publishing

Verified 3 December 2026 at 17:13 UTC. This supersedes the earlier release's
manual-publishing status. Website code and existing integration settings are
unchanged by this configuration task.

- Repository: `modak47/dealer-os`.
- Production branch: `codex/bikebuyer-production`.
- Vercel project: `bikebuyer-uk-production` / `prj_qRDlc3J0WV0PAkiospOs64TgTa3y`.
- Application root: `apps/bikebuyer-uk`.
- Published address: <https://bikebuyer-uk-production.vercel.app/>.
- Successful Git builds automatically update that address. No separate CLI
  deploy or manual alias command is needed for updates to this branch.
- Production preflight, Next16.4.6 build/typechecking and London runtime remain
  configured. The separate address remains noindex; protected deployment URLs,
  Git fork protection and existing GitHub event settings remain unchanged.

## Native push verification

The owner completed GitHub authorization. The existing project was then linked
to the repository, its production branch changed from main to the dedicated
BikeBuyer branch, and automatic production domain assignment enabled. The only
project domain is the separate Vercel address above.

The first native Git build, commit `f1cde22f1a23c8d3c62ef205be49a5f61d7d72e1`,
correctly triggered but failed because the repository-root `.vercelignore`
removed the app's package.json. The previous valid deployment kept serving.

An app-level `.vercelignore` now overrides the root fallback, excludes generated
and private local files, and retains source, package/lock files and original
source-checksum data. DealerOS's root ignore file remains unchanged.

A real push of `a142c5a34af3118e63cb24c92348078514c5854a` automatically created
production deployment `dpl_5aTYuWaL5m3VKW9zqCELdPvoMeUS`, with `source=git` and
the expected GitHub branch/author/commit metadata. Its build logs confirmed the
correct ignore file, app package version, successful production preflight and
build/typecheck. Vercel automatically assigned the public address to this
deployment. This proof used no manual deployment, deploy hook, GitHub Actions
secret or manual alias assignment. Later documentation pushes may publish
the same application code with a newer commit/deployment.

## Published checks and boundaries

Read-only hosted Playwright checks covered `/`, `/privacy-policy/`,
`/about-us/company-information/` and the AJS purchase article at 1440x900,
1280x800, 768x1024 and 390x844. Footer contacts, real footer navigation,
article-link clearance and current legal text passed; no horizontal overflow,
JavaScript/console errors or failed requests occurred. Contact default actions
were prevented; no call, email or WhatsApp message was sent.

Royal Alloy/Royal Enfield/Yamaha catalogue responses, photo/registration lookup
readiness, worker authentication and noindex robots were verified. No paid
registration lookup, photo upload or new customer enquiry was performed. The
existing BBUK-100003 receipt remained delivered after automatic publication.

`node apps/bikebuyer-uk/scripts/verify-source.mjs` passed: 331 source entries,
617 original routes and 15 previously approved exceptions. This change only
adds deployment exclusions/documentation; no customer UI or API logic changed,
so another full local visual/unit run was unnecessary. The actual Git build and
the published browser checks validate the changed deployment path.

Read-only final comparison confirmed unchanged production deployment IDs and
production branches for DealerOS, MotorGeeks, its portal, both original CMS
projects and YesMoto. GitHub main remains
`0a578ac9c744020bc0891e8519f1633de71d45b1`. The existing public BikeBuyer website,
its domain/DNS and the Vercel Hobby billing plan were not changed. Commercial
launch and its previously deferred hosting-plan decision remain separate.

Future website updates must be pushed to `codex/bikebuyer-production`. Changes
on other branches are not production updates for this site. Do not move its
production tracking to main unless main first contains the intended app and the
deployment change has been deliberately reviewed.

References: [Vercel Git production branches](https://vercel.com/docs/git#production-branch),
[monorepo ignore precedence](https://vercel.com/docs/deployments/vercel-ignore#monorepos).
