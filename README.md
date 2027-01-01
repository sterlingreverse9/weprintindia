# weprintindia

Build "weprintindia", a mobile-first custom T-shirt printing website for India where customers upload their own design. Smooth and performant on low-end Android phones.

Look: cinematic dark studio, low-key lighting (near-black background, soft rim light, saffron accent with a hint of green), bold condensed display type.

Home page:
1. Full-bleed hero: a large T-shirt lit from one side, with the giant words "WE PRINT INDIA" placed inside the scene, partly behind the shirt (type in the scene). Depth of field: blurred foreground/background particles or ink drops, sharp shirt. CTA "Upload your design".
2. Scroll-driven camera: pinned section where scrolling zooms and pans around the shirt, highlighting fabric, print and stitching.
3. Exploded view: on scroll, the shirt separates into floating labelled layers (cotton fabric, print base, your design, ink finish), then reassembles.
4. How it works (3 steps) and footer.
Use lightweight CSS 3D / layered images with Framer Motion or GSAP rather than heavy WebGL. Respect prefers-reduced-motion.

Design page: choose T-shirt color and size, upload PNG/JPG (max 10 MB), drag and resize on a front mockup with live preview, warn on low resolution, required checkbox confirming rights to the image. Order request form: name, phone, address, quantity. No online payment and no COD for now; say "We will confirm price and payment on WhatsApp before printing."

Backend: Lovable Cloud. Store orders and uploaded files privately with RLS: visitors can only submit; only an authenticated admin (role table) can view orders and download designs on /admin. Validate inputs server-side. Add refund, shipping and privacy pages. Do not invent reviews, customer counts or delivery promises.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://weprintindia.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5f15722f-95ee-4cce-81f2-c9e1c10a897b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
