# IOD Awards 2026 release

The public destination is `https://iodsports.com/awards-2026`, with the existing Sports home banner as the entry point.

The final ballot has **10 categories, 55 entries and 46 athletes**. Esha Singh appears in Shooting and Overall. The six existing junior nominees are retained. The Honourable Mentions tab in the shared nominee workbook is for review-show preparation and portrait sourcing.

## Guest ballot confirmation

Fans submit one or more choices and an email address. Each category accepts one pick, and fans can skip any category. The worker saves the submitted choices in `pending_ballots` and sends a 24-hour link to the IOD Awards page. Opening the link shows **Confirm my vote**. Only pressing that button records the ballot in `verified_votes`. The database counts one ballot per normalized email address, including when two confirmation requests arrive together.

Use `verified_votes` to determine the official winners. The query excludes the internal production test ballot recorded at `2026-12-28T13:23:27.935Z`. The test row remains available for audit. `votes` contains any older submissions made before email confirmation and is retained for reference. Those voters can submit and confirm a ballot under the published rules.

```sql
SELECT pick.key AS category, pick.value AS nominee, COUNT(*) AS ballots
FROM verified_votes AS vote, json_each(vote.choices_json) AS pick
WHERE vote.voter_hash <> 'dce66354f1cace09b0488b441d0391d77f9cf413edacde9096358fbab5cedeab'
GROUP BY pick.key, pick.value
ORDER BY category, ballots DESC, nominee;
```

## Launch order

1. **Prepare a focused frontend release.** Use the current production base in `indianolympicdream`. Include the Awards component, route, Sports home banner and referenced pictograms. The current workspace includes a storefront branch and unrelated version, service worker and CMS-service changes. Review the exact release diff against the production base so those changes enter only if separately intended. Payload Media holds the 46 Awards portraits. The banner and ballot use the campaign-specific `iod-awards-2026-*.webp` URLs. Verify that each URL serves an image before deploying. Athlete profiles keep their own existing photo references.
2. **Prepare the ballot service.** Apply `iod-awards-site/drizzle/0001_ballot_confirmation.sql` to the existing D1 binding. In the existing Sites project, set `RESEND_API_KEY` to a dedicated Awards key with sending access for IOD’s verified Resend domain. Set `BALLOT_FROM_EMAIL` to the chosen IOD sender. Confirm the sender and available quota in Resend before opening voting. Preserve the public audience and existing D1 binding.
3. **Release the ballot worker and frontend together.** Publish the existing `iod-awards-site` worker before enabling the Awards banner. Its root redirects to the IOD Awards page. `POST /api/vote/request` requests mail, `POST /api/vote/confirm` counts the ballot, and the old direct-recording endpoint is retired. Use `GET /api/ballot` to verify the roster and check preflight for both endpoints from both production hostnames.
4. **Deploy the exact tested Angular build to the Pi frontend.** Follow `deploy/PRODUCTION_PI_RUNBOOK.md`. The deploy script pulls from a Git source checkout and cleans that checkout, so use the dedicated release checkout and verify its commit before deploying. Use the updated script that supplies `index.csr.html` for Pi nginx from the current browser-only Angular build’s `index.html`. The production workflow in `.github/workflows/deploy.yml` is commented out. Keep the previous frontend artifact available for rollback.
5. **Check the public experience before promoting the link.** In a clean browser, follow the Sports home banner and load `/awards-2026` directly. Check the categories, portraits, and mobile navigation. With an authorized team inbox and a test database or a documented smoke-ballot cleanup plan, check that a real email arrives, opening the link leaves the tally at zero, and clicking **Confirm my vote** adds exactly one row. Repeat the click and check the count again. After the voting window, remove expired pending ballot rows and old email rate-limit rows according to the awards data retention plan.

The launch check verified the 55-entry production roster, the live home banner and the Awards route. The internal test confirmed that opening the emailed link leaves the tally unchanged and confirming twice records one verified ballot. Its vote is excluded above.

## Local preflight

From the workspace root:

```sh
node --test tools/verify-awards-2026.mjs
```

The test uses Node’s SQLite module and the actual migrations in an in-memory database, with a mock Resend transport. It checks the roster, portrait references, CORS, pending and verified ballots, resends, expiration, mail failure, and duplicate confirmation. Use Node 24 to run the test. The Angular dev proxy sends the ballot requests to a local worker on port 8790. The Angular production build emits `browser/index.html` and `browser/50x.html`. The updated Pi deploy script prepares the `browser/index.csr.html` alias before copying the browser build.
