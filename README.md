# Muhammad Hammad — Portfolio

A personal portfolio highlighting my work and interests in AI, data science,
machine learning, deep learning, and computer vision.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Use `npm run lint` and `npm run build` to check the project. Set
`NEXT_PUBLIC_SITE_URL` to the deployed site URL to enable canonical metadata and
an absolute sitemap.

The contact form sends email through SMTP. Configure `SMTP_HOST`, `SMTP_PORT`,
`SMTP_USER`, `SMTP_PASSWORD`, and `CONTACT_TO_EMAIL` in the environment to enable
delivery.

## Run with Docker

Build and run the production container from this folder:

```bash
docker build -t muhammad-hammad-portfolio .
docker run --rm -p 3000:3000 muhammad-hammad-portfolio
```

The site will be available at [http://localhost:3000](http://localhost:3000).
Pass the SMTP variables with `docker run -e` options if you want the contact
form to send email.
