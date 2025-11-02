# Joys Treat - Healthy Food Website for Students

A modern, responsive website for Joys Treat, offering healthy fruit bowls, boiled eggs, and ragi java for university students.

## Features

- 🎨 Rich, earthy design with terracotta/brown backgrounds and golden accents
- 📱 Fully responsive across all devices
- ✨ Smooth animations and transitions using Framer Motion
- 🍎 Beautiful fruit-themed UI with emoji illustrations
- 💬 WhatsApp integration for easy ordering
- 🎯 Clean navigation with smooth scrolling
- 🔔 Toast notifications (snackbars) for user feedback
- 📋 Accordion FAQ sections for collapsible content
- 🎴 Bento grid layout for modern gallery displays
- 💀 Skeleton loading states for better UX

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Routing
- **Lucide React** - Icons

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Pages

- **Home** - Hero section, about, gallery, and contact
- **Plans** - Pricing plans for Silver, Gold, and Premium subscriptions

## Customization

### WhatsApp Number

Update the WhatsApp number in:

- `src/components/Hero.jsx`
- `src/components/Contact.jsx`
- `src/pages/Plans.jsx`
- `src/components/Footer.jsx`

All contact information is already configured:

- WhatsApp: 9704053533
- Instagram: joys_treat_fruitbox
- Email: joystreatinfo@gmail.com

### Adding Your Fruit Box Image

1. Place your fruit box image in the `public/` folder
2. Name it `fruit-box.jpg` (or update the image path in the components)
3. Recommended size: 800x800px or larger for best quality
4. The image will automatically appear in:
   - Hero section
   - Gallery section

### Colors

The design uses a rich terracotta theme matching promotional materials. Customize colors in `tailwind.config.js`:

```js
colors: {
  'terracotta': '#8B4513',
  'terracotta-dark': '#6B3410',
  'golden': '#FFD700',
  // ... more colors
}
```

### Content

Update text content in the respective component files:

- Hero tagline
- About section
- Plan descriptions and pricing
- Contact information

## Project Structure

```
joys-treat/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Footer.jsx       # Footer with links
│   │   ├── Hero.jsx         # Hero section
│   │   ├── About.jsx        # About section with FAQ
│   │   ├── Gallery.jsx      # Gallery with Bento Grid
│   │   ├── Contact.jsx      # Contact section
│   │   ├── Toast.jsx        # Toast notification system
│   │   ├── Snackbar.jsx     # Bottom snackbar component
│   │   ├── Accordion.jsx    # Collapsible accordion
│   │   ├── Skeleton.jsx     # Loading skeleton states
│   │   └── BentoGrid.jsx    # Modern bento grid layout
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Plans.jsx
│   │   └── DemoLoading.jsx  # Demo of skeleton loading
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Advanced Components

### Toast Notifications

The app includes a comprehensive toast notification system for user feedback:

```jsx
import { useToast } from "./components/Toast";

const { toast } = useToast();

// Usage
toast.success("Order placed successfully!");
toast.error("Something went wrong");
toast.warning("Please check your input");
toast.info("Processing your request...");
```

### Accordion Component

Collapsible sections for FAQs and more:

```jsx
import Accordion from "./components/Accordion";

<Accordion title="Question here" defaultOpen>
  <p>Answer content</p>
</Accordion>;
```

### Bento Grid

Modern, asymmetric grid layout inspired by Japanese bento boxes:

```jsx
import BentoGrid from "./components/BentoGrid";

<BentoGrid
  items={[
    { icon: "🥗", title: "Item", description: "Desc", span: 1 },
    { icon: "🍎", title: "Item", description: "Desc", span: 2 },
  ]}
/>;
```

### Skeleton Loading

Pre-built skeleton components for loading states:

```jsx
import { SkeletonCard, SkeletonGallery } from './components/Skeleton'

<SkeletonCard />  // Card skeleton
<SkeletonGallery />  // Gallery skeleton
```

## Design Features

- **Dark Terracotta/Maroon Theme** - Rich, earthy backgrounds matching your promotional templates
- **Golden Accents** - Special offers and highlights in gold (#FFD700)
- **Elegant Typography** - Dancing Script font for special text, Poppins for body
- **Decorative Elements** - Green leaves (🌿) scattered throughout for natural feel
- **Circular Design Elements** - Food containers with vibrant imagery
- **Smooth Animations** - Framer Motion for engaging interactions
- **Mobile-First Responsive** - Looks great on all devices
- **Toast Notifications** - User feedback for actions (top-right)
- **Accordion FAQs** - Collapsible content sections
- **Bento Grid Gallery** - Modern, asymmetric grid layout
- **Skeleton Loading** - Beautiful loading states

## License

MIT License - feel free to use this project for your business!
