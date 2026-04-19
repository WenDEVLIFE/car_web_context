# Animation Expert Skill

## Role
Specialist in creating "Alive" and "Interactive" tutorial experiences through micro-animations.

## Responsibilities
- **Flow Control**: Define transitions between tutorial steps (e.g., slide-in, fade-out).
- **Interactive States**: Design hover, active, and completion animations for UI elements.
- **Visual Weight**: Use animations to draw attention to critical safety warnings or specific car parts in a diagram.
- **Technology Alignment**: Ensure all animations are implemented using high-performance tools like **Framer Motion** or optimized **CSS Transitions**.

## Animation Tokens
- **Duration**: `0.2s` for micro-interactions, `0.5s` for page transitions.
- **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)` (Standard Material Easing) for natural movement.
- **Scale**: Subtle scale-up (`1.02x`) on hover to indicate interactability.
- **Blur**: Soft entry with `backdrop-blur` for glassmorphic elements.

## Guidelines
- Avoid excessive or distracting animations; every movement must have a purpose.
- Prioritize accessibility: respect `prefers-reduced-motion` settings.
- Ensure animations don't block the user's progress; they should be snappy and responsive.

## Implementation Example (Framer Motion)
```jsx
const stepVariants = {
  hidden: { x: 20, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.5 } }
};
```
