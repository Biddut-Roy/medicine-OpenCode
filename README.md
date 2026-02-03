# HealthHub - Complete Health & Wellness E-commerce Platform

A fully functional, modern health and wellness e-commerce website built with Next.js, TypeScript, and Tailwind CSS. Complete with shopping cart, authentication, and full CRUD operations.

## 🌟 Features

### 🛒 E-commerce Functionality
- **Shopping Cart**: Full cart management with add/remove/update items
- **Product Catalog**: Complete product listing with categories and filters
- **Product Details**: Detailed product pages with reviews and specifications
- **Checkout Process**: Complete multi-step checkout with payment integration
- **Order Management**: Track and manage customer orders
- **Search & Filter**: Advanced product search and category filtering

### 👤 User Management
- **Authentication**: Complete login/register system
- **User Profiles**: Account management and order history
- **Address Book**: Multiple shipping addresses
- **Session Management**: Persistent login with localStorage

### 📱 Modern UI/UX
- **Responsive Design**: Mobile-first design for all devices
- **Interactive Components**: Hover effects, transitions, animations
- **Navigation**: Complete header with cart counter
- **Professional Layout**: Clean, health-focused branding

### 💾 Data Management
- **CRUD Operations**: Full create, read, update, delete functionality
- **Dummy Data**: 8+ sample products with detailed information
- **Category System**: Organized product categories and subcategories
- **State Management**: React Context for cart and auth state

### 🔧 Technical Features
- **TypeScript**: Full type safety throughout the application
- **Modern React**: Hooks, context, and functional components
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Performance**: Optimized images and lazy loading

## 🚀 Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Unicode/SVG icons (no external dependencies)
- **Deployment**: Ready for Vercel, Netlify, or any Node.js hosting

## 📁 Project Structure

```
health-wellness-store/
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   ├── components/
│   │   ├── Header.tsx        # Navigation header
│   │   ├── Footer.tsx        # Footer with links
│   │   ├── HeroSection.tsx   # Hero banner
│   │   ├── FeaturesSection.tsx # Health categories
│   │   └── ProductCard.tsx   # Product display card
│   └── ...
├── public/                   # Static assets
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd health-wellness-store
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization & Data Management

### 📊 Data Management System

All data is managed through `src/lib/data.ts`:

```typescript
// Add new product
productManager.create({
  name: 'New Product',
  price: 29.99,
  category: 'vitamins',
  // ... other properties
})

// Update product
productManager.update('product-id', { price: 34.99 })

// Delete product
productManager.delete('product-id')

// Get products by category
const vitamins = productManager.getByCategory('vitamins')

// Search products
const results = productManager.search('multivitamin')
```

### 🛍️ Product Properties

Each product includes:
- Basic info (name, price, description, image)
- Category and subcategory
- Rating and reviews
- Stock status and badges
- Features and benefits
- Ingredients and dosage
- Warnings and tags

### 🎨 Changing Colors

Edit `tailwind.config.js` to modify the color scheme. The primary green color is used throughout:
- `green-600` - Primary buttons and links
- `green-50` - Light backgrounds
- `green-100` - Hover states

### Customizing Sections

Each component is modular and can be easily customized:

- **Header**: Modify navigation links and logo
- **HeroSection**: Update main banner text and images
- **FeaturesSection**: Add/edit health categories
- **Footer**: Update company info and links
- **ProductCard**: Adjust display and interaction

## 📱 Responsive Features

- Mobile-first design approach
- Hamburger menu for mobile navigation
- Flexible grid layouts for products
- Optimized touch targets
- Readable typography on all screen sizes

## 🔒 Security & Best Practices

- TypeScript for type safety
- ESLint configuration for code quality
- Proper image optimization with Next.js Image
- Semantic HTML for accessibility
- No client-side secrets

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

```bash
# Build the project
npm run build

# Start the production server
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**HealthHub** - Your trusted partner in health and wellness e-commerce solutions.
