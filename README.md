# House Rules Soccer: website and app

Live: https://captaincal420.github.io/house-rules-soccer/

`index.html` here is no longer the one-file game. `make-app.py` splits the one-file game into
small parts (`files/`) so it loads faster, uses less memory and works offline as an installed app.

**To publish a new version of the game**
1. `git pull`
2. `python make-app.py path/to/one-file-game.html`
3. Commit everything it changed and push.

Do not copy the one-file game over `index.html` and push it without step 2: the app would stop updating.
If the script says "The game changed", a line it rewrites was edited; update that line in `make-app.py`.
App screens and tablet layout: `app/app.js`, `app/app.css`. Offline part: `app/sw.template.js`.

Charlie's goal celebration (from the home video): `app/charlie.js`. It is added on top of every new version by `make-app.py`.
Charlie's shout: `app/voice/`, added by `make-app.py` as `p0_siu` (ElevenLabs voice loY1uopAz31XyhAEhNSa, the same as his other lines).
