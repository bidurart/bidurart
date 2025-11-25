# Bidur Art - Portfolio Website

A modern, artistic portfolio website for Bidur Poudel, a Fine Arts student specializing in Sculpture.

## Features

- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Theme Toggle**: Switch between Light, Dark, and Auto (System) modes
- **Dynamic Portfolio**: Automatically loads artworks from organized categories
- **Smooth Animations**: Subtle, artistic background and scroll animations
- **SEO Optimized**: Includes Open Graph and Twitter Card meta tags
- **Fast Performance**: Built with Vite for optimal loading speeds

## Project Structure

```
bidurart/
├── public/
│   └── assets/
│       ├── favicon.png
│       ├── me.png
│       ├── paintings/
│       ├── photograph/
│       └── sculpture/
├── src/
│   ├── style.css
│   └── main.js
├── index.html
├── portfolio.html
├── contact.html
├── package.json
└── vite.config.js
```

## Running Locally

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to the URL shown in the terminal (usually http://localhost:5173)

## Building for Production

To build the site for deployment:

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Deploying to Cloudflare Pages

### Option 1: Git Integration (Recommended)

1. Push your code to a GitHub/GitLab repository
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Click "Create a project"
4. Connect your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: 16 or higher
6. Click "Save and Deploy"

### Option 2: Direct Upload

1. Build the project locally: `npm run build`
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Click "Create a project" > "Direct Upload"
4. Upload the contents of the `dist/` folder

## Adding New Artwork

1. Add your image files to the appropriate folder:
   - Paintings: `public/assets/paintings/`
   - Photography: `public/assets/photograph/`
   - Sculptures: `public/assets/sculpture/`

2. Name files following the pattern: `[category]-[number].jpeg`
   - Example: `painting-44.jpeg`, `sculpture-28.jpeg`

3. Update the `data-count` attribute in `portfolio.html` for the respective category:
   ```html
   <div class="gallery-grid" data-category="paintings" data-count="44" data-prefix="painting">
   ```

## Customization

### Changing Colors

Edit the CSS variables in `src/style.css`:

```css
:root {
  --bg-color: #fdfbf7;
  --text-color: #2c2c2c;
  --accent-color: #e63946;
  /* ... */
}

[data-theme="dark"] {
  --bg-color: #1a1a1a;
  --text-color: #e0e0e0;
  /* ... */
}
```

### Updating Bio

Edit the text in `index.html` under the `.hero-bio` paragraph.

### Contact Information

Update links in `contact.html`:
- Email: Change `bidurart@gmail.com`
- Instagram: Change `@artist_crazzy`
- WhatsApp: Change the phone number

## Technologies Used

- **Vite**: Build tool and development server
- **Vanilla JavaScript**: Interactive features
- **CSS3**: Modern styling with CSS Variables
- **Google Fonts**: Outfit and Playfair Display

## License

© 2025 Bidur Poudel. All rights reserved.
