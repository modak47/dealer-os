# Technical audit remediation acceptance

3 December 2026. Owner-authorized corrections to the independent BikeBuyer app. Original RC701d1b4 source JSON, route inventory and assets remain pinned and unchanged.

## Archive membership and pagination

The source contains199 purchase pages. The Honda, Yamaha and Triumph make archives now list60,40 and12 of those actual records, respectively, through the existing twelve-card pagination. A recovered membership requires both a same-make purchase headline and an explicit article link to an existing same-make manufacturer page. Existing explicit taxonomy memberships remain valid; model/place membership is not inferred from ambiguous geography, model spellings or incidental prose. No new purchase record or route was created.

Honda first/page2/lastpage5, Yamaha lastpage4, Triumph completepage1 and the main199record archive lastpage17 were checked. Last-page card counts areHonda12,Yamaha4,mainarchive7. Non-integral,zero,malformed and out-of-range pages return404 rather than silently becoming page1. The genuine empty Indian manufacturer category contains no invented related cards or empty listing heading.

## Empty purchase sections and internal links

The presentation helper omits936 headings whose purchase sections contain no body before a peer/ancestor heading. All936 are empty peer h3sections in the original199 purchase pages. Populated body/list blocks and genuine parent/child heading outlines stay intact. The effective combined legal/copy/technical render was scanned:199purchasepages and zero empty peer sections remain.

Ten intended article links now normalize legitimate internal path slashes before the exact brand/publication/available-route checks. Unknown routes, foreign tenants, draft/non-indexable pages and malformed/traversal paths remain rejected. The404 wrapper uses the standard bike-buyer-uk brand scope, restoring the existing black-on-green valuation CTA instead of the former black-on-black button. All617 effective source paths stay identical.

## Verification

- Five focused unit cases passed: all199 record membership/evidence, unchanged model/place taxonomies,936empty sections with populated copy preserved,tenlinks with denial cases,strict query parsing.
- Five browser cases passed: four viewport flows plus allten source/destination article links. Sizes1440×900,1280×800,768×1024,390×844. Pagination boundaries, main archive lastpage, empty category, purchase article flow, crosslinks and404 were checked.404 axe scans found no WCAG2/2.1A/AA violations. No unexpected page or failed network errors in that suite.
- Typecheck and targeted ESLint passed after composing raw snapshots -> applyLegalPageContent -> applyAuditContentCorrections. No legal/copy/metadata text was authored in this technical scope.
- Before/after full-page captures36each, plus20focused viewport captures, are outsideGit under workspace bikebuyer-audit-20261203/technical-remediation. Human inspection covered the responsive archive grid, page2/lastpage navigation, complete model captions, empty-category absence of fabricated cards, purchase section transition, restored BMW link and404 CTA. An existing floating contact rail overlap with article anchors was reported to the root owner for its separate guard fix and final regression.

Commands: node --test tests/archive-integrity.test.mjs; npm run test:visual -- archive-remediation.e2e.ts (unique BIKEBUYER_VISUAL_OUTPUT folder); npm run typecheck; targeted npx eslint. The root owns the authoritative full suite, final build, source verification and deployment checks.

## Preserved source provenance

The original hashes below were retained. Each current technical edit has an explicit owner-authorized exception in the manifest; the pre-remediation manifest backup is outsideGit. New helper/test files are independent additions. The optional original-copy pixel comparison is historical evidence; these intentional corrections are checked against their stated resulting behavior without rewriting approved original references.

| Inherited file | Original SHA256 | Current approved SHA256 |
| --- | --- | --- |
| `src/components/bike-buyer/NotFoundPage.tsx` | `5f13439400b62e8b6d6dfe978b50b267fc1065b8a22617041b96b4fd4d1d3cb5` | `923de1d32d435ec17f6e09446bbbbb5d1f69bbf6a5f99290f9ee19da3ce075af` |
| `src/components/bike-buyer/StagedPageTemplate.tsx` | `35868aaa3b3a4d7fc96514355070f61983fa0ea80d79b51792bbecd05509c801` | `f16b3602e6b48786fb502bf8a6f76069228728a5c8b871f1e86e24bd4a2900f0` |
| `src/content/bike-buyer-preservation.ts` | `330d9c0e94870b36d72517347d6abc1446073969ec25a498097140257371e41c` | `ba085f7cd2f45f9e33575aea20171c3cd07dcc658b0c549b4bd8d593ebd1dea2` |
| `src/content/bike-buyer-staging.ts` | `709cc2aedb882772813a521fd8d31c81de32d175bb6a8b47a95efa435811c33e` | `828f936bd763aedcf01d38f908caf591265ab1177e7634009820431955740a69` |
| `src/content/brand-links.ts` | `22379b51e95ebbafea6fb42d874226e2a4eff92c81f524b93374c57dfb1d950b` | `ee157129a1351b0999fc52fb06b8d78ecb242e449dae89c81d04c056cc8cafa4` |

## Whitespace-aware article links

A subsequent real rendered link check exposed source labels containing non-breaking spaces and twelve double-space label mismatches. The article matcher now searches normalized whitespace with an explicit mapping back to the original UTF-16 body positions. Each anchor displays the exact original body substring; repeated labels advance monotonically, and the existing brand/path/protocol checks and editorial replacementLinks remain unchanged. No wording, spaces, source JSON or source aliases were rewritten.

Full617effective-page scan:2425previouslymatched/resolved articlelinks become3349;924additional actualrendered links across230pages, zero lost prior matches, zero matched links blocked by destination guards. The241residual labels are absent from the effective body because earlier approved copy corrections replaced their original wording (mostly old free-nationwide labels); no whitespace mismatch remains, and removed claims are not resurrected or semantically guessed. Audit detail: workspace technical-remediation/whitespace-link-scan.json.

Five focused unit checks pass for NBSP,emoji/UTF-16 offsets, repeated labels, differing whitespace runs, replacementLinks and exact text preservation across all617pages. Four targeted browser cases verify the real AJS payment/collection links plus both generic valuation articles at1440×900,1280×800,768×1024,390×844. The original StagedPageTemplate source hash remains pinned; its prior approved exception is retained in history and the current exception records this repair.
