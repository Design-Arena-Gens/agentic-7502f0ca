## Mirmbrema — Immersive Brand Ecosystems

Mirmbrema is a narrative-first studio experience site built with Next.js 16 and Tailwind CSS v4. It presents the studio’s philosophy, capabilities, casework, and partnership touchpoints as a single-page, immersive brand universe.

### 🔭 Highlights

- App Router architecture with server components and metadata tuned for sharing (`opengraph-image.tsx`)
- Tailwind CSS v4 inline theming for atmospheric gradients, glassmorphism, and responsive typography
- Reusable data-driven sections for capabilities, case studies, process, signal beacons, testimonials, and insights
- Accessible form and newsletter capture stubs ready for integration with your tooling of choice

### 🧱 Tech Stack

- [Next.js 16](https://nextjs.org) with the App Router
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Geist](https://vercel.com/font) typeface family through `next/font`

### 🚀 Local Development

```bash
npm install
npm run dev
# open http://localhost:3000
```

### 📦 Production Build

```bash
npm run build
npm start
```

### 🧭 Project Structure

```
src/
├─ app/
│  ├─ page.tsx             # Page composition with all brand sections
│  ├─ layout.tsx           # Global metadata + fonts
│  ├─ opengraph-image.tsx  # Dynamic OG image render
│  └─ globals.css          # Tailwind v4 theme tokens + base styles
```

### 🪄 Customization

- Update hero copy and statistics in `src/app/page.tsx`
- Extend the `caseStudies`, `capabilities`, or `insights` arrays to surface new narrative modules
- Connect the partnership form to your CRM/email automation by wiring `onSubmit` logic or API routes

### 📄 License

This project is released under the MIT license. Feel free to adapt it for your own studio, collective, or campaign.
