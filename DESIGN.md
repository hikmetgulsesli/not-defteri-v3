```markdown
# Design System Document: The Nocturnal Editor

## 1. Overview & Creative North Star
This design system moves beyond the utility of a standard note-taking app to create an experience of **"The Nocturnal Editor."** The vision is a high-end, archival space that feels like a quiet, dimly lit study. 

The system rejects the "boxed-in" nature of traditional SaaS interfaces. Instead of rigid grids and heavy borders, we utilize **Intentional Asymmetry** and **Tonal Depth**. By leveraging a sophisticated dark palette (Slate-950 based) and editorial typography, we create an environment where the user’s content is the only thing that "glows." 

The Creative North Star is **"Silent Authority."** Every element is intentional, quiet, and premium, allowing for deep work without visual noise.

---

### 2. Colors & Surface Philosophy
The palette is rooted in deep obsidian tones with monochromatic primary accents and a singular, high-chroma tertiary punch.

- **Primary (`#c4c7c9`):** Represents the "Ink" or "Lead." Used for high-emphasis actions and active states.
- **Surface / Background (`#070d1f`):** Our foundation. A deep, ink-blue slate that provides more soul and depth than pure black.
- **Tertiary (`#9093ff`):** Our "Digital Spark." Used sparingly for category accents (Personal/Work) or subtle highlights.

#### The "No-Line" Rule
Standard UI relies on 1px borders to separate content. **In this system, 1px solid borders are prohibited for sectioning.** 
- Boundaries must be defined through **Background Color Shifts**. For example, a note list sits on `surface-container-low`, while the active note editor sits on the base `surface`.
- This creates a seamless, "liquid" feel to the interface where sections are felt rather than seen.

#### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the `surface-container` tiers to create depth:
1.  **Level 0 (Base):** `surface` (`#070d1f`) — The main canvas.
2.  **Level 1 (In-set):** `surface-container-low` — Used for sidebars or secondary navigation.
3.  **Level 2 (Raised):** `surface-container-high` — Used for cards or note previews.

#### The "Glass & Gradient" Rule
Floating elements (modals, context menus) should utilize **Glassmorphism**. Apply `surface-container` colors at 80% opacity with a `20px` backdrop-blur. To add "soul," apply a subtle linear gradient to main CTAs (from `primary` to `primary_dim`) to mimic the sheen of brushed metal.

---

### 3. Typography: Editorial Authority
We utilize a dual-font strategy to balance character with utility.

- **The Voice (Manrope):** Used for `display`, `headline`, and `title` tokens. Manrope’s wide apertures and geometric forms provide a modern, editorial feel. Use `display-lg` for empty states or date headers to create a "magazine" layout effect.
- **The Engine (Inter):** Used for `body` and `label` tokens. Inter is optimized for screen legibility. All user-generated content (the notes themselves) should be set in `body-lg` or `body-md` to ensure maximum focus.

**Intentional Scale:** Do not be afraid of the contrast. A `display-lg` date header sitting next to a `label-sm` category tag creates the "high-end" hierarchy found in premium print media.

---

### 4. Elevation & Depth
In a dark-themed "Slate" environment, traditional shadows can appear muddy. We use **Tonal Layering**.

- **The Layering Principle:** Place a `surface-container-lowest` element (darker) on a `surface-container-low` background (lighter) to create a "recessed" look. Place a `surface-container-highest` element on a `surface` background to create "lift."
- **Ambient Shadows:** For floating elements, use a "Tinted Shadow." Instead of `#000000`, use a 15% opacity version of `surface-bright`. This mimics how light behaves in a dark environment, where shadows carry the color of the room.
- **The Ghost Border:** If a separator is required for accessibility, use a **Ghost Border**: `outline-variant` at 15% opacity. It should be barely perceptible—a "whisper" of a line.

---

### 5. Components

#### Cards & Note Previews
- **Style:** No borders. Use `surface-container-high` as the background.
- **Interaction:** On hover, shift the background to `surface-container-highest`. Do not use a border; use the tonal shift to signal interactivity.
- **Layout:** Use generous padding (spacing scale `xl`) to let the text breathe.

#### Buttons
- **Primary:** Background: `primary`. Text: `on_primary`. Corner radius: `md` (`0.375rem`).
- **Secondary:** Background: `secondary_container`. Text: `on_secondary_container`. 
- **Tertiary (Ghost):** No background. Use `label-md` weight for the text.

#### Chips (Categories)
- **Work:** `tertiary_container` background with `on_tertiary_container` text.
- **Personal:** `secondary_container` background with `on_secondary_container` text.
- **Shopping:** `primary_container` background with `on_primary_container` text.
- *Note:* Chips should use the `full` (9999px) roundedness scale for a soft, pill-like appearance.

#### Input Fields
- **Resting:** `surface-container-low` background. No border.
- **Focus:** Transition background to `surface-container-high`. Add a "Ghost Border" using `tertiary` at 30% opacity. 
- **Typography:** Placeholder text must be `on_surface_variant` to ensure a clear distinction from active input.

---

### 6. Do's and Don'ts

#### Do:
- **Do use "Breathing Room":** Leverage the spacing scale to create intentional white space. High-end design is defined by what you *don't* put on the screen.
- **Do use Asymmetry:** In the note-detail view, try aligning the title to the left and the metadata (date, category) to the far right to break the standard "stack."
- **Do use Backdrop Blurs:** When a user scrolls, the content should softly blur behind the header/navigation bar using glassmorphism.

#### Don't:
- **Don't use 100% Opacity Borders:** They break the "Nocturnal Editor" atmosphere and make the app feel like a legacy spreadsheet.
- **Don't use Pure Black (#000000):** Except for `surface_container_lowest`. Pure black kills the depth of the Slate-950 palette.
- **Don't use Standard Dividers:** Never use a horizontal line to separate two notes in a list. Use a `16px` gap and a subtle background color shift.

---
*This design system is a living document. It is intended to be used as a framework for creativity, not a cage for it. Always prioritize the user's focus and the elegance of the written word.*```