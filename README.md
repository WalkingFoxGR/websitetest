# 📸 Photography Portfolio Website with CMS

A modern, responsive photography portfolio website with an integrated Content Management System (CMS). Perfect for photographers who want to showcase their work professionally.

## ✨ Features

- **Responsive Design**: Looks great on all devices (desktop, tablet, mobile)
- **Portfolio Gallery**: Organized by categories (Weddings, Portraits, Landscapes, Events)
- **Image Lightbox**: Click any image for a full-screen viewing experience
- **About Section**: Tell your story and showcase your expertise
- **Contact Form**: Let clients reach out easily
- **Easy-to-Use CMS**: Manage all content without coding
- **Two CMS Options**:
  - Simple CMS (browser-based, works immediately)
  - Decap CMS (git-based, more advanced)

## 🚀 Quick Start

### Option 1: Simple Browser-Based CMS (Recommended for beginners)

1. **View Your Website**: Open `index.html` in a web browser
2. **Manage Content**: Open `cms.html` in a web browser
3. **Edit Content**:
   - Add/edit portfolio items
   - Update about page
   - Change contact information
   - Export/import data for backup

**Note**: This CMS stores data in your browser's localStorage. To publish changes:
- Export your data from the CMS
- Keep backups of your JSON exports

### Option 2: Decap CMS (Advanced, Git-Based)

Decap CMS provides a more robust solution that commits changes directly to your Git repository.

1. **Setup Requirements**:
   - Host your site on Netlify, Vercel, or similar platform
   - Enable Git Gateway or use GitHub OAuth

2. **Access CMS**: Navigate to `/admin` on your hosted site

3. **Configure**: Edit `admin/config.yml` to match your repository settings

## 📁 Project Structure

```
websitetest/
├── index.html              # Main website homepage
├── cms.html                # Simple CMS interface
├── css/
│   └── style.css          # All website styles
├── js/
│   ├── main.js            # Main website functionality
│   └── cms.js             # CMS functionality
├── admin/                  # Decap CMS files
│   ├── index.html
│   └── config.yml
├── content/                # Content files (for Decap CMS)
│   ├── portfolio/         # Portfolio items
│   ├── pages/             # About & Contact pages
│   └── settings/          # Site settings
├── images/
│   └── uploads/           # Uploaded images
└── README.md              # This file
```

## 🎨 Customization

### Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #1a1a1a;      /* Dark background */
    --secondary-color: #f5f5f5;     /* Light background */
    --accent-color: #c9a961;        /* Gold accent */
    --text-color: #333;             /* Text color */
}
```

### Fonts

The site uses:
- **Headings**: Playfair Display (serif)
- **Body Text**: Montserrat (sans-serif)

Change fonts by editing the Google Fonts link in `index.html`.

### Hero Image

To change the hero background image:
1. Option 1: Edit line 230 in `css/style.css`
2. Option 2: Use the Decap CMS Settings section

## 📝 Using the Simple CMS

### Managing Portfolio Items

1. Open `cms.html` in your browser
2. Click "Portfolio Items" tab
3. Click "+ Add New Item"
4. Fill in:
   - Title
   - Category
   - Image URL (from Unsplash, your host, etc.)
   - Description
5. Click "Save Item"

**Image Sources**:
- [Unsplash](https://unsplash.com) - Free high-quality photos
- [Pexels](https://pexels.com) - Free stock photos
- Upload to your hosting provider and use the URL

### Updating About Page

1. Click "About Page" tab
2. Enter image URL for your photo
3. Write your bio (HTML supported)
4. Click "Save About Content"

### Changing Contact Information

1. Click "Contact Info" tab
2. Update email, phone, and location
3. Click "Save Contact Info"

### Backup & Restore

**To Backup**:
1. Click "Export/Import" tab
2. Click "Export All Data"
3. Save the JSON file somewhere safe

**To Restore**:
1. Click "Export/Import" tab
2. Click "Choose File" and select your backup JSON
3. Click "Import Data"

## 🌐 Deployment Options

### 1. Netlify (Recommended)

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build settings:
   - Build command: (leave empty)
   - Publish directory: `/`
4. Enable Git Gateway for Decap CMS

### 2. Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with default settings

### 3. GitHub Pages

1. Push to GitHub
2. Go to Settings → Pages
3. Select branch and root folder
4. Your site will be live at `username.github.io/repository-name`

### 4. Traditional Web Hosting

1. Upload all files via FTP to your hosting provider
2. Ensure `index.html` is in the root directory
3. Access via your domain

## 🎯 Portfolio Categories

The site comes with 4 default categories:
- **Weddings**: Wedding photography
- **Portraits**: Individual and group portraits
- **Landscapes**: Nature and scenery
- **Events**: Corporate and special events

**To add more categories**:
1. Edit `cms.html` - add options to the select dropdown
2. Edit `index.html` - add filter buttons
3. Update category options in `admin/config.yml`

## 📧 Contact Form

The contact form currently displays an alert on submission. To make it functional:

### Option 1: Formspree
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 2: Netlify Forms
Add `data-netlify="true"` to the form tag:
```html
<form data-netlify="true" id="contactForm">
```

### Option 3: EmailJS
Sign up at [EmailJS](https://www.emailjs.com/) and integrate their JavaScript SDK.

## 🔧 Technical Details

- **No Build Process**: Pure HTML, CSS, and JavaScript
- **No Dependencies**: Works without npm or Node.js
- **Modern Browser Support**: Chrome, Firefox, Safari, Edge
- **Mobile Responsive**: Breakpoints at 768px and 480px
- **Accessibility**: Semantic HTML and ARIA labels

## 📱 Mobile Navigation

- Hamburger menu appears on screens < 768px
- Touch-friendly navigation
- Optimized image sizes for mobile

## 🖼️ Image Optimization Tips

1. **Recommended Sizes**:
   - Portfolio images: 1920x1280px
   - Hero image: 1920x1080px
   - About image: 800x1000px

2. **Formats**:
   - Use JPEG for photos
   - Use WebP for better compression (with JPEG fallback)

3. **Optimization Tools**:
   - [TinyPNG](https://tinypng.com/)
   - [Squoosh](https://squoosh.app/)
   - [ImageOptim](https://imageoptim.com/)

## 🐛 Troubleshooting

### Images not loading
- Check that image URLs are correct and accessible
- Ensure images support HTTPS if your site uses HTTPS
- Check browser console for errors

### CMS changes not appearing
- Make sure you're viewing the correct HTML file
- Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser's localStorage is enabled

### Mobile menu not working
- Ensure JavaScript is enabled
- Check browser console for errors
- Try clearing browser cache

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For issues or questions:
- Check this README
- Review the code comments
- Test in different browsers

## 🎉 Credits

- **Fonts**: Google Fonts (Playfair Display, Montserrat)
- **Sample Images**: Unsplash (for demonstration purposes)
- **CMS**: Decap CMS / Custom localStorage solution

---

**Made with ❤️ for photographers**

Happy photographing! 📸
