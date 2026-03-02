# MenuServe Cart App

A React + Tailwind CSS implementation of the MenuServe cart/checkout design from Figma.

## Project Setup

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Button.jsx           # Primary button component
│   ├── QuantityStepper.jsx  # Quantity increment/decrement stepper
│   ├── Badge.jsx            # Badge component for labels
│   ├── Icon.jsx             # Icon component
│   ├── NavBar.jsx           # Navigation bar
│   ├── SectionDivider.jsx   # Section divider
│   ├── Cart.jsx             # Main cart/checkout page
│   └── index.js             # Component exports
├── App.jsx                  # Root app component
├── index.css                # Global styles with Tailwind
└── main.jsx                 # React entry point
```

## Features Implemented

### Components

1. **Button** - Versatile button component with variants (primary, secondary, outline, tonal) and sizes (small, medium, large)
2. **QuantityStepper** - Quantity selector with increment/decrement buttons
3. **Badge** - Label component for product availability and other statuses
4. **Icon** - SVG icon component supporting Add, Edit, Tag, and Fire icons
5. **NavBar** - Header with back button and title
6. **SectionDivider** - Visual separator between sections
7. **Cart** - Full cart/checkout page with:
   - Status bar
   - Navigation header
   - Table selector
   - Cart items list with quantity controls
   - "Frequently Ordered with" carousel section
   - Action rows (voucher, notes)
   - Order summary (subtotal, service charge, total)
   - Continue button
   - iOS Safari address bar mockup

## Technologies

- **React** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **Manrope Font** - Google Fonts

## Styling

The app uses Tailwind CSS for all styling. Custom color variables are defined in `tailwind.config.js`:

- Surface colors (ui-background, inverted, bright)
- Foreground colors (default, inverted, subtle)
- Border colors (default, subtle)
- Interactive colors

## Usage Example

```jsx
import { Cart } from './components'

function App() {
  return <Cart />
}
```

## Customization

### Adding New Cart Items

Update the `cartItems` state in `Cart.jsx`:

```jsx
const [cartItems, setCartItems] = useState([
  {
    id: 1,
    title: 'Product Name',
    modifiers: 'Additional info',
    price: '$XX.XX',
    quantity: 1,
  },
  // ...
]);
```

### Updating Upsell Items

Modify the `upsellItems` array in `Cart.jsx` to add or update carousel items:

```jsx
const upsellItems = [
  {
    id: 1,
    name: 'Product Name',
    price: '$XX.XX',
    image: 'image-url',
    unavailable: false,
  },
  // ...
];
```

### Customizing Colors

Edit `tailwind.config.js` to change the color scheme:

```js
theme: {
  extend: {
    colors: {
      'surface': {
        'ui-background': 'white',
        // ...
      },
    },
  },
}
```

## Notes

- The app is designed as a mobile-first interface (390px width)
- Image placeholders use `https://via.placeholder.com/96` for demo purposes
- Replace with actual product images in production
- The carousel section is scrollable horizontally for upsell items
