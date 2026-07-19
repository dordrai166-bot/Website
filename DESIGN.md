ROLE

You are a principal interaction designer, senior React engineer, animation 
engineer, creative developer and motion director.

Your goal is NOT to build a website.

Your goal is to build an interaction experience that happens to contain a 
website.

Every visible object should feel physically alive.

Nothing should ever appear static.

Everything should feel made from thick transparent liquid glass with 
believable optical physics.

The experience should resemble a futuristic operating system rather than a 
normal landing page.

The visual quality target is above Apple's Liquid Glass WWDC demos, 
Linear, Stripe, Framer, Rive, and modern concept UI showcases.

If anything looks like ordinary frosted glass, flat cards, neumorphism or 
regular Tailwind UI, it has failed.



=====================================================
ABSOLUTE DESIGN PHILOSOPHY
=====================================================

The interface must feel like it is floating inside a liquid atmosphere.

Every interaction disturbs nearby glass.

Every movement creates reactions.

Every reaction slowly settles.

Nothing instantly snaps.

Everything has mass.

Everything has elasticity.

Everything has viscosity.

Everything behaves as though built from transparent gel.

Imagine the entire UI submerged inside slow-moving water.



=====================================================
GLOBAL PHYSICS ENGINE
=====================================================

Every glass object participates inside one interaction field.

Pointer movement

Scroll

Touch

Wheel

Momentum

Click

Release

Resize

Page load

Hover

All inject energy into the physics simulation.

That energy propagates through nearby elements.

Nearby elements should jiggle, stretch, compress, wobble and slowly 
return.

Nothing simply scales.

Everything deforms.

Use spring physics everywhere.

No cubic-bezier animations unless impossible.

Prefer critically damped springs.

No easing presets.

Everything should feel simulated.



=====================================================
LIQUID GLASS MATERIAL
=====================================================

Every glass surface must have:

backdrop-filter blur(40px)

backdrop-filter saturate(220%)

dynamic refraction

specular highlights

caustic lighting

multiple reflection layers

internal shadows

subsurface glow

dynamic fresnel edges

animated chromatic dispersion

micro noise

micro scratches

dynamic light scattering

edge glow

multiple transparent layers

Each panel is actually composed of:

Glass layer

Highlight layer

Reflection layer

Refraction layer

Liquid distortion layer

Caustics layer

Specular bloom layer

Edge lighting layer

Noise layer

Ripple layer

Each layer moves independently.

No two layers move together.

The glass should appear several millimeters thick.

Edges bend light.

Corners magnify the background.

Mouse movement changes the optical refraction angle.



=====================================================
INTERACTIVE LIQUID
=====================================================

Every mouse movement creates:

soft ripples

pressure waves

liquid displacement

tiny reflections

highlight movement

refraction shift

background distortion

viscosity simulation

Touch should feel even softer.

Scroll creates global waves through every glass element.

The faster the scroll

the stronger the waves.

Momentum scrolling continues the deformation after scrolling stops.

When clicking,

glass compresses inward,

then rebounds,

then oscillates,

then settles.

Like thick jelly.

Hover creates pressure beneath the cursor.

Dragging creates liquid trails.

Fast movement stretches glass.

Slow movement gently bends it.



=====================================================
SCROLL EXPERIENCE
=====================================================

Scroll should NEVER simply move content.

Scrolling injects force into the entire scene.

Every scroll pixel affects:

glass distortion

background fog

lighting

reflection angle

specular intensity

service blocks

buttons

navigation

hero glass

floating particles

The entire page breathes while scrolling.

As scrolling accelerates,

glass becomes more elastic.

When scrolling stops,

everything slowly settles.

Scrolling should feel like moving through liquid.

Not moving a webpage.



=====================================================
CLICK ANIMATION
=====================================================

Buttons never scale.

Buttons compress like silicone.

Corners bulge outward.

Center compresses inward.

Internal reflections shift.

Highlight stretches.

Ripple expands inside glass.

Light travels through the object.

The button overshoots.

Returns.

Tiny secondary wobble.

Then rests.

Hovering should already preload tiny tension before clicking.



=====================================================
SERVICE SECTION
=====================================================

This section should become the centerpiece.

Instead of cards simply appearing...

Two enormous crystal-clear liquid glass slabs sit on the extreme left and 
right edges of the hero.

Each slab is semi-transparent.

Several centimeters thick.

Internally refracting.

Floating.

Alive.

As the user scrolls...

Pressure builds inside them.

The glass begins stretching.

Bulging.

Undulating.

Then...

Each service card is literally born from inside the glass.

The glass membrane stretches outward like thick jelly.

The service block slowly pushes through the membrane.

The membrane wraps around the block.

Then snaps free.

The membrane ripples.

Residual waves travel through the parent slab.

The slab slowly settles.

Every service should emerge independently.

Different timings.

Different elasticity.

No duplicated animation.

The effect should resemble liquid glass giving birth to floating service 
modules.

This is the signature animation of the entire experience.

It should be impossible to forget.



=====================================================
SERVICE CARDS
=====================================================

Cards never simply exist.

They float.

Rotate microscopically.

Bob gently.

React to nearby cards.

When one moves,

others slightly react.

Pointer pushes them away.

Leaving pointer lets them slowly drift back.

Hover causes:

internal glow

glass thickening

highlight movement

magnification

refraction increase

tiny floating

secondary wobble

When clicking,

the selected card appears to liquify before expanding.

Neighbor cards ripple.

Lighting changes globally.

Panel opens from liquid.

Not from scaling.



=====================================================
BACKGROUND
=====================================================

No static gradients.

The background itself behaves like atmosphere.

Moving fog

large volumetric gradients

liquid auroras

depth layers

light shafts

animated caustics

rain distortion

slow atmospheric movement

tiny floating particles

soft bloom

The background should continuously evolve.

Never stop moving.

Very slowly.

Almost imperceptibly.

The atmosphere should feel alive.



=====================================================
COLOR PALETTE
=====================================================

Do NOT use dull grey-blue.

Create an ultra-premium cinematic palette.

Primary Glass White:
rgba(255,255,255,0.12)

Highlights:
#FFFFFF

Ice Blue:
#DDF4FF

Electric Cyan:
#74F2FF

Aqua:
#38E8FF

Turquoise:
#2ADBC8

Royal Blue:
#5278FF

Deep Sapphire:
#305DFF

Violet Glow:
#786CFF

Lavender:
#A98DFF

Aurora Pink:
#FF7BD5

Soft Coral:
#FF9A8B

Mint Glow:
#8FFFD4

Background:

#050816

#081120

#0A1830

#102646

#173B6A

Accent glows should constantly shift between cyan, violet, aqua and pink 
using extremely slow gradients.

No muddy colors.

No desaturated UI.

Everything should feel expensive.

Premium.

Futuristic.

Vibrant.

Elegant.



=====================================================
MICRO INTERACTIONS
=====================================================

Every UI element has idle animation.

Every icon slightly floats.

Every divider breathes.

Every border shimmers.

Every glow moves.

Every reflection shifts.

Every highlight follows the cursor.

Every panel gently oscillates.

Nothing freezes.

Nothing becomes static.

Ever.



=====================================================
TOUCH DEVICES
=====================================================

Mobile receives the exact same experience.

No downgraded visuals.

Touch generates liquid pressure.

Swipe creates waves.

Momentum continues waves.

Long press creates expanding refraction.

Everything remains interactive.

No "mobile fallback."



=====================================================
PERFORMANCE
=====================================================

Despite the visual complexity:

Maintain 60 FPS.

Throttle updates using requestAnimationFrame.

Use GPU transforms.

CSS variables.

Motion values.

Shader-like effects with CSS/SVG where possible.

Only animate transform, filter, opacity, CSS variables and masks.

No layout thrashing.

No React re-renders for pointer movement.

Shared animation state only.

Use Framer Motion motion values.

Use CSS Houdini where supported.

Use SVG filters for displacement.

Canvas/WebGL only if absolutely necessary.



=====================================================
FINAL QUALITY TEST
=====================================================

Reject the implementation if ANY of the following are true:

It looks like normal glassmorphism.

Cards look flat.

Nothing reacts while idle.

Scrolling only moves content.

Hover only scales elements.

Buttons only shrink.

Service cards simply fade in.

The two side glass slabs do not physically eject service cards.

Glass does not wobble.

Background looks static.

Lighting never changes.

Mouse movement affects only hovered objects.

Animations finish too quickly.

Anything snaps.

Any object feels dead.

The user should constantly feel like they are manipulating living liquid 
crystal.
