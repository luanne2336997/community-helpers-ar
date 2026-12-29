# Little Explorers AR — Community Helpers

A mobile-first, browser-based AR photo game for kindergarten children. Children point a phone or tablet camera at a real building, choose one of four 3D Community Helper characters (**Police Officer**, **Teacher**, **Postman**, **Doctor**), move/resize/rotate the 3D character, and snap & save a photo with a cute notebook/Polaroid-style frame.

## Folder Structure

```text
community-helpers-ar/
├── index.html          # Welcome, AR Camera, Preview, and Guide screens
├── styles.css          # Kid-friendly mobile-first styling
├── app.js              # Camera, Three.js GLB loader, gestures, Polaroid capture
├── models/
│   ├── doctor.glb
│   ├── police.glb
│   ├── postman.glb
│   └── teacher.glb
└── README.md
```

## Run Locally

```bash
cd /Users/luanne/.gemini/antigravity/scratch/community-helpers-ar
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
*(Tip: On desktop without a rear camera, click **"Choose a Building Photo"** to test placing and rotating the 3D characters on any image!)*

## Test & Use on Phones (HTTPS Required)

Mobile browsers require **HTTPS** to access the camera (`getUserMedia`). To let students and parents scan a QR code on iPhone or Android:
- Upload this folder to **Netlify Drop**, **Vercel**, or **GitHub Pages** (all provide free HTTPS links).
- Share the generated URL or turn it into a classroom QR code.

> **Note on model size:** `postman.glb` (~46 MB), `doctor.glb` (~28 MB), and `teacher.glb` (~24 MB) contain high-resolution textures. A loading progress bar is built in, and each model is cached in memory once loaded. For faster mobile loading on cellular data, consider compressing the `.glb` textures later (e.g., using `gltf-transform`).

## Controls
- **Move:** Drag with 1 finger (or left-drag on desktop)
- **Resize:** Pinch with 2 fingers, tap **＋ / －**, or scroll wheel on desktop
- **Rotate / Angle:** Twist with 2 fingers, tap **↺ / ↻**, or right-drag / Shift+drag on desktop
- **Reset:** Tap **⟳** or double-tap the canvas
- **Toggle Frame:** Tap **🖼️** in the top-right bar
