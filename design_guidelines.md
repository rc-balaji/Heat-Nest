# Heat Nest Fast Foods - Ultra-Premium Design Guidelines

## Design Approach
**Reference-Based Luxury Restaurant Experience**: Drawing inspiration from premium food delivery platforms (Uber Eats, DoorDash) combined with luxury hotel restaurant aesthetics (Four Seasons F&B, Ritz-Carlton dining) and high-end food photography styling.

## Core Design Principles
1. **Cinematic Luxury**: Every section should feel like a premium dining experience
2. **Interactive Richness**: Abundant micro-interactions that feel intentional, not overwhelming
3. **Gold Standard**: Gold (#C9A961) as the signature accent representing quality and heat
4. **Appetite Appeal**: Food-first visual hierarchy with professional food photography

---

## Typography System

**Primary Font**: Playfair Display (serif) - for headlines, luxury feel
**Secondary Font**: Inter or Poppins - for body text, pricing, descriptions

**Hierarchy**:
- Hero Headline: 64px-72px desktop / 36px mobile, bold weight
- Section Headers: 48px desktop / 28px mobile, bold
- Menu Category Titles: 32px desktop / 24px mobile, semibold
- Menu Item Names: 18px-20px, medium weight
- Prices: 24px, bold, gold accent
- Body Text: 16px, regular weight, high contrast for readability

---

## Color Palette

**Primary Colors**:
- Royal Gold: #C9A961 (primary accent, buttons, highlights)
- Deep Brown: #2B1810 (backgrounds, headers)
- Cream/Off-White: #FFF8F0 (secondary backgrounds, cards)
- Pure White: #FFFFFF (text on dark backgrounds)

**Accent Colors**:
- Flame Red: #FF4D00 (spicy indicators, hot dish icons)
- Fresh Green: #4CAF50 (veg section theme)
- Charcoal: #1A1A1A (text on light backgrounds)

**Gradients**:
- Gold Shimmer: Linear gradient from #C9A961 to #E8D4A0
- Dark Luxury: Radial gradient from #2B1810 to #1A0F0A

---

## Layout System

**Spacing Units**: Tailwind units 4, 8, 12, 16, 24, 32 for consistent rhythm
- Section padding: py-24 desktop / py-12 mobile
- Card spacing: gap-8 desktop / gap-6 mobile
- Container max-width: max-w-7xl
- Content sections: max-w-6xl

**Grid Structures**:
- Desktop Menu: 3-column grid for food cards
- Tablet: 2-column grid
- Mobile: Single column, full-width cards

---

## Hero Section

**Layout**: Full viewport height (100vh), centered content with layered depth

**Visual Elements**:
- Large background: Cinematic food montage (multiple premium dishes arranged artistically, shallow depth of field, warm professional lighting)
- Dark gradient overlay (opacity 50-60%) for text readability
- Flame logo: Centered, 180px desktop / 120px mobile, with subtle flicker animation
- Floating smoke effect: CSS-based subtle particles rising from bottom
- Headline: "HEAT NEST FAST FOODS" in large Playfair Display
- Subheadline: "Premium Fast Food, Delivered Fresh" in lighter weight
- CTA Button: "Explore Menu" with gold background, white text, subtle glow, blurred background
- Scroll indicator: Animated down arrow with gold accent

**Animations**:
- Logo entrance: Fade in with scale (0.8→1.0)
- Smoke particles: Continuous slow rise with fade
- Background: Subtle Ken Burns effect (slow zoom)

---

## Special Offer Section

**Layout**: Ribbon-style banner spanning full width, positioned prominently after hero

**Visual Treatment**:
- Gold foil-textured background with noise pattern
- Glowing border with pulsing animation (1.5s cycle)
- Floating spark particles (8-12 particles, gentle movement)
- Large badge: "BUY 2 GET 1 FREE" in bold typography
- Grid layout: 2 columns (What to Buy / What You Get FREE)
- Each item listed with check icons
- Soft drop shadow for depth

**Dimensions**: Full-width, 400px height desktop / auto-height mobile

---

## Menu Sections

### Non-Veg Delights
**Theme**: Warm reds and golds with flame accents

**Card Design**:
- Glossy white cards with rounded corners (12px radius)
- Food image placeholder at top (16:9 ratio, professional food photography style)
- Item name in semibold, 20px
- Price display: Large gold numbers (28px) with "Full/Half" labels
- Quantity badges for finger foods
- Spicy indicator: Small flame icon for spicy items

**Hover Effects**:
- 3D card lift (translateY -8px with shadow expansion)
- Gold border glow (2px solid, soft outer glow)
- Price count-up animation on first view
- Steam effect on rice/noodle dishes (subtle rising particles)

**Grid**: 3 columns desktop, 2 tablet, 1 mobile with gap-8

### Veg Wonders
**Theme**: Fresh greens with natural tones

**Card Design**: Same structure as Non-Veg but with:
- Green accent color (#4CAF50) instead of red
- Leaf icon animation on hover
- Green glow border effect
- Lighter, fresher card backgrounds (slight green tint)

---

## Menu Item Cards - Detailed Specifications

**Card Structure**:
1. Image area: 280px height, object-fit cover
2. Content area: 32px padding
3. Item name + description
4. Price row: Flexbox with Full/Half or quantity
5. Optional spicy/veg badges

**Typography within cards**:
- Item names: 18px semibold
- Descriptions: 14px regular, muted color
- Prices: 24px bold gold
- Labels (Full/Half): 12px uppercase

**Spacing**:
- Between image and content: 0 (flush)
- Title to description: 8px
- Description to price: 16px
- Cards in grid: 32px gap

---

## Contact & Location Section

**Layout**: 2-column split desktop / stacked mobile

**Left Column - Contact Info**:
- Large phone number with click-to-call (36px, gold)
- Address with map pin icon
- Instagram handle with social icon
- Each line has icon + text layout with 16px spacing

**Right Column - Map**:
- Embedded Google Map with custom gold marker
- Dark theme map styling
- 450px height desktop / 300px mobile

**Background**: Dark brown with gold divider line between columns

**Floating WhatsApp Button**: 
- Fixed position bottom-right
- 64px circle, green (#25D366)
- White WhatsApp icon
- Gentle bounce animation
- Shadow: 0 4px 20px rgba(0,0,0,0.3)

---

## Premium UI Elements

### Dividers Between Sections
- Gold brush stroke texture (SVG or image-based)
- Torn paper edge effect (alternating top/bottom)
- Embossed flame icon centered
- Height: 60px with transparent background blending

### Buttons
**Primary (Gold)**:
- Background: #C9A961 gradient
- Text: White, 16px semibold
- Padding: 16px 48px
- Border-radius: 8px
- Glow effect: 0 0 20px rgba(201,169,97,0.4)

**Secondary (Outlined)**:
- Border: 2px solid gold
- Text: Gold, 16px semibold
- Background: Transparent
- Same padding and radius

### Price Display Component
- Large bold numbers in gold
- Smaller "₹" symbol (80% size)
- Right-aligned in cards
- Count-up animation on scroll into view

---

## Premium Cursor System

### Default State
- Small gold dot (8px diameter)
- Soft glow ring (16px outer diameter, low opacity)
- Smooth follow with 0.15s delay
- Subtle chrome reflection animation

### Hover State (over interactive elements)
- Expands to 25px circle
- Magnetic pull effect (elements shift 2-4px toward cursor)
- Golden pulse animation radiating outward
- Text slightly distorts with wave effect

### Click State
- Fire pulse burst: Two expanding golden circles
- Quick heat ripple effect (<200ms duration)
- Micro flame spark that dissolves

### Context-Aware Variants
- **Hero Section**: Flame-colored gradient trail, increased glow near CTAs
- **Menu Section**: Food icon flash on hover (chicken leg for non-veg, leaf for veg)
- **Offer Section**: Golden ticket icon cursor, shimmering borders sync

**Mobile Behavior**: Cursor system disabled, replaced with touch ripple (gold expanding circle on tap)

---

## Animations & Interactions

**Scroll Animations** (using AOS/GSAP):
- Fade up on section entry (0.6s duration)
- Stagger effect for menu cards (0.1s delay between)
- Parallax on food card images (subtle 20% movement)

**Micro-interactions**:
- Card tilt toward cursor (3D transform)
- Button magnetic growth on hover
- Icon bounce on hover (scale 1.0→1.15→1.0)
- Background flames react to cursor position
- Section dividers shimmer when cursor passes

**Loading States**:
- Preloader: Flame igniting animation → logo reveal (2s total)
- Menu items: Skeleton cards with shimmer effect before load

---

## Responsive Breakpoints

**Mobile (< 768px)**:
- Single column layout
- Reduced padding (py-12 sections)
- Stacked contact section
- Floating WhatsApp button (56px size)
- Simplified animations (no parallax)
- Compact offer ribbon (vertical layout)

**Tablet (768px - 1024px)**:
- 2-column menu grid
- Medium hero (80vh)
- Simplified cursor effects

**Desktop (> 1024px)**:
- Full animation suite
- 3-4 column layouts
- Parallax scrolling active
- Advanced cursor system
- Cinematic hero (100vh)

---

## Images

### Hero Section
**Large Hero Image**: Yes - Full viewport background
- **Description**: Cinematic food montage featuring multiple premium Heat Nest dishes (chicken rice with steam, golden noodles, crispy chicken 65, colorful veg dishes) arranged artistically on dark rustic wooden table with dramatic warm lighting, shallow depth of field creating bokeh, professional food photography style with visible flame/heat elements in background
- **Treatment**: Dark gradient overlay (50-60% opacity), subtle Ken Burns zoom effect
- **Dimensions**: 1920x1080 minimum, optimized WebP format

### Menu Item Cards (Placeholders for 11+ dishes)
- **Style**: Close-up food photography, overhead or 45-degree angle
- **Lighting**: Warm, appetizing, professional studio setup
- **Background**: Clean plates on neutral/dark surfaces
- **Aspect Ratio**: 16:9 for consistency
- **Examples needed**: Chicken Rice, Chicken Noodles, Egg Rice, Chicken 65, Chicken Lollipop, Veg Rice, Veg Noodles, Cauliflower Rice, Cauliflower Chilli, Soya 65

### Additional Visual Elements
- Flame logo: Stylized flame icon, gold/orange gradient (180px desktop)
- Food category icons: Line-art style in gold (chicken leg, leaf, bowl)
- Texture overlays: Noise pattern for luxury backgrounds (subtle, dark)

---

## Performance Considerations
- Lazy load all menu images below fold
- WebP format with JPEG fallbacks
- Preload hero image and critical fonts
- CSS & JS minification
- GPU-accelerated transforms for animations
- Debounced cursor tracking (60fps max)

---

**Final Note**: This design creates a premium, interactive experience that elevates fast food into a luxury category while maintaining usability and appetite appeal. Every animation and interaction should feel intentional, smooth, and enhance the sense of quality associated with Heat Nest Fast Foods.