# 📟 Minimalist ASCII Portfolio

A lightweight, terminal-inspired portfolio template designed for developers who appreciate a "low-fi, high-tech" aesthetic. This project features interactive ASCII art, smooth motion, and a typography-first layout.

---

## ✨ Features

- **Interactive ASCII Engine:** A canvas-powered background that reacts to mouse movement with repulsion physics.
- **Custom Cursor:** A smooth, lerp-based cursor that scales when interacting with links and cards.
- **Minimalist Design:** Clean, distraction-free UI focused on readability and content.
- **Modular Codebase:** Organized into separate CSS and JS files for easy customization.
- **Responsive Layout:** Fully fluid grid system that adapts to any screen size.

---

## 🚀 Getting Started

Since this project is built with vanilla **HTML, CSS, and JavaScript**, there are no dependencies to install.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/your-repo-name.git
```

### 2. Add Your Content

Open `index.html` and replace the placeholder text with your own bio, project details, and social links.

### 3. Update Your Resume

Drop your own `resume.pdf` into the `assets/` folder.

### 4. Launch

Simply open `index.html` in any modern browser.

---

## 🛠️ Customization

### Colors & Fonts

All styling is controlled via CSS variables in `styles/base.css`.

You can quickly switch from "Terminal Green" to any other accent color by modifying the `:root` variables:

```css
:root {
    --accent-color: #00ff41; /* Change this to your preferred color */
    --font-mono: 'JetBrains Mono', monospace;
}
```

### ASCII Density

You can adjust the character density and repulsion strength in `scripts/ascii.js` by modifying the `fontSize` and `maxDistance` variables.

- Increasing `fontSize` makes characters larger and less dense.
- Changing `maxDistance` affects how far characters "push away" from your mouse.

---

## 🕹️ Why This Project?

This project was built as a creative coding experiment focused on canvas animations, typography, and minimalist interaction design.

It’s designed for developers who want a unique digital presence without relying on heavy frameworks or unnecessary complexity.

Feel free to fork this project, customize it, break it, and make it your own.

---
