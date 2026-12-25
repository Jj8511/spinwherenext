# Spin Where Next

This branch contains a separate Netlify build. Leave the personal repository's main branch alone. It sends visitors to the current GitHub Pages site. Do not merge this branch into that redirect.

## Publish and verify

1. Connect this branch to Netlify as a new project. Use the settings in netlify.toml. Production builds use the Netlify site URL for metadata, the sitemap and previews. The deployment does not change the existing GitHub Pages address.
2. Try a test spin using the query below. Check the request paths in Netlify Observability and the links in the copied caption. Make sure both visits and spins appear before switching profile links.
3. After checking the production address, use it in the social profiles. Preserve the query string and fragment when redirecting any old address. A custom domain needs a matching update to the hostname checks and build script first.

## Campaigns

Append the query to the new homepage address. Change the source to tiktok, instagram or youtube. Keep a different content label for each creative.

- Best friends use `?utm_source=tiktok&utm_medium=social&utm_campaign=launch2027&utm_content=besties&mode=two`
- Couples use `?utm_source=instagram&utm_medium=social&utm_campaign=launch2027&utm_content=couple&mode=two`
- Destination shortlists use `?utm_source=youtube&utm_medium=social&utm_campaign=launch2027&utm_content=shortlist&mode=places`

## Reading the results

Filter requests by path starting with `/sw-events/` in Netlify Observability. The four following segments are source, action, wheel mode and creative. For example, `/sw-events/tiktok/spin_complete/two/besties` is a completed two-sign spin. Only known labels are included. The counting requests omit credentials and the referring URL. The host may keep standard request logs. No extra analytics account, analytics cookies or user identifiers are added.

- Compare page_load, spin_start and spin_complete. A visitor can spin more than once. Page loads count requests, not unique visitors.
- share_click records an attempt. share_handoff records a resolved share request. invite_copy and caption_copy record successful copies. postcard_click counts a button press. None verifies delivery or a saved file.
- Compare flight_click, stay_click and activities_click. Only a partner report can confirm a booking and commission.
- Check counts daily because log retention depends on the plan. Filtering, bots and blocked requests can affect totals. Each counted action uses a hosting request. The site still works if counting fails.

## Affiliate activation

No commission links are active. Keep the flight and stay links ordinary unless enrolled in corresponding programs. After enrollment, add approved public HTTPS Viator links to the approvedActivities map in site/index.html using each exact displayed destination as its key. Only configured results on Netlify show the activities link and disclosure. Personal lists are excluded. Never put credentials in this repository. Test attribution in the partner dashboard. Do not assume that inbound social tags carry through to bookings.

## Checks

From the root run `node check.cjs`. The test runs the page script against simulated browser APIs. Check phone and desktop layout, native sharing, actual request counts and link attribution on the deployment before switching traffic.
