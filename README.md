# Birdgame — Personal Website + Bird Shooter

A responsive personal website with a browser-playable Bird Shooter mini-game and a browser-based portfolio editor.

## Download and run locally

Install Git for Windows if `git` is not recognized, then run:

```bat
git clone https://github.com/khadakr71-commits/birdgame.git
cd birdgame
python -m http.server 8000
```

Open http://localhost:8000. Play the game at http://localhost:8000/game.html and edit the portfolio at http://localhost:8000/admin.html.

On Windows, `run_local.bat` starts the local web server. Use `git pull` or `update.bat` to download later updates.

## Portfolio dashboard

Open **Admin** from the home page to add a display name, headline, introduction, optional location, optional contact URL, and a profile photo. The dashboard saves these details in the current browser's local storage. They are available in that same browser and device; this static site does not upload the photo or profile data to GitHub or synchronize them to other visitors.

## Project files

- `index.html` — portfolio home page and navigation
- `admin.html`, `admin.js`, `admin.css` — portfolio editor
- `style.css` — responsive dark theme design
- `game.html`, `game.js` — Bird Shooter game
- `main.py` — standalone Python/Tkinter version of the game
- `run_local.bat` — starts the website locally
- `update.bat` — pulls GitHub updates

## Requirements

- Git for cloning and updating.
- Python 3 for the local web server and standalone Python game.
- No third-party Python packages are needed for the browser website.
