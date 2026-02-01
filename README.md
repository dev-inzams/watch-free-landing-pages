# ChronoLux - Premium Watch Landing Page

A modern, responsive landing page for a luxury watch e-commerce business. Built with pure HTML, CSS, and JavaScript - no frameworks required!

![ChronoLux Preview](https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800)

## 🌟 Features

- **7 Beautiful Sections:**
  1. **Hero Section** - Eye-catching introduction with floating watch images and statistics
  2. **Features Section** - Showcase of product benefits and unique selling points
  3. **Collection Section** - Product gallery with quick view and add to cart functionality
  4. **Testimonials Section** - Customer reviews with auto-rotating slider
  5. **Pricing Section** - Three-tier pricing packages for different customer needs
  6. **Order Section** - Complete order form with cart management and payment options
  7. **Footer Section** - Links to policies, social media, and newsletter signup

- **Interactive Elements:**
  - Shopping cart functionality
  - Quick view product modals
  - Smooth scrolling navigation
  - Testimonial auto-slider
  - Form validation
  - Mobile-responsive hamburger menu
  - Scroll animations

- **Modern Design:**
  - Dark/Light theme contrast
  - Gradient accents
  - Hover effects and transitions
  - Professional typography (Playfair Display + Inter)
  - Font Awesome icons

## 🚀 Live Demo

Open `index.html` in your browser to see the landing page in action.

## 📁 Project Structure

```
watch-landing-page/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
├── README.md           # This file
└── CHANGELOG.md        # Version history
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Font Awesome 6.4.0** - Icons (via CDN)
- **Google Fonts** - Playfair Display & Inter fonts

## 📱 Responsive Design

The landing page is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Customization

### Changing Images
Replace the Unsplash image URLs in `index.html` with your own:

```html
<img src="your-image-url.jpg" alt="Your Description">
```

### Changing Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #1a1a2e;
    --accent-color: #e94560;
    --gold-color: #c9a962;
    /* ... more variables */
}
```

### Adding Products
Add new watch cards in the Collection section of `index.html`:

```html
<div class="watch-card">
    <div class="watch-image">
        <img src="your-watch-image.jpg" alt="Watch Name">
        <div class="watch-overlay">
            <button class="quick-view" onclick="openModal('your-watch-key')">Quick View</button>
        </div>
    </div>
    <div class="watch-info">
        <h3>Watch Name</h3>
        <p class="watch-description">Description</p>
        <div class="watch-price">
            <span class="current-price">$299</span>
            <span class="original-price">$399</span>
        </div>
        <button class="add-to-cart" onclick="addToCart('Watch Name', 299)">Add to Cart</button>
    </div>
</div>
```

Then add the watch data in `script.js`:

```javascript
const watchData = {
    'your-watch-key': {
        name: 'Watch Name',
        price: 299,
        image: 'your-image.jpg',
        description: 'Description',
        features: ['Feature 1', 'Feature 2']
    }
};
```

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📞 Support

For questions or support, please open an issue on GitHub.

---

Made with ❤️ by ChronoLux Team