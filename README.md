# GradeWise — Grade Calculator

A React-based grade calculator that allows students to calculate their weighted final percentage and equivalent grade based on their assessment components.

## Features

- Add and remove grading components.
- Enter scores, maximum scores, and component weights.
- Calculate weighted final percentages.
- Convert percentages into equivalent grades.
- Display the corresponding remarks.
- Validate user inputs and grading weights.

## Technologies Used

- React
- JavaScript
- Vite
- Vitest
- Docker
- Nginx
- Jenkins
- SonarQube
- Git and GitHub

## Prerequisites

Before running the project, install:

- Node.js and npm
- Git
- Docker Desktop (for container deployment)

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd YOUR_PROJECT_FOLDER
```

Install dependencies:

```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Testing

Run the automated tests:

```bash
npm test
```

Generate test coverage:

```bash
npm run coverage
```

## Production Build

Generate the production build:

```bash
npm run build
```

The generated production files are placed in the `dist/` directory.

## Security Audit

Check project dependencies for known vulnerabilities:

```bash
npm audit
```

Apply compatible dependency fixes when necessary:

```bash
npm audit fix
```

## Docker Deployment

The application is served using Nginx inside a Docker container.

Build the Docker image after generating the production build:

```bash
docker build -t gradewise .
```

Run the container:

```bash
docker run -d --name gradewise -p 8081:80 gradewise
```

Access the application at:

http://localhost:8081

## CI/CD Implementation

The project uses Jenkins for Continuous Integration and Continuous Deployment.

### Continuous Integration (CI)

The Jenkins Multibranch Pipeline performs the following tasks:

- Checks out the selected Git branch.
- Installs project dependencies.
- Runs automated tests.
- Generates test coverage reports.
- Performs SonarQube code analysis.
- Enforces the configured 80% quality gate on the main branch.
- Builds and archives the production artifact on the main branch.

### Continuous Deployment (CD)

A separate Jenkins Pipeline job deploys archived production artifacts.

Deployment parameters:

- `CI_BUILD_NUMBER` — Selects the archived CI build.
- `ENVIRONMENT` — Selects the deployment environment.

Supported environments:

| Environment | Port |
|---|---:|
| DEV | 8081 |
| TEST | 8082 |
| ACC | 8083 |
| PROD | 8084 |

The CD pipeline retrieves the selected artifact, extracts it, builds a Docker image, and deploys it to the selected environment without rebuilding the React application.

## Git Branching Strategy

The project uses the following branches:

- `main` — Production-ready application.
- `develop` — Integration and development branch.
- `feature/*` — Feature development and changes.

Feature branches are merged into `develop`, then into `main` after verification.

## Project Structure

```text
GradeWise/
├── coverage/
├── dist/
├── src/
│   ├── App.jsx
│   ├── App.test.jsx
│   ├── gradeCalculator.js
│   ├── gradeCalculator.test.js
│   └── ...
├── Dockerfile
├── Jenkinsfile
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── sonar-project.properties
└── vite.config.js
```

## Author

Iñigo Tapales

Software Quality Engineering Final Project