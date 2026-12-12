## Introduction

This is a project that I worked on during my internship with my University's Development Team. I was tasked with researching the technology to allow them to create an LTI application for their Canvas learning management system. I had to research and work with team members to provide a proof of concept for providing a back infrastructure and front-end display for an authenticated context sensitive (instructor and course) user interface. Here is some of the documentation for the project below.

CanvasGradeBridge is a full-stack integration application connecting Canvas LMS with grade synchronization services. It features a React frontend, a Node.js/TypeScript backend bundled with `esbuild`, and a persistent SQLite database managed by Sequelize.

## Project Structure

This project uses a unified root structure where dependencies and scripts are managed at the root level:

```text
CanvasGradeBridge/
├── backend/
│   ├── src/                   # Backend TypeScript source files
│   └── dist/                  # Compiled JavaScript output (generated via esbuild)
├── frontend/
│   ├── src/                   # React source code
│   └── dist/                  # Production frontend build (generated via Vite)
│   └── package.json           # Frontend-specific scripts and build configuration
├── azure-pipelines.yml        # Azure DevOps CI/CD pipeline definition
├── package.json               # Unified dependencies & scripts
└── package-lock.json          # Root lockfile
```

## Stack

* **Frontend:**
    * **Entry Points:** `frontend/src/main.tsx` and `frontend/src/GradeSubmitter.tsx`
    * **[React](https://react.dev/)** - UI Library for building user interfaces.
    * **[Vite](https://vite.dev/)** - Frontend build tool and local dev server.

* **Backend:**
    * **Entry Point:** `backend/src/server.ts`
    * **[Node.js](https://nodejs.org/en/docs/)** - JavaScript runtime environment.
    * **[TypeScript](https://www.typescriptlang.org/docs/)** - Strongly-typed superset of JavaScript.
    * **[Express](https://expressjs.com/)** - Web framework for Node.js.
    * **[Ltijs](https://cvmcosta.me/ltijs/)** - Complete LTI 1.3 platform engine for Canvas deep-linking and grade synchronization.

* **Database:**
    * **[SQLite](https://www.sqlite.org/docs.html)** / **[`sqlite3` driver](https://github.com/TryGhost/node-sqlite3)** - Embedded SQL database engine and C++ Node driver.
    * **[Sequelize](https://sequelize.org/docs/v6/)** - Promise-based ORM for database operations.

* **Build Tools:**
    * **[esbuild](https://esbuild.github.io/)** - High-performance backend bundler.

* **CI/CD & Infrastructure:**
    * **Build Pipeline:** `azure-pipelines.yml`
    * **[Azure DevOps Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/)** - CI/CD automation platform.
    * **[Azure App Service (Linux)](https://learn.microsoft.com/en-us/azure/app-service/)** - Managed Linux host for Node.js apps.

## Getting Started Locally

### Prerequisites

* Node.js v24.x
* npm: v9.x or higher

### Installation

1. `npm install`
2. Create a `.env` in the root directory. **Need to verify what is needed in final `.env`**
3. To run development mode: `npm run dev`

## Building for Production

1. `npm run build`
    * Backend Output: `backend/dist/server.js` (bundled via `esbuild` with `--external:sqlite3`).
    * Frontend Output: `frontend/dist/` (bundled via Vite).
2. To test production build locally: `npm start`

## Database Management

This application uses SQLite(`sqlite3`) as its database engine.

#### Persistence

The storage path is dynamic based on the environment:
```
const dbStoragePath = process.env.HOME
    ? path.join(process.env.HOME, 'database.sqlite')
    : path.join(__dirname, 'database.sqlite');
```
* Local Development: Saves to `./database.sqlite` in the project directory.
* Azure App Service: Resolves `process.env.HOME` to `/home`, saving the database to `/home/database.sqlite`.

## CI/CD & Deployment

The application is deployed to Azure App Service via Azure DevOps using `azure-pipelines.yml`

#### SQLite

Because `sqlite3` uses compiled C++ binaries(`.node` files), it **cannot** be bundled inside `server.js` by `esbuild`.

To ensure deployment artifacts remain lightweight without bundling full dev dependencies:
1. The build pipeline runs on an `ubuntu-latest` agent (compiling Linux x64 `.node` binaries).
2. `esbuild` builds `backend/dist/server.js` while marking `sqlite3` as external (`--external:sqlite3`).
3. The pipeline runs a smart copy step using `npm ls sqlite3` to isolate `sqlite3` and its runtime dependencies into `$(Build.ArtifactStagingDirectory)/node_modules/` before publishing the build artifact.

## Maintenance

* **Backend Packages:** Run `npm install <package>` at the root level.
* **Frontend Packages:** Run `npm install <package> -w frontend` from the root (or `cd frontend && npm install <package>`) so the package is correctly saved into `frontend/package.json`.
* **Adding External Native Modules:** If you add another package with native C++ bindings(similar to `sqlite3`), remember to append `--external:<package-name>` to the `esbuild` command in `package.json` and adjust the staging step in `azure-pipelines.yml`
* **Database Backups:** On production, the SQLite database can be backed up or downloaded directly from Azure App Service at `/home/database.sqlite`.
