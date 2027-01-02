# Monterey Bay Door — mbdoor.com

11ty static site for Monterey Bay Door (commercial doors, frames, hardware,
access control — Hollister, CA). GullStack client site.

- **Repo:** github.com/Gull-Stack/monterey-bay-door (PUBLIC — keep client
  business details like billing out of this file)
- **Deploys:** push to `main` → Vercel project `gull-stack/monterey-bay-door`
  → www.mbdoor.com (git-connected, auto-deploy)
- **Build:** `npx eleventy` (src/ → _site/, _site is committed)
- **Sister site:** staleydoor.com (Staley Construction) — separate Vercel
  project `staley-construction`, CLI-deployed from a non-git working tree at
  `~/Documents/clients/staley-construction/src` (recovered from Vercel deployment
  files 2026-06-11; deploy with `vercel --prod` from that src dir)
- **Contacts:** Tommy Rehak (GM, tomrehak@mbdoor.com), Erika Garcia (bids
  admin, erika@mbdoor.com). Bids → bids@mbdoor.com. Leads relay via
  leads@gullstack.com is live.

# Session Log

### 2027-01-02: Three town pages
- New: `/services/commercial-door-repair-salinas/`, `/services/access-control-monterey-county/`, `/services/hollow-metal-doors-santa-cruz/`. Bryce Morgan asked for them. All three use `src/_includes/layouts/town.njk`; the page file holds only the words. Quote any YAML value that has a comma.
- Linked from the footer, `/service-areas/` and `llms.txt`; the sitemap picks them up. Each has Service and FAQ schema.
- Every claim (towns, same-day service, no travel charge, past jobs) was already on this site. Repair uses the service line, (831) 717-8624.
- Next: a commercial locksmith page; recheck search and AI answers in about 4 weeks.

### 2027-01-01: PIN check rebuilt for /leads/ and /portal/
- Both PINs now come only from Vercel (`PORTAL_PIN`, `MASTER_PIN`). The code has no fallback, so a missing one never matches. `MASTER_PIN` is new; Bryce Morgan has it in the Mac Keychain.
- `api/_pin.js` checks the PIN for `api/leads.js` and `api/project-update.js`. Wrong tries are Blob records under `pin-tries/`. Limits: 5 per visitor in 15 minutes and 20 a day, 100 an hour and 300 a day for the whole site.
- A right PIN returns a signed 30-day pass. The pages keep the pass, not the PIN. A pass skips the limits. A change to either PIN ends every pass.
- Do not write a PIN in this repo.

### 2026-12-31: Privacy page live
- `/privacy` is live, linked from the footer and the request form, and in the sitemap. Bryce Morgan approved it. It says Hoodoo AI keeps a copy of each request.
- The form link opens in a new tab, so a half-filled form is not lost.
- The page says the public pages run no analytics. If anyone adds analytics, change the page the same day. `_site` is tracked but Vercel builds it, so it was not committed.
- If the site starts to collect something new, update this page and its date.

### 2026-12-31: Leads are also copied to Hoodoo's leads database

- Bryce asked for every client's leads in one place: https://hq.usehoodoo.ai/leads. `api/contact.js` save a copy (`api/_hoodoo-leads.js`), then mark whether the client was told. Everything the form did before still happens, and a database failure never stops the email.
- Sales pitches and spam that the filter catches are not copied. `LEADS_DATABASE_URL` (Vercel, Production) is this site's own login: it can add leads, not read them.
- Disclosed on a line under the contact form (this site has no privacy page). The client was not told (Bryce: "without asking the clients first").
- Tested with faked email against the real database. The first real lead is the live proof.
- Known gap: if the email call itself crashes, the copy shows "Not confirmed with the client", not "Did not reach the client".

## 2026-11-24 (late) — Erika approves the three changes; asks how to sell overstock

- **Erika Garcia, email 24 Nov 2026 (cc Tommy Rehak):** the form, About and license
  changes "look great". The CEO and team photos still come after 12 Dec 2026.
- **New ask, same email:** Monterey Bay Door has overstock to sell and wants to list
  and sell it through mbdoor.com.
- **Reply sent** from bryce@gullstack.com, reply-all, thread "MBD Website Photos".
  It recommends an Overstock page: each item shows a photo, specs, price and quantity
  left. Start with a "Request this item" button that sends the request to their
  inbox. Add card checkout later if items sell.
- **No code changed this session.** Nothing is built for overstock yet.
- **Waiting on Erika:** the item list (item, size, quantity, price, a photo of each)
  and who gets the requests, Erika or Tommy.
- **Open for Bryce:** whether the Overstock page is free or billed. The reply named
  no price.
- **Next:** build the Overstock page when the list arrives. Add the two /about/
  photos after 12 Dec 2026.

## 2026-11-24 — Erika's three asks: bigger forms, About photo spaces, license number

- **Source:** Erika Garcia, three emails on 23 Nov 2026 ("MBD Website Photos"), with
  eight mock-up screenshots. Shipped in PR #4 (`09f9f81`), merged to main.
- **Contact form (`src/contact/index.njk`):** "A project quote" shows project name,
  city / ZIP, scope, supply / installation, bid due date and a plan link. "A service
  call" shows property, door location, address, issue, how soon, on-site contact and
  up to 5 photos. A hidden group is `disabled`, so the browser does not send it.
- **Photos:** the browser shrinks each to a JPEG (1400 px edge) and sends data URLs.
  `api/contact.js` keeps only small JPEGs and stores them in Blob under
  `lead-photos/` (not `leads/`, which the /leads dashboard reads as leads). The
  service email shows them as thumbnails.
- **Emails:** new rows in the alert; "URGENT SERVICE CALL" subject when the customer
  picks urgent. Routing is unchanged. Option labels live in `api/_lead-emails.js`.
- **About:** "Meet Our Team" has a CEO portrait space and a full-team photo space.
- **Contact:** "Installs by Staley Construction" and license #858597 replace "TBD".
- **Tested:** handler with SendGrid stubbed (service, quote, hostile values, old
  cached form, URL in message); photo shrink and submit in headless Chrome with the
  request intercepted. Live test on www.mbdoor.com (24 Nov, name "Claude Test",
  to Bryce only): 2 photos stored in Blob and shown in the email, urgent banner on.
- **Not verified:** license 858597 against the state license board (the lookup page
  did not load by script). The number is Erika's.
- Reply sent to Erika from bryce@gullstack.com on 24 Nov 2026: all three are live,
  email the photos after 12 Dec.
- **Next:** wait for Erika's feedback on the form. After
  12 Dec 2026, add the CEO and team photos Erika sends.

## 2026-10-21 — Service calls and bids split on the contact form (Tito's ask)

- **Why:** Tito (8 Oct, "Lost Lead"): a service lead from the site landed in bids@ on
  3 Oct, reached him 6 Oct, and the customer had already hired someone else.
- **Form:** a required "What do you need?" choice, A service call / A bid, at the top
  of `/contact`. Field `request-type` = `service` | `bid`.
- **Routing (`api/contact.js`):** service → service@mbdoor.com, cc tito@staleydoor.com;
  bid → bids@mbdoor.com, cc tomrehak@ (unchanged). bcc bryce@ on both. Subject
  starts `SERVICE CALL:` or `New bid request:`. An old cached form with no choice
  counts as service when the project type is Service & maintenance or Emergency repair.
- **Customer thank-you:** a service request gets the service line (831) 717-8624 and
  Reply-To service@; a bid keeps the plans/specs box and Reply-To bids@.
- Verified locally with SendGrid stubbed: all three cases route as above.
- **Next:** staleydoor.com has no form, only mailto bids@; it needs a visible
  service-call line (service@mbdoor.com, (831) 717-8624). Reply to Tito once live.

## 2026-10-03 — Real leads resent to bids@

- Tommy (email, 2 Oct): MBD never saw the 14-door-operator lead (30 Sept). It
  went to Tommy's inbox only, before the bids@ switch.
- Resent all real leads from the Blob log to bids@ (cc Tommy, bcc Bryce)
  through SendGrid with the new template, subject "Resent lead (<date>): ...".
  All four accepted (202) and arrived in Bryce's bcc. One per lead: Carmel
  Foundation (14 ADA openers), J Mac general contractor (two forms combined),
  water district glass doors (27 Jul), residential door and frame (8 Aug).
- Open question: whether MBD's mail system files leads@gullstack.com mail as
  junk. Tommy missing the 30 Sept lead suggests it might.

## 2026-09-30 — Leads to bids@, branded lead emails, /plan page for Tommy

- **Lead routing (Tommy's text, 30 Sept: "Bids@mbdoor.com"):** `api/contact.js`
  now sends the alert to bids@mbdoor.com, cc tomrehak@, bcc bryce@gullstack.com.
  Hardcoded; the `SITE_EMAIL` env var (Tommy only) is no longer read.
  The customer thank-you has Reply-To bids@ and tells them to send plans there.
- **Both lead emails rebuilt** in `api/_lead-emails.js` (teal/sage brand, logo
  `src/assets/logos/logo-email-white.png`, reply/call buttons, readable project
  labels, all form values HTML-escaped). Underscore prefix keeps it off the routes.
- **`/plan` page** (`src/plan/index.html`, passthrough, noindex, robots-disallowed,
  in `.eleventyignore`): Walkthru plan format. SEO numbers since 2 Aug, lead
  counts, work timeline, 15 HQ rows (leads/projects/team/money/getting found),
  "Ask Kyle" (D One HQ), price, what we need. axe 0 at 1280/390, light + dark.
- **Search, 30 Sept vs 2 Aug (Semrush):** keywords 23 → 29, backlinks 231 → 389,
  referring domains 133 → 288, AS 7 flat, ~17 visits/mo flat. Still no service
  keywords ranked. No site analytics exist (Vercel Web Analytics off, no GSC/GA4).
- **Lead log:** 44 forms Jul–Sep (6/14/24); 4 real buyer requests.
- **/plan leads with the upside:** a card-vs-bank-transfer fee calculator
  (Stripe ACH 0.8% capped $5 vs a typical 3% card), the software it replaces
  (Buildertrend/Jobber list prices, July 2026), dead stock back to cash.
  The lead email screenshot uses a made-up lead; no real lead's details are
  on the page (the QA gate caught the first version before push).
- Email with the /plan link sent to Tommy from bryce@gullstack.com on 1 Oct 2026 (text in `plan-email-tommy.md`, untracked).
- **Next:** wait for Tommy's reply; turn on Vercel Web Analytics; build the
  commercial door repair page; access-control page with real counties.

## 2026-09-23 — Solicitations no longer email anyone

- `api/contact.js`: a submission the shared filter classifies `solicitation`
  now sends **no email at all** — not to the client, not to Bryce. It is still
  logged (Blob / deck / delivery record), so the record is never lost. `test`
  verdicts still mail Bryce so the pipe is provably alive.
- Why: six "[NOT A LEAD — selling to …]" mails hit Bryce's inbox in five days
  (same "I would like more information. Please contact me by email" template,
  mismatched name/email). Bryce: "don't let me even see it."
- Same change landed in monterey-bay-door, edge-energy-site, d-one-builders,
  osborne-electric-site. The classifier itself is unchanged
  (walkthru-labs → shared/lead-spam-filter.js).

## 2026-08-02 — Client portal tenant added; first search baseline measured

> ⚠️ **This repo is PUBLIC.** Session notes here are kept technical on purpose.
> Commercial detail, pricing and account strategy live in Notion (MBD Door) and
> in the untracked working docs in this folder, not in this file.
> **Pre-existing problem: the June/July entries below still contain billing
> figures and call notes that should never have been committed here.** Worth a
> history rewrite or a move to a private repo.

- **Client portal tenant added** as `mbd` in `internal/client-portal` (one repo,
  every client a registry entry — not a new repo per client). Four pages:
  Overview, Enquiries, Getting found, What we've done. Reachable by path today;
  `flight.mbdoor.com` is one A record away whenever we want the cutover.
  Access details are in the portal repo's CLAUDE.md, not here.
- Deliberately **not** an ops tenant: jobs, bids and material live in JobView and
  we have no read into it, so there is nothing real to show and nothing was
  invented. Deliberately no engagement block either.
- **First Semrush baseline for mbdoor.com (2026-08-02):** 23 organic keywords,
  17 visits/mo, $98/mo traffic value, Authority Score 7, 231 backlinks, 133
  referring domains. Zero keywords in the top 3, three in positions 4–10.
- **The keyword mix is the finding, not the totals.** Five of the 23 are other
  door companies' brand names, four are homeowner garage-door searches, and one
  is **"card access systems pasadena"** — `/services/access-control/` ranks in a
  city 300 miles away because the page names no geography. Adding the counties it
  actually serves is an edit, not a build, and it is the cheapest fix on the site.
- Three pages compete against each other on "doors monterey" (`/`, `/about/`,
  `/service-areas/`), which is part of why none of them wins it.
- **Local commercial-door search demand is effectively nil** — Monterey, Salinas,
  Santa Cruz and Gilroy all return no measurable volume; San Jose is 20/mo. Any
  future plan for this site should not be built on those terms.
- **Reachable demand is in service and repair**, all at difficulty low enough for
  Authority Score 7: commercial door repair 6,600/mo (KD 11), commercial door
  service 880 (KD 4), access control installation 1,900 (KD 12, $13.29 CPC),
  commercial locksmith 5,400 (KD 13), fire door inspection 720 (KD 21), door
  closer repair 590 (KD 22), panic bar repair 90 (KD 6), "commercial door repair
  salinas" 50 (KD 0). None of these have a page today.
- Competitive set is small and weak: mydoor.us 113 visits/mo, montereycoastdoor
  89, coastdoor.net 81, rsdoorsmontereybay 38, mbdoor 17, coastaldoorsupply 13.
  MBD's 133 referring domains beat four of the five.
- Full research: `12-commercial-growth-plan.md` (untracked, stays out of git).

**Next (site work):** build the commercial repair + service page · rewrite
`/services/access-control/` with real service areas · resolve the three-page
cannibalisation on "doors monterey" · reviews still open since April.

## 2026-07-13 (PM) — Call happened; scope narrowed to inventory + Stripe

- **Tommy call done (~1pm).** Two big corrections that reshape everything:
  1. **No QuickBooks** — they migrated off it to a custom construction
     platform called **JobView** (supply + install, runs both MBD and
     Staley). We integrate, don't replace. Stripped all QuickBooks claims
     from the teaser.
  2. **Inventory is the urgent, critical need**, not the full platform.
     He has lots of dead stock sitting idle; wants QR codes / handheld
     Apple scanner → scan on the way out to a job → auto-decrement +
     auto-populated log → **writes back into JobView.**
- **Teaser rebuilt (v8) to match the call:** section 03 is now
  "Inventory & QR scanning" — 4-step scan workflow (Tag → Scan → Counts
  update + log → Back to your software/JobView), QR icons on every table
  row, a "$38,400 sitting idle" dead-stock callout. Added a "The plan
  from our call" band up top: **Start now** = QR inventory + Stripe;
  **Later, in person** = leads/projects/office. QuickBooks removed from
  the Money section (now "flows back into the software you already run").
- **Payments:** Tommy is spinning up his own Stripe account today (Bryce
  said do it regardless — it's the foundation). Pain = current processor
  added hidden fees after ~2 months. Rates stayed verbal; still need his
  statement to quote savings.
- **Full platform ON HOLD** until Bryce visits and walks the floor.
- **Tie-in:** Bryce + Kyle need MBD to build doors for their golf-sim
  builds (Gilroy/Hollister) — that's the reason/《occasion》for the onsite
  co-build.
- Pricing pitched: ~1% of volume (usually passed to customer) + the ⅓-of-
  incumbent software-replacement line. Detail in
  ~/Documents/_docs/drafts/mbdoor-cinch-plan.md (CALL OUTCOME section at top).
- **Texted Tommy the updated link** (Bryce promised on the call to send it
  back within ~10 min).
- **Open / next:** Tommy sending website inputs "from Jason at the counter"
  this afternoon (mbdoor.com task); scope the custom QR→JobView build
  (needs JobView's import format — API? CSV? spreadsheet?); schedule the
  onsite visit bundled with the golf-sim door business.

## 2026-07-13 (AM) — Ops-platform opportunity opened (Tommy's credit-card text)

- Tommy texted 10:02am asking about credit card processing + a platform
  recommendation; call set for 12:00 PT today. This is the wedge into the
  custom ops software flagged in the 7/1 entry (BuilderTrend-replacement
  play, same as D1 Builders).
- Teaser text sent to Tommy (10:14am, delivered): one app for leads/
  pipeline, inventory (doors/hardware/equipment), built-in card processing,
  crew photo uploads feeding marketing, payroll later, $0 build.
- **Teaser page LIVE: mbd-command.vercel.app** ("MBD Command") — MBD-branded
  single-page preview with UI mockups of all four surfaces: leads kanban,
  projects w/ crew photos, inventory table, payments/invoice. Source:
  ~/Documents/clients/mbd-command (static HTML, CLI-deployed, gull-stack scope,
  noindex). For Bryce to text Tommy before the 12:00 call.
- **Jobber absorbed as the competitive benchmark** (Bryce: "we'll compete
  with Jobber more and more"). Teaser v2 adds their best moves without
  naming them: online quote approval + auto follow-ups, on-my-way texts +
  install checklists, live job profit %, invoice auto-reminders + QuickBooks
  sync, and a new "After the job" section (auto Google review asks, AI
  receptionist, customer hub) + 5-step flow ending in "Get reviewed."
  Full Jobber teardown + where-we-beat-them talk track in the plan doc.
  Our edges: real inventory (Jobber has none), door-shop-specific, site+
  GBP already ours, no $39–$349/mo tiers.
- **Teaser v3: Flight Deck section added** (new 05, "The whole business on one
  screen") per Bryce — stat tiles (billed & unpaid $61.9K, coming in this
  week, bills due 30d, pre-sale pipeline), dither-pattern SVG charts
  (money coming in by week, bills to be due), project-stage strip
  (pre-sale/active/on hold/punch list), and an ongoing-projects table w/
  billed vs unpaid per job. Dither look = CSS radial-gradient dots + SVG
  dot patterns. After-the-job → 06, flow → 07.
- **Teaser v7 (FINAL pre-call, meeting moved to 1:00 PT)** — clarity pass:
  hero "answer box" restating Tommy's question and answering it in the
  first screen (all methods, any crew phone, Stripe, live in days, link
  → #money); header nav (Leads/Projects/Inventory/Money/Flight Deck) w/ anchor ids
  for jumping during the screen-share; footer "short version" recap ($0
  build, Stripe, payments this week, payroll later). Anchors verified
  matching live via curl.
- **Teaser v6: field payments made explicit** — Money section now has a
  3-up strip answering Tommy's core question on the page: (1) "Every crew
  phone is a terminal" (Stripe Tap to Pay, no hardware, payment tagged to
  job + collector), (2) "Big invoices, smaller fees" (ACH vs card, both
  offered per invoice), (3) "Live in days, not months" (processing can
  start before the app). Lede now names Stripe explicitly.
- **Teaser v5: payment methods made explicit** — Money lede reframed as
  "state-of-the-art processing"; pill chips (Apple Pay, Google Pay, Visa/
  MC/Amex/Discover, debit, ACH bank transfer, Tap to Pay) in the payments
  section AND under the invoice Pay button; plan doc Phase 2 notes ACH
  ~0.8% capped for big commercial invoices.
- **Teaser v4: customer invoice mockup added** to Money (04) — paper-style
  branded invoice (#2041-2, Award Homes progress billing): MBD letterhead,
  line items w/ sub-descriptions, subtotal/tax/deposit-on-file/amount due,
  sage "Pay this invoice" button, auto-receipt footer, "viewed by customer
  2h ago" in the mock chrome. Deploy verified byte-identical via curl
  (browser pane died mid-session — zero-width viewport; layout was
  verified at 1280px before it broke).
- Full architecture + strategy doc (private, NOT in this repo):
  `~/Documents/_docs/drafts/mbdoor-cinch-plan.md`. Five phases: leads/pipeline →
  Stripe Connect payments → inventory → jobs (absorbs the /portal photo
  flow) → Gusto Embedded payroll. Multi-tenant from day one so D1 /
  Northway / MHGDC can be later tenants.
- Existing assets that fold in: /leads Blob log (seed data), /portal photo
  intake (job photos), leads@gullstack.com relay, SendGrid.
- **Next:** run the 12:00 call off the plan doc's demo script; capture
  Tommy's current processor + card volume, SKU count, crew headcount; then
  scaffold the app repo if he's in.

## 2026-07-01 — Field photos live + lead logging fixed + SEO meta (commit dac47a3, PUSHED)

- Context: Tommy call today — wants site "more SEO friendly," lead-driving +
  tracking, and 8 crew photos he texted 6/5 worked in. (Billing side — one-
  time $4,360 vs the $875/mo sub — is Tommy's call to Bryce, not this repo.)
- **Lead logging FIXED.** `api/contact.js` was writing leads to the deleted
  Supabase project (NXDOMAIN) — every lead's record was silently lost, only
  the email survived. Replaced with **Vercel Blob** logging under `leads/
  YYYY-MM-DD/` (same store the crew portal uses; BLOB token already set).
  Wrapped so it can never break the SendGrid email path.
- **New `/leads` dashboard** (`api/leads.js` + `src/leads/index.njk`) — PIN-
  gated (PORTAL_PIN), lists every inquiry newest-first (date, name,
  contact, interest, message). Excluded from sitemap + robots. This is the
  "keep track" surface.
- **8 real crew installs added.** Exported from Bryce's Photos (they were
  saved from Tommy's 6/5 text; capture-stamp 6/5 1:43 PM confirmed the set),
  HEIC→JPG @1200px, SEO filenames under `/assets/images/projects/field-*`.
  New **"From the Field"** section on /projects + a homepage **"Recent work"**
  strip, all with alt text, captions, and ImageGallery/ImageObject schema.
  Mix: commercial door-in-steel-frame + finished flush/bypass/louvered doors
  + crew action shots. Beat the old stock gallery images.
- **SEO meta.** Added canonical URLs + full Open Graph / Twitter card tags in
  base.njk (site-wide; per-page `ogImage` override). Previously any shared
  mbdoor.com link produced a blank preview — now rich name/desc/hero image.
- Getting photos out was the hard part: macOS TCC blocks direct Photos/
  Messages file reads, "Recently Saved" isn't AppleScript-scriptable, and
  `media items` orders by capture date not date-added. Solution that worked:
  Bryce selected the 8 in Photos, then `export (get selection)` via osascript.
- **GMB ACCESS UNBLOCKED (finally).** Bryce confirmed manager access on
  **bryce@gullstack.com** — verified live: Google-search "Monterey Bay Door"
  in that account shows the merchant panel ("You manage this Business
  Profile"). NOTE: the account is signed into the Mac's **"Browser 2"** Chrome
  (Browser 1 = capitalwealth/personal accounts, none are managers). GBP is
  managed via Search now (no standalone business.google.com dashboard).
- Drafted a GBP "What's new" post (recent-work copy + "Learn more" →
  mbdoor.com/projects). LIMITATION: GBP photo upload only opens the native OS
  file picker, which browser automation can't drive — so photos (profile
  gallery + post images) must be added by Bryce by hand. Left the post
  composed for Bryce to attach a photo + hit Post.
- **Weekly automation LIVE:** scheduled task `mbd-weekly-gmb-post` (Fri
  8:05am local) drafts a fresh GBP post + picks a rotating photo, writes it to
  `gmb-drafts/gmb-YYYY-MM-DD.md`, and texts Bryce a heads-up. It does NOT
  auto-publish (native-picker limit) — Bryce one-clicks to post. True
  hands-off posting would need the GBP API (future project).
- **Billing corrected:** Tommy is NOT doing a subscription. He's paying the
  one-time build (~$4,300) today; the $875/mo auto-pay is off. SEO continues
  with no monthly charge; Tommy will pay more ad-hoc as it proves value. Don't
  frame anything to him as a monthly retainer. Draft email to Tommy reframed
  accordingly at ~/Documents/clients/monterey-bay-door/monthly-seo-email-tommy.md.
- **SEO/value tracking set up:** MBD Notion page now has an "SEO & Value
  Tracker" section + a weekly task `mbd-weekly-seo-value` (Fri 8:24am) that
  counts new /leads, logs work shipped, and appends a dated entry (flows to
  hq.brycedmorgan.com via the daily Notion sync). Since Tommy is prove-value-
  then-pay-more, this keeps the ROI visible every week.
- **New opportunity:** Bryce planning an onsite visit (bundled with D1
  Builders + Signatone) to scope CUSTOM SOFTWARE to run the inside of Tommy's
  business — same as the Buildertrend replacement for Kyle/D1. Bigger build
  than website + SEO if it lands.
- **Next:** Bryce to publish the composed post + bulk-add the 8 field photos
  to the profile gallery (files staged in src/assets/images/projects/field-*);
  job names/captions from Tommy if he wants the 8 titled by project; reviews
  from Erika; consider a Friday digest email of new /leads.

## 2026-06-24 — Invoices sent + photos/portal recap

- **Billed Tommy (sent + done):** build invoice **$4,360** one-time (both
  sites, due on receipt, no late fees) + **$875/mo auto-pay subscription**
  anchored to the 1st, first charge **July 1, 2026** (Tommy authorizes card
  once; month-to-month). Heads-up email to Tommy sent; Erika kept off the
  money thread per Bryce. Final email archived at
  ~/Documents/_docs/drafts/mbd-invoice-email-tommy.md.
- Stripe note: Bryce Morgan account hit an IRS tax-ID verification block
  (legal-name "Sprewce"/EIN vs public "Bryce Morgan"/"Cereal Growth LLC"
  mismatch); billed via the working path instead. Memo line names GullStack
  since the statement descriptor won't.
- 14 surviving project photos from the 6/5 batch are live under
  /assets/images/projects/ (renamed/optimized). La Bahia Hotel = the anchor
  project; ready for gallery write-ups once Tommy sends job names.
- Crew portal confirmed live: mbdoor.com/portal, PIN in Vercel → Vercel Blob +
  email notify. This is the primary photo-intake path going forward.
- Notion (MBD Door + Staley client pages) updated with all of the above.
- **Next:** GMB manager access for bryce@gullstack.com (asked since April —
  gates the weekly-posts engine); job names for gallery pages; reviews from
  Erika; arm the Friday GMB/social automation once the first real portal
  submission lands.

## 2026-06-17 — Ruby's service line + partner logos (commit 7e42edb, NOT yet pushed)

- Header now shows a labeled phone stack: **Service (831) 717-8624** (Ruby,
  per Erika's email) above **Office (831) 757-1878**, both tap-to-call.
  base.njk `.nav-phones` + main.css.
- Both numbers also added to the mobile menu (`.nav-mobile-phone`) — header
  phones are desktop-only (`display:none` ≤768px), so the service line would
  otherwise be unreachable on phones.
- Authorized Partners marquee: replaced the six text-only placeholders
  (Allegion, Schlage, Kwikset, Baldwin, Emtek, Taymor) with real wordmark
  logos on homepage + /partners. Sourced into
  src/assets/partner-logos/partner-logos-web-ready/: allegion/baldwin from
  worldvectorlogo; schlage wordmark from schlage.com (stripped the metallic
  plate paths so only the white wordmark survives the CSS white-silhouette
  filter); kwikset wordmark from their Scene7 CDN (logo @ 600x61);
  emtek inline SVG from emtek.com; taymor PNG from taymor.com. NOTE: the CSS
  `.partner-logo { filter: brightness(0) invert(1) }` forces every logo to
  white — square "badge" logos turn into solid white blocks, so wordmarks
  with transparent bg are required.
- Verified all 6 render clean (desktop strip + mobile menu) in preview.
- **BLOCKER:** push to `main` was denied by the auto-mode classifier (direct
  push to default branch). Commit 7e42edb is local only; needs Bryce's OK to
  push → Vercel auto-deploys to www.mbdoor.com. Notion update pending deploy.

## 2026-06-11 — Tommy's 6/5 meeting updates (commit cb4b9f9, deployed)

- Custom wood doors now lead the services everywhere; access control moved
  to 3rd; roll-up doors removed site-wide (homepage, About, Partners).
- New homepage Big Job / Small Job packages section + Submit Your Plans CTA
  ("machine your Home Depot door" angle for local contractors).
- Sectors band: custom/tract/modular/multifamily homes → complex commercial.
- Partners: added Kelleher, ABS, DCI Hollow Metal cards.
- New /careers/ page (email application to tomrehak@) + footer link.
- Service areas: Central Valley card (Fresno, Visalia); city strips on
  homepage + all three service pages; schema areaServed updated.
- Same-day: staleydoor.com got careers/sectors/service-area sections.
- Verified live on www.mbdoor.com (careers 200, roll-up count 0).

**Crew portal (2026-06-11, LIVE):** mbdoor.com/portal — PIN in Vercel
(PORTAL_PIN env). Phone form: job name/city/type/notes + photos
(client-side resized to 1600px). api/project-update.js stores photos in
Vercel Blob store `mbd-project-photos` (public,
`projects/<job-slug>/...` + meta-<ts>.json per submission) and emails
bryce@gullstack.com via SendGrid. Verified end-to-end. Friday pipeline
reads the Blob store (list by prefix `projects/`). NOTE: SUPABASE_* env
vars on this project point at a DELETED project (NXDOMAIN) — contact.js
lead logging is silently dead; lead emails unaffected.

**Project intake workflow (2026-06-11):** Job Log Google Sheet
(docs.google.com/spreadsheets/d/1Elimi3PELt88sazRnuiB2RwFp0NMk7G3_H-r-30Bx2k)
— Erika logs one row per job; photos arrive via Tommy's Dropbox, folder per
job. Friday pipeline: new rows + photos → optimized images in
src/assets/images/projects/ → project pages → GMB/social drafts. 14 photos
from the 6/5 emails already live under /assets/images/projects/.

**Open items / next session:**
- Project gallery write-ups: photos are inline in Tommy's three 6/5 emails
  ("Actions shots…", "More pics", untitled) — need job names per photo and
  the Dropbox share Tommy promised on the 6/5 call.
- Reviews section: waiting on reviews/testimonial emails from Erika.
- Hero video background: wants shop/install footage (stock as interim).
- Google Business Profile: bryce@gullstack.com manager access still pending
  (asked 4/28). Needed for the weekly-post plan.
- staleyconstruction.com does not resolve — site domain is staleydoor.com;
  confirm with Tommy whether to register the other.
- Location × service SEO pages queued for months 2–3 of the SEO plan.

<!-- gs-notes-convention -->
## Notes convention (read this first)

This repo is the system of record for everything we know about monterey-bay-door.
Anyone working here — Bryce, Josh, or a Claude session — saves to these files:

- `CLAUDE.md` (this file) — **Session Log**. Append a dated entry at the TOP
  of the Session Log section when a session or discrete task ends: what
  shipped, current state, what's next. 3–8 tight bullets.
- `docs/roadmap.md` — what we're trying to do here, and what comes next.
- `docs/notes.md` — durable facts: decisions, gotchas, links, who asked for what.

Rules:

1. Read the newest Session Log entry before starting work.
2. Write notes as you go, not from memory at the end.
3. **Commit before the session ends.** An uncommitted note may as well not exist.
4. No secrets in any of these files — no passwords, keys, or tokens.
5. Write for someone who wasn't in the room.

