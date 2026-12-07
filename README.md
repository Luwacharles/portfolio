# Personal Portfolio

Premium React + Vite portfolio for a Web Developer and Computer Science graduate.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Customize your information

Open `src/App.jsx` and edit the `profile` object near the top. It contains the display name, location, email, WhatsApp, LinkedIn and GitHub values.

The following values are intentionally placeholders and should be replaced:

- `YOUR NAME`
- `Your City, Country`
- `your.email@example.com`
- University / institution text
- Work experience text
- Social profile links

## Replace the profile picture

The portrait currently uses an editable placeholder. Add your image under `public/`, then replace `.portrait-placeholder` in `src/App.jsx` with an `<img>` element or update the component to use your image path.

Recommended image size: at least 900 × 1100 pixels, with a transparent or dark-background portrait.

## Add, edit or remove projects

Open `src/data/projects.js`. Each project is a JavaScript object.

```js
{
  id: 3,
  title: 'Your Project',
  category: 'Frontend',
  description: 'What it does and what you built.',
  image: '/project-screenshot.jpg',
  technologies: ['React', 'CSS'],
  features: ['Feature one', 'Feature two'],
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/yourname/project',
}
```

Supported category names used by the filters are:

- `Web Development`
- `Frontend`
- `Full Stack`
- `Other Projects`

Leave `liveUrl`, `githubUrl` or `image` empty to use safe placeholders until those assets are ready.

## Contact form

The form validates entries and opens the visitor's email application with the message prepared. It does not claim to send or store messages because no email service or backend is configured.
