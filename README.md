# Fresh Oranges

Fresh Oranges is the public movie review website. You can browse every movie, see its average critic score, and read the published reviews from movie critics.

It's a React front end that reads its data from the **MoviesAPI** (ASP.NET Core). Movies and reviews are entered through the **MoviesAdmin** app.

## Features

- **Movie list:** the home page shows every movie with its poster, title, and average critic score (e.g. ★★★★☆ 4.0 out of 5).
- **Movie details:** select a movie to see its poster, director, release date, genre, audience rating, run time, and synopsis.
- **Critic reviews:** each movie's page lists its published critic reviews, with the critic's name, star rating, date, and review text.

## Tech Stack

| Area      | Tools                                |
| --------- | ------------------------------------ |
| Framework | React 19 + TypeScript                |
| Build     | Vite                                 |
| Routing   | React Router                         |
| Styling   | Tailwind CSS 4                       |
| Linting   | Oxlint                               |
| Back end  | MoviesAPI (ASP.NET Core + Dapper)    |

## Project Structure

```
src/
├── api.ts                 # API base URL, types, and helpers
├── App.tsx                # Layout and routes
├── main.tsx               # App entry point
├── index.css              # Tailwind setup and theme colors
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   └── StarRating.tsx     # Star score display
└── pages/
    ├── Home.tsx           # All movies (/)
    └── MovieDetail.tsx    # One movie and its reviews (/movies/:id)
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (current LTS or newer)
- The **MoviesAPI** project, running locally

### 1. Start the API

From the `MoviesAPI/MoviesAPI` folder:

```bash
dotnet run --launch-profile http
```

The API runs at `http://localhost:5171`. CORS is set up to allow requests from the React dev server at `http://localhost:5173`.

### 2. Install and run the front end

From this folder:

```bash
npm install
npm run dev
```

Then open **http://localhost:5173**.

### Changing the API URL

The front end calls `http://localhost:5171/api` by default. To use a different address, create a `.env` file in this folder:

```
VITE_API_URL=https://your-api-host/api
```

## Available Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the dev server with hot reload         |
| `npm run build`   | Type-checks and builds for production (`dist/`) |
| `npm run preview` | Serves the production build locally           |
| `npm run lint`    | Runs Oxlint                                   |

## API Endpoints Used

| Method | Endpoint           | Returns                                                         |
| ------ | ------------------ | --------------------------------------------------------------- |
| GET    | `/api/movies`      | All movies, each with its genre, audience rating, and `averageRating` |
| GET    | `/api/movies/{id}` | One movie and its published `criticReviews`, each with the critic's name |


## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
