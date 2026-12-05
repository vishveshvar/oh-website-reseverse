# Om Swami local site

Run this from the project checkout.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory omswami-replica
```

Open `http://localhost:3000/` in a WebGL-capable browser. Choose Enter, then use the wheel or arrow keys on desktop, or swipe on mobile. Explore opens the active chapter. The menu includes all four chapters and the FAQ and contact pages.

The page shell and chapter routes use local styles, JavaScript, fonts, image textures and audio. The JavaScript entry point is `js/app.js`. `js/webgl.js` contains the shaders and scene constructors, and `js/transitions.js` implements the render-target and mask compositing passes. The original runtime libraries are under `js/vendor/`. Editorial links to external resources retain their original destinations.

The capture, REA output and analysis are in the adjacent `rea-capture/` directory.
