# Published audit-correction release

3 December 2026, verified at 16:49 UTC. This is the current release record;
earlier production-verification documents are historical.

Subsequent update: [automatic Git publishing](AUTOMATIC-PUBLISHING.md) is now
connected and verified on the dedicated BikeBuyer production branch. The
manual-publishing status below records the earlier audit-release setup.

- Address: <https://bikebuyer-uk-production.vercel.app/>.
- Project: `prj_qRDlc3J0WV0PAkiospOs64TgTa3y`.
- Current deployment: `dpl_J1tb9vnacVfgXZREsfrxVdWU7CWJ`, READY, production target.
- Runtime source: `c5e089daf64985b23dbda3b233b3e0b4143259ae` on
  `codex/bikebuyer-audit-remediation-20261203`, pushed to the DealerOS repository.
- Production preflight and Vercel production build/typecheck passed.
- The separate address remains anonymous and noindex. Deployment URLs retain
  Vercel authentication. No public BikeBuyer domain or DNS setting was changed.
- Paid plan upgrade deferred by the owner. Hobby billing remains unchanged;
  commercial launch remains deferred as described in the remediation report.
- Vercel automatic Git publishing remains unconnected. Source is in GitHub;
  the verified saved source was deployed directly. This is separate from
  DealerOS/Supabase enquiry delivery.

## Checks

`npm test`: 82 unit/integration checks passed. Browser coverage: 76 distinct
checks passed across the full suite and focused final reruns; the one optional
inventory case is covered by the actual crawl. The final contact-only run
passed all 17 checks, including real footer navigation at intermediate scrolling
positions. See [remediation](AUDIT-REMEDIATION.md) for the resolved fixture
failures, exact routes, states, sizes and source-preservation evidence.

Local and hosted crawls each rendered 682 URLs, covering all 617 source pages
and linked pagination. No broken pages, missing fragments, template placeholders,
horizontal overflow, page/console errors or failed network requests were found.
The hosted crawl was on the initial audit release `dpl_6fScKdRLNVYnoGv2bzz7g4PAKR2T`.
Its only subsequent product change clears floating controls from footer links
and copy. That change alters no URL/content/server endpoint and received the
17-case local regression plus final hosted checks at all four viewports.

The final hosted check at 1440x900, 1280x800, 768x1024 and 390x844 confirmed:

- Phone `tel:+447984763470`, WhatsApp `https://wa.me/447984763470`, and email
  `mailto:info@bikebuyeruk.co.uk` activate from their actual footer hit targets.
  Links are underlined, at least 44px high, and WhatsApp opens separately.
  Default actions were prevented during tests; no call, chat or email was sent.
- Footer company navigation stays clickable while scrolling and floating
  controls clear narrow article text. Final screenshots were visually reviewed.
- Current company/privacy text is published and restored AJS links resolve.
- Royal Alloy returns 15 models, Royal Enfield 24 and Yamaha 171; the distinct
  makes remain separated. Photo and registration-lookup readiness return 200.
  No paid registration lookup or new photo upload was performed in this release.
- Worker endpoint rejects unauthenticated requests with 401; robots disallows
  indexing of the separate review host. No browser or network errors occurred.
- Existing test receipt BBUK-100003 is still delivered on the final deployment.
  Its DealerOS lead is 1751; the two existing private JPEGs were independently
  checked against their staged bytes by size/SHA256 during this task. No new
  customer lead was created by this content/contact release.

Read-only scheduler check: delivery and maintenance jobs are active and last
succeeded at 16:45 UTC. Daily retention is active and has not yet had its first
scheduled run; it was not manually invoked. Alerts and confirmation email remain
off. No schedule, database role or storage schema changed in this task.

Read-only deployment comparison confirms DealerOS, MotorGeeks and both original
CMS projects retain their previous production deployment IDs. GitHub main remains
`0a578ac9c744020bc0891e8519f1633de71d45b1`. Original source snapshots/assets and
Sean's original CMS are preserved. Later documentation commits do not change the
runtime source identified above.
