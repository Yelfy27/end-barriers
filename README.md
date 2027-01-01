# End Barriers — Breaking Barriers Through Education

A complete, bilingual static website, designed to be hosted on GitHub Pages. No build step, backend, paid theme, or external JavaScript framework is required.

## Files
- `index.html`: homepage with every requested navigation area.
- `education.html`: Education, Accessibility and Empowerment.
- `wellness.html`: Health and Wellness.
- `community.html`: Family and Community Engagement.
- `assets/style.css`: shared responsive visual design.
- `assets/site.js`: English/Spanish switch, mobile navigation, form handling.
- `assets/brand-logo.webp`: founder-provided End Barriers logo, used without modification.
- `assets/hero.webp`, `assets/education.webp`, `assets/wellness.webp`, `assets/community.webp`: locally hosted, optimized illustrative stock photographs. See credits below.
- `CNAME`, `robots.txt`, `sitemap.xml`: custom domain and search basics.

## Before launch
1. Confirm the organization’s mission, drafted vision, and Spanish translations with Yelfy.
2. Provide Yelfy's approved biography and headshot. The homepage currently displays the supplied organization logo in the founder area, not an invented portrait or biography.
3. Add real social URLs, published scholarship details, approved program dates, and verified impact stories when available. Do not claim nonprofit/tax-exempt status or accept donations as tax-deductible unless confirmed; donation buttons currently route to an inquiry.
4. Review the brief contact form privacy notice and add any required organizational privacy policy.
5. Send a test inquiry from the deployed website and confirm it arrives in Yelfy's mailbox. The Web3Forms access key is already configured.

## Web3Forms
The Web3Forms public form access key supplied for **endbarriers.org** is configured in the hidden `access_key` field in `index.html`. The site's JavaScript submits inquiries through the official Web3Forms endpoint, with basic honeypot spam protection and bilingual success/error messages. Confirm the selected Web3Forms notification recipient is **yelfy@endbarriers.org**, and send a test inquiry from the deployed domain before launch. To rotate the public form key later, replace the hidden `access_key` value in `index.html`. No mailbox password is required.

## Deploy with GitHub Pages
1. Create a repository (public for GitHub Pages on GitHub Free; private repositories need an eligible paid plan to host Pages). A private collaboration repository can be used for preparing the site before placing the approved files in a public deployment repository.
2. Copy the **contents** of this project to the repository root: index.html, the three pillar pages, assets, CNAME, robots.txt, sitemap.xml and .nojekyll.
3. In Settings → Pages, choose deployment from a branch, then main / root. Set the custom domain to endbarriers.org only when ready.
4. In Spaceship, set GitHub Pages' required DNS records for the apex and optionally www, using the official current custom-domain guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site . Preserve all MX, SPF and other Spacemail records. Do not replace the nameservers just for Pages.
5. Verify the domain with GitHub, wait for DNS, and enable HTTPS. Test the website and email independently.

## Local preview
Open index.html directly, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000. The language toggle preserves preference across pages in browsers that support localStorage. The site defaults to English and offers Spanish via the switch, rather than separate indexed Spanish URLs.

## Photo credits
All stock photos are licensed under the [Unsplash License](https://unsplash.com/license). They are illustrative, not reports or images of End Barriers events or participants. The photos have been resized/optimized for the web and are credited alongside each display.
- **Hero**: [Vitaly Gariev](https://unsplash.com/photos/diverse-group-of-students-gathered-around-laptop-kp7qkHTgSKc) on Unsplash.
- **Education**: [Ahmadreza Rezaie](https://unsplash.com/photos/children-learning-with-a-teacher-in-a-classroom-bIBc_jsNVOw) on Unsplash.
- **Wellness**: [Anna Stampfli](https://unsplash.com/photos/a-group-of-people-doing-yoga-outside-on-a-sunny-day-eqQWmHIx9us) on Unsplash.
- **Community**: [Joel Muniz](https://unsplash.com/photos/people-standing-in-front-of-brown-cardboard-boxes-y3ZY6qFln_g) on Unsplash.

The End Barriers logo was supplied by the project owner and is not an Unsplash asset.
