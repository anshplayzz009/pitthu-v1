# PITTHU: Seven Stones

A browser-based single-player 3D Pitthu game using Three.js 0.160.1. All models and sound effects are generated in code. No accounts or paid APIs. The Three.js module is loaded from jsDelivr, so internet access is required on first load.

## Run locally

From this folder, run `python -m http.server 8000` (or use any static hosting server). Open `http://localhost:8000` in a browser. Opening index.html as a file will not work with ES modules. On Android, use a local static-server app or GitHub Pages. WebGL is required.

## GitHub Pages from a phone

1. Extract the ZIP on your phone.
2. Create a public repository, e.g. `pitthu-seven-stones`.
3. Upload `index.html`, `style.css`, `README.md`, `.nojekyll` and the entire `js` folder to the repository root. Do not put everything inside an extra folder. If the GitHub mobile interface does not allow folder uploads, create `js` and upload the files inside it, or use the desktop site in your browser.
4. Open repository Settings > Pages. Under Build and deployment choose Deploy from a branch, select `main` and `/ (root)`, then Save.
5. Wait for the deployment and open the URL shown in Pages. It will look like `https://USERNAME.github.io/pitthu-seven-stones/`.

## How to play

Quick Match uses four players per team, three attempts and first to five points. The attacking team throws at the stack. After a successful knockdown, collect and place the stones in order. Defenders recover the ball and tag attackers. A completed stack earns a point. After a round the teams swap roles. A timeout or all failed attempts ends the round without a point. A tagged player returns next round.

- PC: WASD move, Shift sprint, mouse look (click the game to capture), right mouse aim, left mouse throw, E interact, Space dodge, Q pass, Esc pause. Click once to capture the mouse before throwing.
- Touch: landscape, joystick to move, swipe the world to look, RUN hold to sprint, AIM toggle, THROW, USE, DODGE and PASS. Multiple pointers are supported. The power meter cycles while aiming; throw at the desired power.
- To collect a stone, approach the highlighted next stone and press USE/E. Return to the stack and press again to place it. Defenders can pick up a loose ball with USE/E, aim and throw at attackers. PASS/Q passes to the nearest teammate.
- Practice removes opponents and lets you try the core stack loop. Restart from Pause.
- Custom Match offers team size, points, attempts, time, difficulty, map and time of day. XP earned from completed matches unlocks map choices in Custom Match. Tournament progresses through five matches.

## Files

- `index.html`: page structure and pinned Three.js import map.
- `style.css`: menu, HUD, landscape and touch layout.
- `js/main.js`: menus, settings, input, game loop and progression.
- `js/game.js`: match state, AI, movement, ball and stone simulation, camera.
- `js/world.js`: procedural environment and character geometry, basic animation.
- `js/config.js`: defaults, map names, localStorage.
- `js/audio.js`: procedural sound effects.

## Extend the game

Add a map name to `maps` in config.js and add its scenery branch to `environment()` in world.js. Keep the central 24 by 20 metre area clear, or update the movement and ball bounds in game.js. Add character names to the `names` array in game.js (up to eight players are used). Character meshes and colors are defined in `makePerson()` in world.js. AI difficulty accuracy is controlled by `error()` in game.js. Settings and XP are stored under `pitthu-v1` in localStorage.

## Implementation notes

This is a compact playable implementation, not a production-scale game. It uses simplified procedural characters, scenery, collision and ball physics. The maps share a playground layout with different scenery. The camera uses boundary clamping rather than full mesh collision. There is no local multiplayer, recorded music, full cinematic intro, or detailed character outfit editor. Audio effects are synthesized. Graphics quality controls pixel ratio. The game pauses when the tab is hidden. Test on your actual device before publishing.

## Smoke test

Start Quick Match, aim at the stack and throw. Collect and place all seven stones in sequence. Play through a role swap and try tagging opponents. Test pause/resume, practice, custom settings, and touch controls in landscape. Check the deployed subfolder URL and browser console if anything fails.
