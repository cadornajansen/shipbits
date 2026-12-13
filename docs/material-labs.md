# Titanium lab

The Titanium lab puts examples beneath the preview and keeps settings visible as you scroll on desktop.

## What to edit

| Material | Settings and presets | Rendering | Public component | Editor |
| --- | --- | --- | --- | --- |
| Titanium | `registry/effects/titanium/titanium-settings.ts` | `registry/effects/titanium/shader.ts` | `registry/effects/titanium/titanium.tsx` | `/studio/titanium` |

Use Preview and Install at `/effects/titanium`. **Tune in Studio** opens the editor through `app/studio/[id]/page.tsx`.

- `registry/effects/shared/material-surface.tsx` handles the GPU lifecycle, live uniforms, pointer input, lazy mounting, reduced motion, and recovery.
- `components/studio/material-lab.tsx` owns settings, numeric entry, presets, render quality, and copyable component code.
- `components/studio/material-examples.tsx` supplies interactive examples and copyable markup.
- `registry/effects/shared/types.ts` defines the shared settings descriptors and conversion to shader uniforms.
- `registry/effects/shared/registry.ts` connects material IDs to their definitions.
- `registry/effects/shared/text-mask.ts` caches textures for programmatic text masks.
- `registry/effects/shared/materials.test.ts` checks settings and shader compatibility.

## Historical design review

These earlier material implementations were removed during design review.

- `app/crystal/page.tsx`
- `lib/materials/crystal.ts`
- `lib/shaders/crystal.ts`
- `components/ui/prismatic-crystal.tsx`
- `app/silk/page.tsx`
- `lib/materials/silk.ts`
- `lib/shaders/silk.ts`
- `components/ui/woven-silk.tsx`
- `components/ui/machined-titanium.tsx` (replaced by `components/ui/titanium.tsx`)

No new packages were added. Existing Glass, Liquid metal, and Distressed renderers were left intact.

## Follow one setting through the code

1. Open `registry/effects/titanium/titanium-settings.ts`. A descriptor such as `brushDirection` defines its label, numeric bounds, step, and unit. The same descriptor feeds both the slider and numeric field.
2. `MaterialLab` keeps the selected settings in React state. Inputs are checked for finite numbers and clamped to the descriptor's bounds.
3. The preview and all examples receive the same settings object. Each example keeps its own small interaction state, such as selected mode or playback state.
4. `materialUniforms` converts a setting into a GPU uniform: `brushDirection` becomes `u_brushDirection`; colors become three numeric channels; choices become numeric indexes.
5. `MaterialSurface` sends these uniforms into its existing Paper `ShaderMount`. A setting change does not create another GPU context.
6. The material's fragment shader computes the visible pixel. In Titanium, brush direction rotates the grain and its directional reflections.

A **uniform** is a value shared by all pixels in a shader draw. A **fragment shader** is the GPU program that computes each pixel's color. React owns user settings; the GPU owns the material image. Labels and interactive controls remain ordinary HTML above that image.

## Titanium finish

Titanium uses directional brushing, silver reflections, and a polished edge. The reflection is an artistic approximation informed by Filament's anisotropic material model. The host uses Paper's `ShaderMount` API. [Filament](https://google.github.io/filament/main/filament.html) · [Paper ShaderMount](https://github.com/paper-design/shaders/blob/main/_autodocs/api-reference/shader-mount.md)

## Rendering lifecycle

Shader modules load on demand. A surface mounts near the viewport, pauses when offscreen or when the document is hidden, and releases its context when distant. Its animation phase remains in a ref through renderer recreation. Settings and pointer updates use uniforms rather than React animation renders.

The canvas stays transparent until a linked shader has produced its first frames. Rendering failure exposes a quiet Retry control. There is no striped substitute material. Reduced motion stops the automatic sweep and pointer movement; manual settings still work. Touch input does not capture page scrolling.

Microscopic patterns use screen-space derivatives to soften detail that falls below pixel resolution. This prevents thin grooves and fibers from flashing as they move. Auto and High have bounded rendering resolution; thumbnails use a smaller budget and a 15 fps ceiling.

Copied examples import the components installed by the shadcn registry. The Titanium install includes the shader host, settings, shader, utilities, and Paper dependency. Example copy buttons include their surrounding HTML and local state.

## Test the result

With the local development server running, open `/studio/titanium`, select **Natural**, and change **Brush direction**. The main material and examples should change together. Scroll through the examples and check the settings stay pinned on desktop and flow normally at mobile widths.

```sh
node --experimental-strip-types --test registry/effects/shared/materials.test.ts registry/effects/glass/glass-optics.test.ts
pnpm lint
pnpm typecheck
pnpm build
```

Earlier browser checks verified live Titanium uniforms without replacing its canvas, presets/reset, pause, context-loss recovery, reduced motion, sticky desktop controls, and mobile flow without horizontal overflow. Browser automation stalled during performance measurement; a reliable frame-rate result is unavailable.

Final checks after removing Woven silk: all 20 tests passed; `pnpm lint`, `pnpm typecheck`, and `pnpm build` passed. The production route list contains neither `/silk` nor `/crystal`. No component feature work was started.
