# Birdgame — Personal Website + Bird Shooter

A responsive personal website with a browser-playable Bird Shooter mini-game.

## 1. Download the project in Windows Terminal / CMD

Install Git for Windows first if `git` is not recognized. Then run:

```bat
git clone https://github.com/khadakr71-commits/birdgame.git
cd birdgame
```

## 2. Open the website on localhost

Run this command inside the project folder:

```bat
python -m http.server 8000
```

Then open this address in your browser:

http://localhost:8000

To play the game directly:

http://localhost:8000/game.html

Keep the terminal window open while using the local website. Press `Ctrl + C` in the terminal to stop the server.

## 3. Update the project later

Open CMD / Terminal inside the `birdgame` folder and run:

```bat
git pull
```

Or double-click `update.bat` on Windows.

## 4. Quick start on Windows

Double-click `run_local.bat` to start the local web server and open the website in your browser.

## Project files

- `index.html` — home page and navigation
- `style.css` — responsive dark theme design
- `game.html` — Bird Shooter game page
- `game.js` — browser game logic
- `main.py` — standalone Python/Tkinter version of the game
- `run_local.bat` — starts the website locally
- `update.bat` — downloads the latest GitHub updates

## Requirements

- Git for cloning and updating.
- Python 3 for the local web server and standalone Python game.
- No third-party Python packages are needed for the browser website.
