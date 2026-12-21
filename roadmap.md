# Brand colour consistency
- [x] Align global brand tokens and newer homepage, dashboard, company, and landing-page elements to Ocean & Teal (#0c2340, #1a4a6e, #2d8a9e, #5cbdb9), preserving warning and success states.
- [x] Recolour the homepage artwork; verify homepage, previews and Sales Engine at desktop and the user's current screen size with no overflow or browser errors; build OK.
- [ ] Signed-in visual check — blocked: the backend is temporarily inaccessible, so a preview session could not be created after two attempts; updated app panels pass the build and colour scan.

# Monitoring: sender settings and presence
- [x] Sender reads and upsert returns explicitly select permitted fields; signed-in Settings and Automation custom sender save/reload and built-in mode verified; blank/default sender values restored, no emails sent.
- [x] Presence cleanup belongs to the effect and depends on stable user/workspace IDs; four regression tests pass, live two-tab presence reconnects after navigation/reload with one channel per tab and deduplicated user count; workspace changes tested with mocks, not multiple live workspaces.

# Careers
- [ ] Add optional drag-and-drop PDF/Word CV uploads, private admin downloads, and verify submission/privacy.
- [x] Add internship page, web applications and private admin review; submission saved and test row removed, anonymous read/update/delete denied, admin review verified, three tests pass, build OK. Hosted poster verified; localhost screenshot uses intercepted hosted image because Vite does not serve the asset infrastructure.
- [x] Publishing requested with user-approved existing security risks; deployment scheduled for www.engageiqlk.com, completion not yet verified.

# Monitoring: scheduled email starvation
- [x] Exclude paused users before batch selection and back off transient failures; deployed dispatcher, 12 tests pass, build OK. Exact selection SQL tested against 25 paused rows plus one active row (active selected, paused excluded), Resume and retry eligibility checked, synthetic data removed. Direct RPC invocation is denied to the diagnostic role as intended; actual delivery/cron authorization remains unverified. Existing AI allowances preserved; quota finding resolved as contrary to the saved policy.

# Saved lead lists
- [x] Save workspace lead lists and add/remove selected leads.
- [x] Select a list for email drafts with shared or per-lead published landing-page links, using external mail clients rather than built-in app emails for list outreach.
- [x] Verify signed-in list creation/add/reload/deletion, populated recipient selection, shared published-site page link and individual page selector; five tests pass, compact layout has no overflow, build OK. Workspace policies and same-workspace lead validation reviewed; cross-workspace denial not exercised. Temporary list removed; no emails sent and external delivery not verified.

# Getting Started workflow
- [x] Update the outdated workflow and first-session checklist to match current discovery, company signals, outreach, campaigns and daily updates; signed-in page, Companies link and desktop/current-screen layouts verified; build OK.

# Daily updates reflected in dashboard and tasks
- [ ] Replace the questionnaire with one natural-language submission; interpret completed work, next steps and blockers and automatically apply unambiguous lead status requests.
- [ ] Test safe matching, repeat submissions and signed-in save/status/dashboard readback.
- [x] Show each user's saved updates in their selected dashboard period.
- [x] Automatically synchronize next-step lines into private tasks without duplicate tasks on edits.
- [x] Twelve tests pass; signed-in chat saving, dashboard readback, task completion after reload, edit synchronization and cascading deletion verified; temporary verification data removed.

# SignalHire credit display
- [x] Show verified API account credits separately from workspace reveal credits; replace browser-only connection status. Three tests pass; signed-in API read and refresh show 286 provider credits and a separate zero workspace wallet. Personal-key linking and provider contact claiming were not changed.

# SignalHire waiting-state repair
- [x] Ensure completed/empty searches clear loading and recover saved results without relying on live notifications; seven tests pass and signed-in Stuart Crawford search clears loading with no matches in 8.5 seconds. Actual contact claim remains unverified because no provider match returned and the account has no reveal credits.

# SignalHire ICP search repair
- [x] Correct provider search filters and synchronous result handling; tests pass and real signed-in Phil Jones search completes without empty-parameters error (provider returned no match; no contact claim performed).

# Temporary paid-feature access
- [x] Unlock subscription-gated features for all signed-in workspace members without changing AI or SignalHire credit checks.
- [x] Test feature access and preserved usage checks; verify signed-in custom-color saving, reload, reordering, and unrelated-workspace denial; restore original page.

# Daily work updates through chat
- [x] Add private per-user daily work updates with completed work, next steps and blockers.
- [x] Add daily-update chat view with editing and saved history.
- [x] Test validation and verify signed-in saving, reload, editing, deletion and ownership isolation; delete temporary verification update.

# Sourced recommendations and decision-makers
- [x] Scrape public evidence, retain source dates and distinguish checked sources from unsupported claims.
- [x] Show decision-maker reasons, LinkedIn verification reminders, and SignalHire preview/claim controls.
- [x] Test evidence rules and verify signed-in contact handoff and fail-closed research.
- [ ] Verify populated research results and a real SignalHire claim end-to-end — blocked: research returned no checkable sources/rate limiting; current account has zero SignalHire credits.

# Company signals
- [x] Generate and save evidence-based company and division signals.
- [x] Connect manual creation, lead imports, and SignalHire claims.
- [x] Add company import and CSV export with signals.
- [x] Verify saved signals and downloads.

# Personal dashboard summary
- [x] Add personal Today, Week, Month, and Quarter summaries using saved activity.
- [x] Test calendar date boundaries; verify signed-in period switching, saved personal page count, owner-filtered lead count, and denial of unrelated workspace access.

# Company email defaults and personal signatures
- [x] Save meeting and credential defaults on Company; apply them automatically in both email composers.
- [x] Add multiple per-user signatures with default selection, editing, deletion, and composer selection.
- [x] Verify saved defaults and personal signature selection, editing, deletion, stored current-user ownership, and rejected alternative ownership through signed-in requests; remove temporary test values.

# Landing page themes
- [x] Show and verify an immediate side preview on the Landing Pages screen.
- [x] Add Ocean & Teal theme collection and visual selection.
- [x] Share themed rendering between preview and public pages.
- [x] Verify theme selection, saving, and public rendering.

# Campaign landing-page customization
- [x] Add campaign-matched starter themes and branding.
- [x] Enable paid-plan colors and drag-and-drop with enforced access; image/logo uploads now available on all plans.
- [x] Verify free-plan saving, public output, and rejected unauthorized colors and ordering.
- [x] Verify custom-color saving and drag-and-drop end-to-end during temporary all-user access; uploads were verified separately. Campaign import remains covered by text-preservation tests.

# Landing-page images for all users

# AI brand color matching
- [x] Match landing-page colors to a company URL with AI, alongside the four-palette picker.
- [x] Allow free-user uploads and saved cover images while retaining paid color/order restrictions.
- [x] Add OpenAI image creation with workspace access and AI allowance checks.
- [x] Verify free-user upload, generation, saving, and public image output.

# Send pace coach
- [x] Persist per-user sending breaks, enforce across delivery paths, and provide Resume controls.
- [x] Verify pause/resume persistence through the UI and server send gate; test per-user isolation and fail-closed checks. Queue deferral reviewed without delivering test emails.
- [x] Auto-log real sends from the database into Email Health (50/day highlighted).
- [x] Pop up a break reminder on bursts or approaching the daily ceiling.
- [x] Fix delivery bugs found during verification: composer payload not reaching templates, and From address not matching the verified sending domain.
- [x] Verify end-to-end: real sends counted, popup fires, break syncs to the page.
- [x] Turn the daily bar red at 50 sends (amber from 40, blue below); add the missing amber status color.
# Campaign leads
- [x] Campaign Leads page: leads per campaign, platform counts, assign + status (Admin/Marketing), Sales sees assigned only.
- [x] Clearly labelled in-app Create campaign form for Admin/Marketing; verified create/reload, duplicate warning, campaign lead link and compact layout. Temporary test campaign removed; paid-ad launching remains separate.
- [x] Auto-intake link (auto-creates campaigns) and CSV import.
- [ ] Direct LinkedIn/Facebook/TikTok/Google lead-form connections per subscriber (needs per-platform app approvals).
- [ ] Launch real paid campaigns from the app (needs subscriber ad accounts connected).
