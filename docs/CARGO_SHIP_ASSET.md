# Cargo ship background

Open `/previews/cargo-ship` on the local website to view the animation. The preview has pause and text visibility controls; they are separate from the asset.

The asset is a reusable React / Three.js animation, with no external images, model downloads, new dependencies, or video player. It uses the existing `three` dependency. The current homepage has not been changed.

## Embed

```tsx
import CargoShipBackground from '@/components/CargoShipBackground';

export function ShippingHero() {
  return (
    <section style={{ position: 'relative', minHeight: 640, overflow: 'hidden' }}>
      <CargoShipBackground />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Place your website copy here; add a contrast overlay as needed. */}
      </div>
    </section>
  );
}
```

Pass `paused={true}` to stop motion. Provide a visible pause control wherever the animation is used behind content. `className` and `style` can customize the wrapper. The parent must have a defined height and positioning context.

## Motion and performance

- Camera follows forward ship travel, keeping the vessel in view while water and foam pass it. Motion continues without a clip restarting.
- Three deep-water wave components use wavelength-dependent speeds. The same height function drives hull heave, pitch and roll.
- Smaller surface ripples, Fresnel highlights, a bow disturbance, diverging wake and dissipating propeller foam provide the water appearance.
- This is a stylized visual approximation, not a fluid-dynamics solver or photorealistic footage. The wake is procedural; it does not simulate hull-fluid interaction.
- Deferred loading, a 30fps draw cap, a 1.5 device-pixel-ratio cap, and offscreen / hidden-tab suspension limit background work. Actual performance depends on the device.
- Reduced-motion preference renders a still frame. Unsupported WebGL uses `/cargo-ship-poster.jpg`. GPU resources and event listeners are released on unmount.

## Files

- `components/CargoShipBackground.tsx`: reusable client component.
- `lib/cargo-ship.ts`: ship geometry, materials, water shaders and animation lifecycle.
- `public/cargo-ship-poster.jpg`: static fallback.
- `app/previews/cargo-ship/`: isolated, noindex preview.
