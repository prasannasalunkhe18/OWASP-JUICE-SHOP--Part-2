# OWASP Juice Shop — Part 2: Login demo

A small **CS-703 / Part 2** exercise: a login screen inspired by [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/) (green toolbar, centered card, login flow). It uses static HTML/CSS/JavaScript in the browser and a **Node.js** server so the same validation rules are enforced **again on the server**. This is **not** a real login system (no accounts, database, or sessions)—only validation layers are shown.

---

## Public GitHub (for TA review)

Push this project to GitHub, set the repository to **Public**, and put your real URL here:

**https://github.com/prasannasalunkhe18/OWASP-JUICE-SHOP--Part-2**

Graders can clone it, install dependencies, start the app, and open the URL printed in the terminal.

---

## What you get

- Login page with **email** and **password** fields, primary **Log in** button, and Juice Shop–style secondary links (placeholders only).
- **Client-side checks** before any network call: fields cannot be empty, email must contain an at-sign, password must be at least eight characters, with inline error messages.
- **Server-side checks** on a JSON login endpoint so the rules cannot be skipped from the browser alone.
- Automatic **next free port** if the default is already in use (see terminal output for the correct link).

Source files live under **public/** (page, script, styles) and **server.js** (API and static hosting). See **Project layout** below.

---

## Project layout

| Path | Purpose |
|------|---------|
| public/index.html | Login page structure |
| public/login.js | Client validation and request to the API |
| public/styles.css | Layout and Juice Shop–like styling |
| server.js | Web server, static files, login API |
| package.json | Dependencies and start script |

---

## Requirements (Part 2) — where to look

| Requirement | Location |
|-------------|----------|
| Juice Shop–style login form | public/index.html, public/styles.css |
| Email and password inputs | public/index.html |
| Empty-field validation (client) | validateLogin in public/login.js |
| Email must contain “@” (client) | validateLogin in public/login.js |
| Password length ≥ 8 (client) | validateLogin in public/login.js |
| Same rules on the server | validateLoginBody and POST handler in server.js |

The form disables the browser’s default constraint UI so your JavaScript validation is the one that runs first.

---

## Run it locally

1. Install [Node.js](https://nodejs.org/) (LTS, v18 or newer is fine).
2. Open a terminal in this project folder.
3. Install packages: **npm install**
4. Start the server: **npm start**
5. In the browser, open the address shown as **Server at http://localhost:…** (often port 3000). If that port is busy, the app may use the next one—**use the URL from the terminal**, not a guessed port.

**Connection refused?** The server is not running, or you are using the wrong port. Start **npm start** again and leave that terminal open.

**Optional:** set a fixed port in PowerShell, for example: **$env:PORT=4000; npm start**, then open http://localhost:4000.

---

## How validation works

On submit, the script runs a dedicated validation step. If anything fails, messages appear next to the fields and nothing is sent to the server. If the client checks pass, the page sends the email and password as JSON to the server’s login route. The server performs the same checks and answers with success or error in JSON. That pattern reflects “do not trust the client”—always re-validate on the server.


