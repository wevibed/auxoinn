# Auxo Inn website

Folder layout (keep it exactly like this):

    index.html
    images/               product photos
    functions/api/
        paynow.js         starts a Paynow payment  (POST /api/paynow)
        paynow-result.js  receives Paynow's payment status

## Deploy on Cloudflare Pages
1. Create a GitHub repo and push this folder, or run: `npx wrangler pages deploy . --project-name auxo-inn`
2. If using GitHub: Pages > Create project > connect the repo. Framework preset: None. Build command: (empty). Output directory: `/`.
3. Pages > Settings > Environment variables, add:
   - `PAYNOW_ID`  = Auxo Inn's Paynow Integration ID
   - `PAYNOW_KEY` = Auxo Inn's Paynow Integration Key
4. Redeploy. Test a small payment (in Paynow test mode the email must be the merchant's own email).

## Things to edit in index.html
- `WHATSAPP` (set to 263775761244)
- `MENU` list: names, descriptions, prices (currently placeholders)

## Speed notes
- Hero layers are in `layers/` and menu photos in `images/` (WebP, cached for a week via `_headers`).
- If you replace a photo, keep the same file name, or rename it and update `MENU`/`LAYERS` in index.html.
