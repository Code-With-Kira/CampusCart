# CampusCart --- Design System

## 1. Design Direction

**Design direction:** Modern Institutional Commerce --- Emerald Minimal\
**Brand:** CampusCart\
**Slogan:** *Your Campus. Your Essentials. One Cart.*

CampusCart uses a professional, clean, modern, and practical visual
language. The interface should feel trustworthy and approachable without
becoming overly playful or promotional.

The design uses a light-first content experience, dark emerald
navigation, white surfaces, and restrained gold accents.

## 2. Brand Identity

-   Use an independent shopping-inspired symbol and CampusCart wordmark.
-   Provide primary, horizontal, compact, and monochrome logo variations
    when assets are created.
-   Do not recreate, modify, or incorporate the official CSU seal into
    the CampusCart logo.
-   Do not imply official university ownership, endorsement, or
    operation.
-   Keep the brand recognizable at small sizes.

### Brand voice

Use clear, professional, student-friendly language.

Prefer concise messages such as: - "Welcome to CampusCart." - "Your cart
is currently empty." - "Review your order before continuing." - "This
product is currently unavailable."

Avoid excessive slang, emoji, exaggerated claims, and misleading
transaction messages. Clearly label simulated checkout and payment
actions.

## 3. Color Tokens

### 3.1 Official CSU-inspired brand palette

  -----------------------------------------------------------------------
  Token                   Value                   Intended use
  ----------------------- ----------------------- -----------------------
  `brand.emerald`         `#003300`               Primary navigation,
                                                  primary actions, brand
                                                  foundation

  `brand.green`           `#009900`               Accents, active
                                                  indicators, selected
                                                  states

  `brand.gold`            `#F9DC07`               Restrained promotional
                                                  highlights

  `brand.orange`          `#FF9900`               Limited notices and
                                                  attention indicators

  `brand.white`           `#FFFFFF`               Main content surfaces

  `brand.gray`            `#4D4D4D`               Secondary text and
                                                  supporting elements
  -----------------------------------------------------------------------

### 3.2 Neutral interface palette

  Token                    Value       Intended use
  ------------------------ ----------- ------------------------
  `color.background`       `#F7F8F7`   Application background
  `color.surface`          `#FFFFFF`   Cards and panels
  `color.surface-subtle`   `#F1F3F1`   Secondary surfaces
  `color.border`           `#E5E7E5`   Borders and dividers
  `color.text-primary`     `#1F2937`   Main text
  `color.text-secondary`   `#4D4D4D`   Supporting text
  `color.text-muted`       `#6B7280`   Muted labels
  `color.disabled`         `#9CA3AF`   Disabled controls

### 3.3 Semantic colors

  Token             Value       Meaning
  ----------------- ----------- ------------------------------
  `color.success`   `#15803D`   Successful action
  `color.warning`   `#B45309`   Caution or pending attention
  `color.error`     `#DC2626`   Error or destructive state
  `color.info`      `#2563EB`   Informational state

Semantic colors must be paired with text, icons, or other indicators.
Never communicate status through color alone.

### 3.4 Contrast guidance

-   Target WCAG 2.2 AA.
-   Normal text contrast: at least 4.5:1.
-   Large text contrast: at least 3:1.
-   Do not assume bright green, gold, or orange is suitable for small
    white text.
-   Use dark emerald or another verified high-contrast
    foreground/background combination for primary actions.
-   Test actual component combinations rather than relying on palette
    names.

## 4. Typography

**Primary typeface:** Manrope.

Use a consistent typographic hierarchy.

  Token              Size   Weight Use
  ---------------- ------ -------- -----------------------------
  `type.display`     40px      700 Major homepage heading
  `type.h1`          32px      700 Page title
  `type.h2`          24px      700 Section title
  `type.h3`          20px      600 Subsection
  `type.h4`          18px      600 Card heading
  `type.body-lg`     16px      400 Prominent body text
  `type.body`        14px      400 Standard text
  `type.small`       13px      400 Supporting text
  `type.caption`     12px      500 Metadata and compact labels

Guidelines: - Use sentence case for labels and headings. - Use
comfortable line height. - Avoid excessive bold text. - Make prices
visually prominent. - Use tabular numerals for prices, quantities, and
metrics where appropriate. - Ensure text remains readable at mobile
sizes.

Load Manrope using a method compatible with the approved project setup.
Do not add an unnecessary font framework.

## 5. Spacing

Use a 4px-based spacing scale.

  Token          Value
  ------------ -------
  `space.1`        4px
  `space.2`        8px
  `space.3`       12px
  `space.4`       16px
  `space.5`       20px
  `space.6`       24px
  `space.8`       32px
  `space.10`      40px
  `space.12`      48px
  `space.16`      64px

Guidelines: - Standard card padding: 20--24px. - Form field spacing:
16px. - Page section spacing: 32--48px. - Desktop horizontal page
padding: approximately 32px. - Mobile horizontal page padding:
approximately 16px.

## 6. Radius and Borders

  Token              Value Use
  --------------- -------- -------------------------------
  `radius.sm`          4px Compact controls
  `radius.md`          8px Inputs and buttons
  `radius.lg`         12px Standard cards
  `radius.xl`         16px Featured sections
  `radius.2xl`        20px Large promotional panels
  `radius.full`     9999px Pills and circular indicators

Use 12px as the standard card radius and 8px for most buttons and input
fields. Borders should provide most component separation.

## 7. Elevation and Shadows

  Token           Shadow                           Use
  --------------- -------------------------------- ------------------------
  `shadow.none`   `none`                           Flat sections
  `shadow.sm`     `0 1px 2px rgba(0,0,0,0.05)`     Subtle card separation
  `shadow.md`     `0 4px 12px rgba(0,0,0,0.06)`    Floating cards
  `shadow.lg`     `0 12px 28px rgba(0,0,0,0.10)`   Dialogs and overlays

Use shadows sparingly. Avoid applying strong shadows to every product
card.

## 8. Layout and Breakpoints

  Range              Layout guidance
  ------------------ -------------------------------------------------------
  Below 640px        Mobile-first, compact navigation, single-column forms
  640--1023px        Tablet layouts, adaptive grids
  1024--1279px       Desktop navigation and structured content
  1280px and above   Expanded layouts with controlled content width

-   Maximum content width: 1440px.
-   Administrator sidebar: approximately 256px expanded and 80px
    compact.
-   Top navigation: approximately 68--72px.
-   Product grid gap: approximately 20--24px.
-   Use fluid widths within a controlled maximum width.
-   Avoid horizontal overflow.

## 9. Navigation

### Customer

Use a top navigation pattern with: - Brand. - Primary shopping links. -
Product search. - Cart access. - Account access.

On mobile, use an adaptive compact navigation pattern. Keep essential
shopping actions easy to reach.

### Administrator

Use a sidebar pattern with: - Brand. - Dashboard. - Product
management. - Category management. - Inventory display. - Order
management. - Payment records. - Account controls.

Only include navigation destinations that correspond to approved
functionality.

## 10. Component Principles

### Buttons

-   Primary: dark emerald background with verified readable foreground.
-   Secondary: neutral surface with clear border.
-   Outline: transparent or white surface with visible border.
-   Destructive: semantic error treatment.
-   Include hover, focus, active, disabled, and loading states.

### Inputs

-   Always provide an associated label.
-   Show required and invalid states clearly.
-   Provide concise helper and error text.
-   Preserve keyboard accessibility.

### Cards

-   Use white surfaces, restrained borders, and consistent spacing.
-   Keep content hierarchy clear.
-   Avoid unnecessary decoration.

### Product cards

-   Show product image, product name, price, availability, and relevant
    action.
-   Do not invent product fields.
-   Keep card heights and actions consistent within a grid.

### Tables

-   Use clear column headings.
-   Keep row actions discoverable.
-   Provide empty and loading states.
-   Adapt for narrow screens using a suitable responsive treatment.

### Dialogs

-   Provide a clear title and purpose.
-   Support keyboard focus and dismissal behavior.
-   Use confirmation for destructive actions.

### Notifications

-   Use concise messages and meaningful icons or labels.
-   Do not rely on color alone.
-   Avoid interrupting users for nonessential information.

## 11. Motion and Scrolling

  Token                 Duration Use
  ------------------- ---------- ---------------------------------
  `motion.fast`            150ms Hover and button feedback
  `motion.normal`          200ms Dropdowns and small transitions
  `motion.moderate`        300ms Panels and menus
  `motion.slow`            400ms Larger transitions

Guidelines: - Use subtle transitions. - Avoid unnecessary bouncing and
exaggerated motion. - Respect `prefers-reduced-motion`. - Do not delay
essential actions with animation. - Use natural scrolling. - Hide
scrollbars only when appropriate. - Never disable scrolling merely to
remove the scrollbar. - Preserve keyboard, touch, mouse-wheel, and
trackpad scrolling. - Avoid unnecessary nested scroll containers.

## 12. Accessibility

Target WCAG 2.2 AA.

-   Semantic HTML.
-   Keyboard-accessible controls.
-   Visible focus indicators.
-   Accessible names and labels.
-   Sufficient contrast.
-   Error messages that explain corrective action.
-   Status information that does not rely on color alone.
-   Reduced-motion support.
-   Practical touch target sizes, generally at least 44 × 44 CSS pixels
    where feasible.

## 13. Design-System Governance

-   Centralize tokens instead of repeating arbitrary values.
-   Reuse shared components.
-   Keep customer and administrator visual patterns consistent.
-   Do not introduce new brand colors without approval.
-   Do not introduce components that imply out-of-scope business
    functionality.
-   Keep design decisions subordinate to the approved ERD and
    requirements.
