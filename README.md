# Modern Portfolio Website

A beautiful, lightweight, and fast-response portfolio website built with React, Vite, and Tailwind CSS. Features YAML-driven configuration for easy content management without touching code.

## Features

- **YAML Configuration**: All content managed through simple YAML files
- **Modern Minimal Design**: Clean, professional aesthetic with generous whitespace
- **Dark Mode**: Smooth toggle between light and dark themes with localStorage persistence
- **Responsive**: Mobile-first design that works beautifully on all devices
- **Scroll Animations**: Subtle fade-in effects as you scroll
- **Blog System**: Built-in blog with markdown support
- **Contact Form**: Integrated contact form (ready for EmailJS/Formspree integration)
- **Downloadable Resume**: Easy PDF resume download
- **Fast Performance**: <100KB gzipped bundle, optimized for speed
- **SEO Ready**: Semantic HTML and proper meta tags

## Tech Stack

- **React 18** - UI library
- **Vite 5** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **js-yaml** - YAML parsing
- **react-icons** - Icon library

## Quick Start

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd /home/bvratnam/workspace/portfolio
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Configuration

### Profile Configuration (`public/profile.yml`)

Edit this file to update your personal information, skills, projects, experience, and education.

**Key sections:**
- `personal` - Your basic information and contact details
- `social` - Social media links (GitHub, LinkedIn, Twitter, etc.)
- `skills` - Organized by categories with proficiency levels
- `projects` - Portfolio projects with images, descriptions, and links
- `experience` - Work history with highlights
- `education` - Academic background

### Theme Configuration (`public/settings.yml`)

Customize the look and feel of your portfolio.

**Key settings:**
- `theme` - Color scheme and fonts
- `layout` - Page structure and navigation style
- `sections` - Enable/disable and reorder page sections
- `animations` - Control animation behavior
- `features` - Toggle features like dark mode, contact form, blog

## Adding Blog Posts

Create markdown files in `public/blog/posts/`:

```markdown
---
title: "Your Post Title"
date: "2024-01-15"
excerpt: "Brief description..."
tags: ["tag1", "tag2"]
---

Your post content here...
```

Update the `BLOG_POST_FILES` array in `src/components/sections/Blog.jsx` to include your new post.

## Adding Images

Place your images in `public/assets/images/`:

- `profile.jpg` - Your profile photo
- `project1.jpg`, `project2.jpg`, etc. - Project screenshots
- `resume.pdf` - Your resume PDF

Update the paths in `profile.yml` to reference your images.

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Deploy automatically

### Netlify
1. Push code to GitHub
2. Import at [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`

## Performance

Current bundle sizes:
- CSS: ~27KB (~6KB gzipped)
- JS: ~271KB (~83KB gzipped)
- Total: <90KB gzipped

## License

MIT License - feel free to use this template for your own portfolio!

---

**Happy portfolio building!**
