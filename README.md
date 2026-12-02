# Elim Early Learning Centre: website

Pitch website for **Elim Early Learning Centre**, a new Christ-centred preschool in Glenwood, Durban (KZN), opening January 2027.

A static, single-page site (HTML, CSS and a little JavaScript). No build step: open `index.html` in a browser, or host the folder on GitHub Pages, Netlify or any web host.

## Sections
Hero · At a glance · About · Programmes (Nursery, Toddlers, Grade RRR, Grade RR) · Our approach (NCF & ELDAs) · A day at Elim · Enrolment 2027 interest form · Careers (We're Hiring) · FAQ · Contact

## Notes
- The enrolment form opens the visitor's email app with their details filled in, addressed to `elim.elcinfo@gmail.com`. To receive submissions directly, swap in a form service (e.g. Formspree, Netlify Forms) in `script.js`.
- The form suggests a class from the child's date of birth, based on age in January 2027.
- **WhatsApp and Facebook:** set `WHATSAPP_NUMBER` (digits only, e.g. `27831234567`) and `FACEBOOK_URL` at the top of `script.js`. While they're empty, the WhatsApp button and those contact entries stay hidden.
- Still to get from the centre: WhatsApp number, Facebook page link, street address and map, operating hours, fees, real photos.
