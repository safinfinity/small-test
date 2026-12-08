# Temperature API

A tiny REST API that converts Celsius to Fahrenheit. Built with Node.js and Express.

**Live URL:** `https://YOUR-APP.onrender.com` *(replace after deploying)*

## Endpoints

### `GET /`
Health check.

```json
{ "status": "alive", "usage": "GET /convert?celsius=100" }
```

### `GET /convert?celsius=<number>`
Converts a Celsius value to Fahrenheit.

**Example request**
```
GET /convert?celsius=100
```

**Example response** (200)
```json
{ "celsius": 100, "fahrenheit": 212 }
```

**Invalid input** (400)
```
GET /convert?celsius=hello
```
```json
{ "error": "celsius must be a number" }
```

## Run locally

Requires Node.js 18 or newer.

```bash
git clone https://github.com/YOURNAME/YOURREPO.git
cd YOURREPO
npm install
npm start
```

Then open `http://localhost:3000/convert?celsius=37`.

## Use from code

```js
fetch("https://YOUR-APP.onrender.com/convert?celsius=37")
  .then((r) => r.json())
  .then((d) => console.log(d.fahrenheit)); // 98.6
```

## Deploy (Render)

1. Push this repo to GitHub.
2. On Render: **New** > **Web Service** > pick the repo.
3. Build command: `npm install`
4. Start command: `npm start`
5. Deploy. Every push to `main` redeploys automatically.

## Project structure

```
testapi.js     # the API
package.json   # dependencies and start script
.gitignore     # keeps node_modules out of git
README.md      # this file
```

## Team

- Name 1
- Name 2
- Name 3
- Name 4
