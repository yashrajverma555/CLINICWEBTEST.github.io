# Sunrise Multispeciality Clinic — Premium Landing Page

A high-end, conversion-focused landing page for a doctor/clinic portfolio.  
**Plain HTML, CSS, and vanilla JavaScript — zero frameworks, zero dependencies.**

---

## 🚀 Quick Start

Open `index.html` in any browser. That's it — no build step, no npm, no server needed.

---

## ✏️ Customisation Guide

Every piece of text, every image, every link is stored in **one file**: `client-data.js`.  
Change that file and the entire website updates.

### 1. Edit Clinic Details

Open `client-data.js` and update these fields:

```js
clinicName: "Your Clinic Name",
doctorName: "Dr. Your Name",
qualification: "MBBS, MD (...)",
speciality: "Your Speciality",
phone: "+91 XXXXXXXXXX",
email: "contact@yourclinic.com",
address: "Your full address",
```

### 2. Change Doctor Image

Replace the `heroImage` and `aboutImage` URLs in `client-data.js`:

```js
heroImage: "images/your-doctor.jpg",
aboutImage: "images/your-doctor-about.jpg",
```

Place your images in the `images/` folder, or use any URL (Unsplash, CDN, etc.).

### 3. Change Services

Edit the `services` array in `client-data.js`. Each service has:

```js
{ name: "Service Name", icon: "🩺", description: "What it does..." }
```

Add or remove items — the grid auto-adjusts.

### 4. Replace Logo

Set `clinicLogo` in `client-data.js`:

```js
clinicLogo: "images/logo.png",
```

If set to `null`, the logo area shows the clinic name text instead.

### 5. Update Testimonials

Edit the `testimonials` array:

```js
{ name: "Patient Name", photo: "images/patient.jpg", review: "Their words...", rating: 5 }
```

The carousel auto-slides and adapts to any number of testimonials.

### 6. Update Gallery

Edit the `gallery` array with your own clinic photos:

```js
{ src: "images/clinic-1.jpg", alt: "Reception area" }
```

---

## 🌐 Deployment

### Option A: Netlify / Vercel (drag-and-drop)

1. Go to [netlify.com](https://netlify.com) or [vercel.com](https://vercel.com)
2. Drag the entire `web1/` folder onto the dashboard
3. Done — your site is live with a free URL

### Option B: Any static host (GitHub Pages, S3, shared hosting)

Upload all five files (`index.html`, `style.css`, `script.js`, `client-data.js`, `README.md`) to your web server's public directory.

### Option C: Local testing

Just double-click `index.html` — it works offline.

---

## 📁 File Structure

```
web1/
├── index.html        ← Main HTML (semantic, SEO-optimised)
├── style.css         ← All styling + responsive breakpoints
├── script.js         ← Interactivity + DOM population
├── client-data.js    ← THE ONLY FILE YOU EDIT
└── README.md         ← This file
```

---

## 🎨 Design Highlights

- **Glassmorphism** navbar with backdrop blur
- **Animated gradient** hero with floating blobs and particles
- **Counter animation** on trust bar (Intersection Observer)
- **Scroll reveal** on all sections
- **Mouse parallax** on hero blobs
- **3D card tilt** on service/feature cards
- **Auto-sliding** testimonial carousel
- **Keyboard-accessible** lightbox gallery
- **Button ripple** and shiny hover effects
- **7 responsive breakpoints** (320px → 1920px)
- **Schema.org JSON-LD** for LocalBusiness + Physician
- **Open Graph + Twitter Card** tags for social sharing
- **Accessible** — ARIA labels, focus-visible, keyboard navigation
- **60 FPS** — all animations GPU-accelerated with `transform` and `opacity`

---

## 🔧 SEO Checklist

- ✅ Meta Title + Description + Keywords
- ✅ Open Graph tags
- ✅ Twitter Card
- ✅ Schema.org LocalBusiness JSON-LD
- ✅ Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`)
- ✅ Proper heading hierarchy (h1 → h4)
- ✅ Alt text on all images
- ✅ Lazy loading on below-fold images
- ✅ Canonical URL
- ✅ Fast — zero external JS, minimal CSS

---

## 📞 Support

Need help customising? Edit `client-data.js` and refresh the page.  
All clinic data lives in one place — you literally cannot break the design by changing content.
