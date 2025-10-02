# JYZE.AI Landing Page Design Guidelines

## Design Approach
**Reference-Based Recreation**: Exact recreation of existing JYZE.AI landing page with dark theme and modern SaaS aesthetic, targeting delivery automation market.

## Core Design Elements

### A. Color Palette

**Dark Mode Primary Colors:**
- Background: 15 8% 8% (deep charcoal)
- Surface: 220 13% 13% (dark slate)
- Primary Blue: 217 91% 60% (#3B82F6)
- Accent Red: 0 84% 60% (for problem indicators)
- Text Primary: 0 0% 98%
- Text Secondary: 240 5% 65%

### B. Typography

**Font Stack:**
- Primary: 'Inter', sans-serif (Google Fonts)
- Headings: 700-800 weight
- Body: 400-500 weight
- Hero H1: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-bold
- Body Text: text-base to text-lg
- Feature Cards: text-xl, font-semibold

### C. Layout System

**Spacing Primitives:** p-4, p-6, p-8, py-12, py-16, py-20, py-24
**Container:** max-w-7xl mx-auto px-4
**Sections:** py-20 for desktop, py-12 for mobile

### D. Component Library

**Hero Section:**
- Full-width dark gradient background
- Centered content with logo at top
- Large headline: "Sua Operação de Delivery no Piloto Automático"
- Subheadline explaining WhatsApp automation
- Primary CTA button (blue, rounded-lg, px-8 py-4)
- Optional hero image showing interface or automation concept

**Problem Section:**
- 3-column grid (single column mobile)
- Red accent icons/indicators
- Cards: "Pedidos Perdidos no WhatsApp", "Erros na Cozinha", "Clientes sem Resposta"
- Dark surface cards with hover effects

**Features Section - "JYZE.AI: A Ordem Chegou":**
- Split layout: Left side shows interface demo/mockup, right side has 3 stacked feature cards
- Feature cards with icons, titles, descriptions
- Cards: "Organização Total", "Automação Inteligente", "Mais Lucro"
- Blue accent borders/highlights

**Functionality Grid:**
- 6 cards in 2-row, 3-column grid (responsive)
- Icons for each: Gestão Automática, Impressão Inteligente, Assistente IA, Análise Visual, Histórico de Clientes, Cardápio Digital
- Dark surface with blue icon accents

**Business Types Section:**
- 6 icon cards showcasing: Pizzaria, Hamburgueria, Açaiteria, Restaurante, Lanchonete, Delivery em Geral
- Circular or rounded square icons
- Equal spacing, centered layout

**Benefits Summary:**
- 2-column list layout
- 10 key benefits with checkmark icons
- Blue checkmarks, clean typography

**Final CTA Section:**
- Bold headline: "Assuma o Controle Total do Seu Negócio Agora"
- Large WhatsApp button (green accent: 142 71% 45%)
- Phone number or contact info visible

**Footer:**
- JYZE.AI logo (left)
- "por Eric Rodrigues" credit (right or center)
- Minimal, clean design

### E. Component Styling Details

**Cards:**
- Background: 220 13% 13%
- Border: 1px solid rgba(255, 255, 255, 0.1)
- Border-radius: 0.75rem to 1rem
- Padding: p-6 to p-8
- Hover: subtle scale or border-color transition

**Buttons:**
- Primary: bg-blue-600 hover:bg-blue-700, rounded-lg, font-semibold
- WhatsApp: bg-green-600 hover:bg-green-700
- Shadow: shadow-lg on hover

**Icons:**
- Size: w-12 h-12 to w-16 h-16
- Color: text-blue-500 or text-red-500 based on context
- Use Heroicons or Font Awesome via CDN

## Images

**Hero Section Image:**
- Show WhatsApp interface mockup or automation dashboard
- Floating/elevated device mockup with subtle shadow
- Positioned right side or center-bottom of hero

**Interface Demo:**
- Screenshot/mockup of JYZE.AI dashboard in "A Ordem Chegou" section
- Show chat interface, order management, or automation features
- Apply subtle shadow and border for polish

**Business Type Icons:**
- Simple, clean icons representing each business category
- Consistent style (line icons or filled)
- Blue or white color scheme

## Key Design Principles

1. **Contrast & Hierarchy:** Strong contrast between dark backgrounds and bright blue CTAs
2. **Whitespace:** Generous py-20 section spacing for breathing room
3. **Consistency:** Repeated card pattern with same styling throughout
4. **Focus:** Blue draws eye to key actions and features
5. **Trust:** Professional dark theme appeals to business owners
6. **Clarity:** Clear value propositions in every section

## Mobile Responsiveness

- Single column layouts on mobile
- Larger touch targets (min 44px height)
- Adjusted text sizes (text-4xl → text-3xl for headers)
- Stack all grid layouts vertically
- Maintain readable line lengths (max-w-prose for text blocks)