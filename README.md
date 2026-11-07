# Snakey: Real-Time Multiplayer & Automated DevOps CI/CD Pipeline

[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%7C%20Socket.IO-339933.svg?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/Frontend-React%2018-61DAFB.svg?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![DevOps](https://img.shields.io/badge/CI%2FCD-GitLab%20CI%20(7%20Stages)-FC6D26.svg?style=flat-square&logo=gitlab)](https://about.gitlab.com/)
[![Tests](https://img.shields.io/badge/Testing-Vitest%20%7C%20ESLint%20%7C%20Lighthouse-6E9F18.svg?style=flat-square&logo=vitest)](https://vitest.dev/)
[![Docker](https://img.shields.io/badge/Container-Docker%20%7C%20Nginx-2496ED.svg?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
[![Status](https://img.shields.io/badge/Status-Academic%20Project%20%2F%20Completed-success.svg?style=flat-square)]()

A full-stack, competitive 1v1 multiplayer web game paired with an enterprise-grade **7-Stage Continuous Integration and Continuous Deployment (CI/CD) Pipeline**. Designed to demonstrate automated software quality assurance, dynamic performance testing, containerization, and automated remote delivery.

Developed for the **Software Process and Development course** (*Processo e Sviluppo del Software*, A.Y. 2024–2025) at the **University of Milano-Bicocca**.

---

## Game Architecture

```mermaid
flowchart LR
    subgraph Clients["Player Clients (React / Canvas)"]
        P1["Player 1 Browser"]
        P2["Player 2 Browser"]
    end

    subgraph Gateway["Reverse Proxy & Web Server"]
        NGINX["Nginx Container (Port :8080)"]
    end

    subgraph Backend["Authoritative Game Server (Node.js)"]
        SOCKET["Socket.IO WebSocket Server"]
        LOOP["Authoritative Game Loop<br/>(Tick, Collision, Velocities)"]
    end

    P1 <-->|"WebSocket (Bi-directional)"| NGINX
    P2 <-->|"WebSocket (Bi-directional)"| NGINX
    NGINX <--> SOCKET
    SOCKET <--> LOOP
```

- **Frontend (`frontend/`):** Built with React and HTML5 Canvas. Manages keyboard event listeners, client-side interpolation, and real-time scoreboards.
- **Backend (`backend/`):** Authoritative Node.js server using **Socket.IO**. Maintains a centralized 60 Hz game loop that synchronizes player coordinates, validates direction shifts, detects collisions (walls, body segments, opponent), and spawns food items.
- **Reverse Proxy:** Production-ready NGINX container serving compiled static assets and reverse-proxying WebSocket connections.

---

## 7-Stage CI/CD DevOps Pipeline

The core deliverable of the project is an automated, production-ready GitLab CI pipeline (`.gitlab-ci.yml`) enforcing rigorous quality gates:

```mermaid
flowchart LR
    S1["1. Build<br/>(Cache & Yarn)"] --> S2["2. Verify<br/>(ESLint & Lighthouse)"]
    S2 --> S3["3. Test<br/>(Vitest Suite)"]
    S3 --> S4["4. Package<br/>(Static Dist)"]
    S4 --> S5["5. Docs<br/>(JSDoc Pages)"]
    S5 --> S6["6. Release<br/>(Docker Registry)"]
    S6 --> S7["7. Deploy<br/>(SSH Automation)"]
```

### Pipeline Stage Details:

1. **Stage 1: Build**
   - Installs frontend and backend dependencies using `yarn install --frozen-lockfile`.
   - Enforces exact dependency matching via `yarn.lock` and utilizes GitLab CI distributed caching keyed by lockfile hash to eliminate redundant downloads.
2. **Stage 2: Verify (Static & Dynamic Analysis)**
   - **Static Analysis:** Runs **ESLint** to verify code conventions, catch logic errors, detect unused variables, and enforce architectural style rules.
   - **Dynamic Analysis:** Executes headless **Google Lighthouse** to evaluate Core Web Vitals, page load speeds, accessibility, and visual stability, exporting `lighthouse-report.json` as an inspection artifact.
3. **Stage 3: Test (Unit & Integration)**
   - Runs **Vitest** test suites verifying core game modules: `gameInterface` (initialization, frame progression), `movements` (velocity vectors, body updates), `food` (valid spawn algorithms), and `collisions` (boundary and player collision physics).
4. **Stage 4: Package**
   - Compiles the React frontend using `yarn build` into optimized production assets (`dist/`), passed downstream as a build artifact.
5. **Stage 5: Docs**
   - Automatically parses backend source annotations via **JSDoc** and generates static API documentation published directly to GitLab Pages.
6. **Stage 6: Release (Containerization)**
   - Multi-stage Docker build packaging the Node.js server and NGINX reverse proxy. Tags and pushes the container image to the GitLab Container Registry.
7. **Stage 7: Deploy**
   - Establishes a secure SSH connection to the deployment server, pulls the newly tagged image, and performs an automated rolling container restart.

---

## Getting Started

### Option 1: Docker Compose (Recommended)

Run the full production stack with zero local dependencies:

```bash
# Clone the repository
git clone https://github.com/FerrarioChristian/snakey2-with-pipeline.git
cd snakey2-with-pipeline

# Launch container in detached mode
docker compose up -d --build
```
Access the game at **`http://localhost:8080`**.

To stop the container:
```bash
docker compose down
```

---

### Option 2: Local Manual Setup (Development Mode)

#### Prerequisites
- Node.js (>= 18)
- Yarn (`npm install -g yarn`)

#### Running Backend:
```bash
cd backend
yarn install
node index.js
```
The server starts on port `3000`.

#### Running Frontend:
```bash
cd frontend
yarn install
yarn start
```
The client launches in development mode at `http://localhost:3000`.

---

## Project Structure

```
├── backend/                   # Authoritative Node.js game server
│   ├── src/                   # Core game logic (collisions, movements, food)
│   ├── test/                  # Vitest unit and integration suites
│   ├── jsdoc.json             # JSDoc documentation configuration
│   └── package.json           # Backend dependencies and scripts
├── frontend/                  # React Single-Page Application
│   ├── src/                   # Canvas rendering and Socket.IO client
│   └── package.json           # Frontend dependencies
├── .gitlab-ci.yml             # Comprehensive 7-stage CI/CD pipeline definition
├── Dockerfile                 # Multi-stage production container build
├── docker-compose.yml         # Container orchestration specification
├── nginx.conf                 # NGINX reverse-proxy and WebSocket configuration
└── docker-entrypoint.sh       # Container initialization script
```

---

## Status & Disclaimer

> [!NOTE]
> **Academic Project — Completed & Archived.**
> Developed for the Software Process and Development course at the University of Milano-Bicocca. Preserved as a comprehensive example of DevOps CI/CD pipeline engineering, automated testing, and multiplayer WebSocket game architecture.
