# Design Guidelines: Premium Enthusiast Car Listing Platform

## Design Approach
**Reference-Based Design** inspired by Bring a Trailer's premium presentation combined with CarGurus' filtering sophistication. Focus on visual impact through high-quality automotive photography, clean information hierarchy, and precision in detail presentation that appeals to car enthusiasts.

## Typography System
- **Primary Font**: Montserrat (headings, labels, emphasis)
  - H1: 2.5rem/700 weight
  - H2: 2rem/600 weight
  - H3: 1.5rem/600 weight
  - Filters/Labels: 0.875rem/600 weight uppercase
- **Secondary Font**: Open Sans (body text, descriptions)
  - Body: 1rem/400 weight
  - Small text: 0.875rem/400 weight
  - Line height: 1.6 for readability

## Color Application
- **Primary #1A1A1A**: Headers, navigation, footer backgrounds
- **Secondary #DC143C**: CTAs, active states, featured badges, price highlights
- **Accent #FFD700**: Premium listings badges, special features icons
- **Background #F8F8F8**: Page background, filter sidebar
- **Text #333333**: All body text
- **Card Background #FFFFFF**: Listing cards, detail pages, modals

## Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, and 8 for consistency
- Container: max-w-7xl with px-4 md:px-6 lg:px-8
- Section padding: py-8 md:py-12
- Card padding: p-6
- Grid gaps: gap-6 for listing grids

## Core Components

### Navigation Bar
- Fixed header with #1A1A1A background
- Logo left, search bar center (max-w-xl), user actions right
- Height: 72px with shadow-sm
- Search bar: white with subtle border, magnifying glass icon

### Listing Grid Layout
- 3-column grid on desktop (lg:grid-cols-3), 2-column tablet (md:grid-cols-2), single mobile
- Card structure: Image (aspect-ratio 4:3), title, key specs row, price
- Hover: Subtle lift (shadow-lg transform translate-y-[-4px])
- Badge overlays: "Featured" in #DC143C, "Premium" in #FFD700

### Filter Sidebar
- Sticky sidebar on desktop (lg:w-80), collapsible drawer mobile
- Background: #F8F8F8 with white filter sections (p-4 each)
- Filter groups: Make/Model dropdown, Year range sliders, Price range, Mileage, Transmission
- Model-specific filters appear dynamically (checkboxes for packages/options)
- Apply button: #DC143C with white text, full width
- Clear filters link in subtle #333333

### Car Detail Page
- Hero image carousel: Full-width, aspect-ratio 16:9, thumbnail strip below
- Two-column layout: Left (images + description), Right (specs card + action buttons)
- Specs card: White background, organized sections with dividers
- Feature list: Checkmarks in #DC143C for included options
- Contact/Inquire button: #DC143C, blurred background when over images

### Grid Cards
- White background with 1px border (#E5E5E5)
- Image fills top portion, no padding
- Content section (p-6): Car title (Montserrat 600), year/mileage/transmission in small text
- Price: Large (1.5rem), bold, #DC143C
- "View Details" link in #333333 with arrow icon

## Images

### Hero Section
Large hero image (full-width, 60vh height) showcasing premium automotive photography - sleek sports car in dramatic lighting. Overlay with search bar and headline: "Find Your Dream Enthusiast Vehicle" (white text, semi-transparent #1A1A1A backdrop with blur for readability).

### Listing Cards
Each card features a high-quality car photograph (exterior shot, 3/4 angle preferred). Images should be crisp, professionally photographed, showing the vehicle's best features.

### Detail Page Gallery
Primary carousel with 8-12 images showing: exterior angles, interior details, engine bay, special features, undercarriage (for enthusiasts). Thumbnail strip navigation below main image.

## Interactions
- Minimal animations: Smooth hover states (200ms ease-in-out)
- Filter changes: Instant results update without page reload
- Image carousels: Smooth transitions, no autoplay
- Sticky filters on scroll for easy access

## Responsive Behavior
- Desktop (lg+): Sidebar + 3-column grid
- Tablet (md): Collapsible filters + 2-column grid  
- Mobile: Bottom sheet filters + single column, touch-optimized controls

## Premium Details
- Gold accent badges for rare/special listings
- Verified seller checkmarks
- Auction-style countdown timers (if applicable)
- "Recently viewed" sticky footer bar
- Comparison tool for side-by-side specs (3-4 cars max)