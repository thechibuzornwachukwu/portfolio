# Portfolio Website

A modern, responsive portfolio website with dark/light theme support, smooth animations, and interactive features.

## Features

- ✨ Modern and clean design
- 🌓 Dark/Light theme toggle with persistent storage
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Smooth animations and scroll effects
- 💼 Sections: Hero, About, Experience, Skills, Projects, Contact
- 🎯 Interactive skill bars with progress animations
- 📬 Contact form with validation
- ⚡ Optimized performance with lazy loading
- 🎭 Custom cursor effect
- 🎨 Gradient accents and modern UI elements

## Customization Guide

### 1. Personal Information

**In `index.html`, update the following:**

- **Line 6**: Update the meta description
- **Line 7**: Change the page title
- **Line 23**: Update logo text
- **Line 58-60**: Change your name
- **Line 62**: Update your role/title
- **Line 64-66**: Update your description
- **Line 73-83**: Update social media links (GitHub, LinkedIn, Twitter)
- **Lines 139-154**: Update About section text
- **Lines 157-167**: Update statistics (years, projects, clients)
- **Lines 175-179**: Update profile information

### 2. Work Experience

**In `index.html`, starting from line 200:**

Update each `.timeline-item` with:
- Date range (`.timeline-date`)
- Job title (`<h3>`)
- Company name (`<h4>`)
- Responsibilities (`<ul>` items)
- Technologies used (`.tech-tag` elements)

### 3. Skills

**In `index.html`, starting from line 290:**

Update skills in each `.skill-category`:
- Skill name
- Proficiency percentage
- `style="width: XX%"` on `.skill-progress` div

Add or remove skill categories as needed.

### 4. Projects

**In `index.html`, starting from line 375:**

Update each `.project-card` with:
- Project title (`<h3>`)
- Description (`<p>`)
- Technologies (`.project-tech` spans)
- GitHub link
- Live demo link

**To add project images:**
1. Replace `.project-placeholder` div with an `<img>` tag
2. Add `data-src` attribute for lazy loading
3. Example: `<img class="lazy" data-src="images/project1.jpg" alt="Project Name">`

### 5. Contact Information

**In `index.html`, starting from line 490:**

Update:
- Email address
- Phone number
- Location

### 6. Colors & Branding

**In `styles.css`, update CSS variables (lines 8-22):**

```css
:root {
    --accent-primary: #3b82f6;  /* Your brand color */
    --accent-secondary: #8b5cf6; /* Secondary accent */
    /* Update other colors as needed */
}
```

### 7. Fonts

**In `index.html` (lines 9-11) and `styles.css` (lines 24-25):**

Replace Google Fonts with your preferred fonts:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;700&display=swap" rel="stylesheet">
```

```css
--font-primary: 'YourFont', sans-serif;
```

### 8. Adding Real Images

1. Create an `images` folder
2. Add your photos/screenshots
3. Replace placeholder divs with:
```html
<img src="images/your-photo.jpg" alt="Description">
```

## File Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styles and themes
├── script.js           # Interactive features
└── README.md          # This file
```

## Local Development

1. Open `index.html` in your browser
2. No build process required - pure HTML, CSS, JS
3. Edit files and refresh to see changes

## Deployment

### GitHub Pages
1. Push to GitHub repository
2. Go to Settings > Pages
3. Select branch and root folder
4. Your site will be live at `https://username.github.io/repo-name`

### Netlify
1. Drag and drop the folder to Netlify
2. Or connect your GitHub repository
3. Instant deployment!

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Features to Add (Optional)

- [ ] Blog section
- [ ] Testimonials
- [ ] Certificate/Awards section
- [ ] Real form backend (FormSpree, EmailJS)
- [ ] Analytics (Google Analytics, Plausible)
- [ ] PWA support
- [ ] Multi-language support

## Performance Tips

1. Optimize images (use WebP format)
2. Add real lazy loading for images
3. Minify CSS and JS for production
4. Use a CDN for assets
5. Enable gzip compression

## Credits

Design inspired by modern portfolio trends and best practices.

## License

Feel free to use this template for your personal portfolio!

---

Built with ❤️ using HTML, CSS, and JavaScript
