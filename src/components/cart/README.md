/**
 * Cart Page README
 * Documentation for cart components
 * 
 * ## Components Structure
 * 
 * ### Server Components (RSC)
 * - `cart-header.tsx` - Simple header with logo and back button
 * - `cart-items-list.tsx` - List wrapper for cart items
 * - `cart-summary.tsx` - Order summary with totals
 * - `cart-info-banner.tsx` - Informational banners
 * - `empty-cart.tsx` - Empty state display
 * 
 * ### Client Components
 * - `cart-item-card.tsx` - Individual cart item with quantity controls
 * - `cart-coupon.tsx` - Coupon code input and application
 * - `continue-shopping-button.tsx` - Navigation button
 * 
 * ## Features
 * 
 * - ✅ Responsive design (mobile-first)
 * - ✅ Dark/Light theme support
 * - ✅ Quantity controls with stock validation
 * - ✅ Price calculation (subtotal, shipping, discount, total)
 * - ✅ Coupon/discount code system
 * - ✅ Free shipping threshold display
 * - ✅ Installment calculation
 * - ✅ Delivery information
 * - ✅ Empty cart state
 * - ✅ Stock warnings
 * - ✅ Product images with fallback
 * - ✅ Link back to product page
 * 
 * ## Mock Data
 * 
 * Cart data is defined in `/src/lib/cart-data.ts`:
 * - `mockCartItems` - Sample cart items
 * - `calculateCartSummary()` - Calculate totals
 * - `deliveryInfo` - Delivery estimates
 * - `availableCoupons` - Demo coupons
 * 
 * ## Future Enhancements
 * 
 * - [ ] Connect to real cart state management (Context/Zustand)
 * - [ ] Persist cart to localStorage/session
 * - [ ] Add wishlist functionality
 * - [ ] Implement real coupon validation
 * - [ ] Add shipping calculator by ZIP code
 * - [ ] Product recommendations
 * - [ ] Recently viewed products
 * - [ ] Save cart for later
 * - [ ] Share cart functionality
 */
