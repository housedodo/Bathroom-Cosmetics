# Badrumsskåpet

A cosmetics cabinet for a few people, where each person has a private shelf. It runs entirely on Cloudflare: one Worker, one D1 database for products and photos, and Cloudflare Access for signing in. The app is in Swedish and English; each phone picks its own language in the ⋯ menu.

To try the demo with sample products, open `app/index.html` in a browser. Nothing needs to be installed for that.

## Set it up

You need Node.js 22 or newer on your computer. Open a terminal in this folder.

1. **Install and sign in.**

       npm install
       npx wrangler login

2. **The database already exists.** It was created on 26 December 2026 and its id is in `wrangler.jsonc`, so do not run `npm run setup` again. That command is only for a completely new installation.

3. **Put it online.** Answer yes when it asks to create the tables.

       npm run deploy

   You get an address ending in `workers.dev`. It says the cabinet is locked, which is right: nothing is served until step 5 is done.

4. **Turn on email codes.** In the Cloudflare dashboard, go to Zero Trust, Integrations, Identity providers. If One-time PIN is not listed, add it.

5. **Create the guest list, then lock the app.**
   - Go to Zero Trust, Access controls, Policies, Add a policy. Choose Allow, a session duration of one month, and Include, Emails with each person's exact address.
   - **Never allow an email domain such as gmail.com.** That would let in everyone with a Gmail address.
   - Go to Workers & Pages, `badrumsskapet`, the Access tab, and select Protect this Worker behind Access. Choose All traffic and only that policy.

6. **Avoid signing in every day.** Under Zero Trust, Access controls, Access settings, set the global session duration to one month. The default is 24 hours.

7. **Test the lock.** Open the address in a private window. You should see Cloudflare's sign-in page, and an email that is not on the list should never receive a code.

8. **Add it to each phone.** Open the address, sign in with the emailed code, enter a name, then follow Lägg på hemskärmen (Add to Home Screen) in the ⋯ menu.

To use your own domain, add it under the Worker's Domains settings. Worker-level Access covers it too.

## Later

- **Change the app:** edit the files and run `npm run deploy` again. The data stays.
- **Add a person:** add their email to the Access policy. They get their own empty shelf at their first visit.
- **Remove a person:** take their email off the policy. To delete their shelf with all its products and photos too, run this with their email in lowercase:

      npx wrangler d1 execute badrumsskapet --remote --command "DELETE FROM members WHERE email = 'name@example.com'"

- **Back up:** `npm run backup` saves everything, photos included, to `backup.sql`. D1 can also be rolled back up to 7 days on the free plan.
- **Test locally:** `npm run dev`, after step 2. It uses a separate database on your computer.

## Good to know

- Product details come from Open Beauty Facts, a free database kept up by volunteers. Only the barcode or search words are sent there, from the Worker. When a product is missing, type it in once: the app then recognises its barcode the next time.
- The barcode reader is zxing-wasm 3.1.9 (`app/zxing.js` and `app/zxing.bin`, MIT license).
- Each person sees only their own shelf; the server checks this on every request. Whoever manages the Cloudflare account can still open the database and see everything.
- A person who uses the app on several devices sees changes on the others within about 5 seconds while the app is open.
- If the same product is edited on two devices at the same moment, the last save wins.
