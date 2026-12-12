# AI Resume Analyzer

![Project banner](./assets/banner.svg)

An AI-powered resume analyzer web app built with **React Router**.  
This project is aimed at helping users evaluate resumes against job requirements and improve resume quality.

## Status
**Work in progress / portfolio project.** The repository contains app code and backend folders, but the setup and AI workflow should be documented further as the project evolves.

## Tech Stack
- React Router (full-stack template)
- TypeScript / JavaScript (project files)
- Node.js
- Docker (Dockerfile included)

## What this project is for
- Upload/review resume content
- Analyze resume quality and relevance
- Experiment with AI-assisted resume feedback

## Local Development
```bash
npm install
npm run dev
```

## Docker
```bash
docker build -t ai-resume-analyzer .
docker run -p 3000:3000 ai-resume-analyzer
```

## TODO (next improvements)
- Add screenshots/demo link
- Document the AI provider/setup (`.env` variables)
- Document backend/API endpoints
- Add sample resume + sample job description flow
- Add clear scoring/matching explanation

## Notes
This README was cleaned up to replace a broken template/conflicted version and to make the project presentable for portfolio review.