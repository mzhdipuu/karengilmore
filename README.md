# Karen Gilmore Online Counselling & Therapy — Website Redesign

A static, multi-page website built with HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no paid libraries, and no external requests except the optional Google Maps embed on the Contact page.

## Pages

| File | Page | Replaces (original site) |
|---|---|---|
| `index.html` | Home | Home |
| `about.html` | About Karen | Home bio section |
| `services.html` | How I Can Help (all areas of expertise) | How Can I Help + Need Professional Help? |
| `online-counselling.html` | Online Counselling | Why Online Counselling? + What To Expect |
| `fees.html` | Fees & FAQs (includes Myths & Facts) | Home fees block + Myths and Facts |
| `contact.html` | Contact | Contact Me |

Also included: `sitemap.xml` and `robots.txt`.

## Folders

```
css/style.css      Design system and all styles
js/script.js       Mobile menu, header state, scroll reveal, back-to-top, contact form
fonts/             Self-hosted Fredoka (headings), Nunito (body), Lora italic (quotes); SIL Open Font License
images/            Logo, favicon, Karen's photos, Matauri Bay photos, Unsplash images
```

## Running it locally

Open `index.html` in any browser, or serve the folder for the most accurate preview:

```bash
cd karen-gilmore-website
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying

Upload the whole folder to any static host (Netlify, Cloudflare Pages, GitHub Pages or standard web hosting). The canonical URLs, Open Graph tags and `sitemap.xml` assume the site is served from `https://www.karengilmore.co.nz/` with `.html` file names. If the host uses different URLs, update them.

## Needs configuring before launch

1. **Contact form delivery.** No backend is configured. The form validates the enquiry and then opens the visitor's own email app with the message filled in and addressed to Karen. To receive submissions directly, sign up for a form service such as Formspree, Netlify Forms or Basin, and put its endpoint URL in the form's `data-endpoint` attribute in `contact.html`:
   ```html
   <form id="contact-form" ... data-endpoint="https://formspree.io/f/XXXXXXX">
   ```
   The script then posts the form with `fetch` and shows a success or error message. Remember to update the note under the Send button. For Netlify Forms, add `name="contact" data-netlify="true"` to the form.
2. **Google Maps embed.** Uses Google's keyless embed URL. It loads on any normal web host. Karen works online only, so the map shows the region (Northland) and links to her Google Business Profile.
3. **Online booking.** There is no booking system. All "Book" buttons go to the Contact page. If Karen starts using a scheduler such as Calendly or Acuity, point those buttons to it.

## Image credits

- Logo, Karen's portraits, and the Matauri Bay sunrise and sunset photos come from the existing karengilmore.co.nz website.
- `online-session-laptop.jpg`: Unsplash photo `_SzvRwdFo6o`
- `native-ferns.jpg`: Unsplash photo `2x6PJfNWW7Y`
- `tea-and-journal.jpg`: Unsplash photo `JvMt4fFgta4`

  Unsplash photos are free to use under the Unsplash License.

## Editing tips

- Colours, fonts and spacing are CSS variables at the top of `css/style.css`.
- The header and footer are repeated on each page. If you change a nav item, change it on all six pages.
