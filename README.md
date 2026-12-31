<p align="center"><img src="assets/icons/android-chrome-512x512.png" width="96" alt="Command Center logo"></p>
<h1 align="center">Command Center</h1>
<p align="center">A personal start page in English and العربية. Built by Ahmed Radi.</p>
<p align="center"><a href="https://ahmed-rade.github.io/command-center/"><b>Open the live app</b></a></p>

## What it looks like
- **Warm Alabaster (light):** off-white tiles with clay accents. A large search tile sits beside prayer times and weather, with Quick access, tasks and notes below.
- **Midnight Ink (dark):** the same tiles on deep blue-grey with a warmer accent.
- **Phone and Arabic:** one column on narrow screens, and a mirrored right-to-left layout in Arabic.

## Features
- **Prayer times:** today's times, the next prayer and a countdown, plus the Hijri date.
- **Tasks:** add, complete and delete, with a progress bar.
- **Notes:** an auto-saving scratchpad.
- **Quick access:** your own links, with icons you can change and reorder.
- **Search:** choose your engine. Voice search where the browser supports it.
- **28 themes,** custom accent color, fonts, density and text size.
- **English / Arabic** with one tap.
- **More sections:** Pomodoro, timer, calculator, habits, pins, quote, log and status.
- **Backup:** export and import your data as JSON.

## Install as an app
- **Android (Chrome):** menu → *Add to Home screen* → *Install*.
- **iPhone or iPad (Safari):** Share → *Add to Home Screen*.
- **Desktop (Chrome or Edge):** select the install icon in the address bar.

The app's own files are cached for offline use. Live data needs a connection.

## Privacy
Your tasks, notes, links and settings are stored in your browser. There is no account, and the app has no server of its own. Some features do contact outside services:

| Service | Used for | What it receives |
|---|---|---|
| AlAdhan | Prayer times | Your coordinates |
| Open-Meteo, ipapi.co | Weather and network details | Location or IP address |
| Google (favicons, fonts) | Link icons and typefaces | Site domains, IP address |
| CoinGecko, ExchangeRate-API | `:price` | The symbol you ask for |
| Your search engine | Searches | Your query |

Voice search uses your browser's speech service. Clearing site data removes what is stored, so export a backup first.

## Commands and shortcuts
Type `:help` in the search box for every command. `Ctrl+K` focuses search, `Alt+N` notes, `Alt+T` tasks, `Alt+P` Pomodoro, `Alt+Z` focus mode, and `?` lists all shortcuts.

## Run locally
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`. Plain HTML, CSS and JavaScript, with no build step.

## License and contact
[MIT](LICENSE) © 2026 Ahmed Radi · [ahmedrade.dev@gmail.com](mailto:ahmedrade.dev@gmail.com)
