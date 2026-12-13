# Browse glass material

Preview and install Glass at `/effects/glass`. Choose **Tune in Studio** to open the editor at `/studio/glass`. Find the rendering code in [the Glass source directory](../registry/effects/glass).

## Public preview

Drag the circular power thumb across **slide to power off**. Try a slow pull and a quick flick across the lettering. The thumb changes shape as it moves and draws toward the ends of the track. Release early to return, or drag all the way to the end and release to complete the demo. Choose **Replay** to try again. Arrow keys move the thumb, End completes the slide, and Escape returns it to the start.

Below the slider, the utility controls have local preview state. Try Wi-Fi, change the vertical brightness and volume levels, or switch on Focus or the flashlight. The gallery also lets you compare easing curves, save and undo a palette, find a downloadable Mono icon, and resize a type specimen.

The speaker button in the power preview controls interaction sounds across the Glass examples and Studio. Sound starts with a gesture. The browser synthesizes the short cues and remembers the mute choice locally. Inside Control Center, Volume and Mute adjust the feedback for that widget.

## Live lab

- `app/effects/[id]/page.tsx` supplies the Preview and Install views. `app/studio/[id]/page.tsx` loads the editor.
- `components/studio/glass-lab.tsx` owns the current `GlassSettings` object. In **Presets**, choose Original, Clear, or Frosted, or enter a name to save your own settings in this browser. Reuse a saved name to update it. The × beside a saved preset deletes it. **Reset** restores the default material.
- `components/studio/glass-controls.tsx` groups the controls under Light, Optics, and Surface. Each filled row contains a native range input. Drag anywhere on the row or use the arrow keys to update its value. React passes the same settings to the preview, examples, and generated code.
- **Copy code** exports a typed preset and example usage for the installable `GlassLink`. Refreshing opens the original material. Named presets remain available in the menu.

In Studio, choose **Clear** and use the arrow keys to place the thumb over a letter. Change **Refraction** to see how far the letter bends, then **Dispersion** to adjust the color separation at its edge.

Both previews paint the track and lettering into a 2D canvas and supply the same pixels to the [WebGL2 renderer](../registry/effects/glass/glass-renderer.ts). Each drag samples the part of the track currently under the thumb. The renderer reuses the bevel map as the thumb stretches, and the power icon stays sharp in a separate layer. Drawing stops at rest. The existing SVG or CSS material handles WebGL2 fallback.

**Copy code** exports the material settings for the installable `GlassLink`. The existing `/r/glass.json` download supplies its usual SVG and CSS implementation.

## Controls

These names follow Figma's controls, but this is a browser approximation, not Figma's proprietary renderer. Equal numbers do not imply identical optics.

| Setting          | Default     | Meaning in this implementation                                                                                                         |
| ---------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `lightAngle`     | `-45`       | Highlight direction in degrees: 0 is above, -45 is upper left, 90 is right. Range -180 to 180.                                         |
| `lightIntensity` | `80`        | Brightness of the rim, inner reflections, and surface sheen; 0–100%.                                                                   |
| `refraction`     | `80`        | Strength of curved-edge background distortion; 0–100%. Zero disables the SVG filter.                                                   |
| `depth`          | `20`        | How many CSS pixels the curved bevel extends inward. Geometry clamps it to half the smaller dimension; zero removes lens displacement. |
| `dispersion`     | `50`        | Separation of red, green, and blue samples at the bevel; 0–100%. Zero keeps their offsets identical.                                   |
| `frost`          | `4`         | Background blur radius in CSS pixels; 0–40. Text stays sharp.                                                                          |
| `splay`          | `0`         | Width and softness of the projected highlights; 0–100%.                                                                                |
| `radius`         | `22`        | Corner radius in CSS pixels. Set size with Tailwind classes on `GlassLink`.                                                            |
| `tint`           | `"#3f3f3f"` | Transmitted surface tint, as a six-digit hex color.                                                                                    |
| `fillOpacity`    | `20`        | Tint opacity, 0–100%. At 100%, the tint hides the backdrop.                                                                            |

To see the lighting change, move **Angle** from −45° to 45°, then raise **Splay** to 60% to broaden the highlight. To see refraction, position the thumb over the edge of a letter and change **Refraction** and **Dispersion** separately.

## Installed component rendering

Lab settings → `GlassLink` → normalized values → CSS material variables and optional SVG lens filter.

1. A native anchor handles navigation, keyboard focus, and the accessible name. Existing shadcn button utilities provide the interaction foundation.
2. Independent, decorative spans draw the tinted backdrop, inner bevel, and one-pixel directional rim. The label sits above all effects. CSS custom properties carry calculated values into Tailwind utilities; there is no global glass stylesheet.
3. In Chromium, `ResizeObserver` measures the anchor. A small in-memory canvas encodes a rounded-rectangle normal map: red stores horizontal displacement and green stores vertical displacement. It runs when size, radius, depth, or refraction enablement changes, not on an animation loop. Changing refraction strength, dispersion, or frost only updates SVG attributes. Maps are capped at 512 pixels on either axis.
4. `feDisplacementMap` samples the blurred background using that map. Negative scale makes the convex bevel sample inward. Three slightly different sampling distances separate RGB channels; their isolated colors are recombined. `colorInterpolationFilters="sRGB"` keeps the map's encoded midpoint consistent.
5. `useId` gives each instance its own filter ID. The observer and pending animation frame are cleaned up on unmount. The rest of the page remains a Server Component.

The formula is `sample offset = scale × (channel − 0.5)`, so maximum displacement is approximately half the SVG scale. A byte value of 128 is the nearest practical midpoint; the residual shift is under 0.04px at the default scale.

## Browser support and limitations

The CSS material renders before hydration. Current Chromium browsers get SVG backdrop refraction; Safari/iOS and Firefox deliberately keep CSS frost, tint, bevel, and rim. Their SVG backdrop support is incomplete. A successful `CSS.supports()` parse does not prove that a referenced filter actually renders. The conservative user-agent check is a compatibility guard, not a capability guarantee.

For an explicit fallback, pass `refractionMode="off"` to `GlassLink`. Real refraction and dispersion are unavailable in that mode. Keep the glass wrapper free of ancestor `opacity`, `filter`, `mask`, and `clip-path` effects: these can change which background pixels a backdrop filter can sample. The rim's mask is a sibling, not an ancestor of the backdrop layer.

The implementation models a smooth bevel and directional light, not physical ray tracing or environmental reflections. A plain backdrop cannot demonstrate all optical controls. Avoid adding an artificial rainbow to compensate. Reduced-motion preferences disable the small interaction transitions; reduced-transparency uses an opaque theme surface; forced colors retain the native label and boundary without decorative layers.

## Verification

- Run `pnpm dev`, open `/effects/glass`, then use Tab and Enter to follow **Tune in Studio** to `/studio/glass`. Check the layout at 390px wide.
- Run `node --experimental-strip-types --test registry/effects/glass/glass-optics.test.ts` to check settings limits, neutral pixels, mirrored normals, depth, map bounds, and square corners.
- `pnpm lint`, `pnpm typecheck`, `pnpm build`.
- In `/studio/glass`, choose Clear and position the thumb over the text. Compare Refraction and Dispersion at 0 and 100. Check Reset settings, Generated code, Copy code, keyboard sliders, and mobile scrolling.

## Research

The public examples use the reference gallery’s pattern of demonstrating one interaction per control. Shipbits supplies its own artwork, motion, sound, and rendering. [Liquid Glass UI component gallery](https://liquidglass.onemorethink.dev/docs)

- [Figma: Glass controls and export limitations](https://help.figma.com/hc/en-us/articles/360041488473-Apply-effects-to-layers): definitions of the seven controls; Glass does not export as SVG.
- [Figma support: Glass has no direct CSS counterpart](https://forum.figma.com/ask-the-community-7/css-properties-for-glass-effect-58653): Dev Mode does not generate the full Glass effect.
- [MDN: backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter): transparency, URL filters, and backdrop-root behavior.
- [MDN: feDisplacementMap](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap): channel math and color interpolation.
- [Filter Effects Level 2](https://drafts.csswg.org/filter-effects-2/): backdrop sampling and clipping model.
- [WebKit SVG backdrop issue](https://bugs.webkit.org/show_bug.cgi?id=245510) and [Mozilla SVG backdrop issue](https://bugzilla.mozilla.org/show_bug.cgi?id=1808785): reason for the conservative CSS fallback.
- [WebKit: backdrop-filter rendering costs](https://webkit.org/blog/3632/introducing-backdrop-filters/): reason to keep filters local and avoid continuous regeneration.

Research checked October 15, 2026. The source Figma node is `11:138` in the ICONS file; its exact effect values were read through the Figma API. Those values seed the preset, while the browser renderer supplies its own mapping.
