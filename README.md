# Journées de Formation Médicale Continue – site + badges

Structure: index.html (site), netlify/functions/auth.mjs (login identifier), netlify.toml.

## Deploy on Netlify
1. Put this folder in a GitHub repo, then Netlify > Add new site > Import from Git (no build command, publish directory ".").
   (or: `npm i -g netlify-cli && netlify deploy --prod` from this folder)
2. Site configuration > Environment variables, add:
   - ADMIN_USER      (login identifier)
   - ADMIN_PASSWORD  (a strong password)
   - TOKEN_SECRET    (long random string, e.g. output of `openssl rand -hex 32`)
3. Redeploy. Open `https://YOUR-SITE.netlify.app/#organizers`, log in, generate the badges AFTER the final site URL is set (the QR codes use the current address).

## Badge format
Insert 90 x 120 mm portrait (B3 vertical holder 126 x 95 mm). To change, edit the .bd/.cell sizes and the PDF format [90,120] in index.html.
