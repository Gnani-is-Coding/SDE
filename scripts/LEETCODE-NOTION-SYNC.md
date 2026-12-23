# LeetCode to Notion sync: setup checklist

1. Install the LeetHub browser extension (Chrome or Firefox) and link it to the `Gnani-is-Coding/SDE` repo. Solutions push to the repo's `main` branch.
2. Go to notion.so/profile/integrations and create an internal integration. Copy its token.
3. Open the "DSA — 75 Questions Tracker" page in Notion, click ••• → Connections, and add the integration.
4. Find the tracker's data source ID (the tracker is `collection://4385d33b-7432-8101-992f-000b3678f131`, so use `4385d33b-7432-8101-992f-000b3678f131`).
5. In GitHub, open the repo → Settings → Secrets and variables → Actions.
6. Under Secrets, add `NOTION_TOKEN` with the token from step 2.
7. Under Variables, add `NOTION_DSA_DATA_SOURCE_ID` with the ID from step 4.
8. Solve one problem on LeetCode and wait for LeetHub to push it.
9. Open the repo's Actions tab and check the "LeetCode to Notion sync" run. Its log says "Marked <slug> Done in Notion." or warns if no tracker row has that LeetCode link.
