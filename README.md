# Moodify

A full-stack music recommendation application built with React and Node.js that recommends Spotify tracks based on the user's selected mood.

## About

This project demonstrates how a React frontend communicates with a Node.js backend to retrieve music recommendations from the Spotify Web API. The backend handles authentication using the Client Credentials flow, fetches music recommendations based on the selected mood, and returns simplified data for the frontend to display.

## Features

- Mood-based music recommendations
- Integration with the Spotify Web API
- OAuth Client Credentials authentication
- Node.js REST API
- React frontend consuming backend endpoints
- Environment variables for secure API credential management
- Error handling for failed API requests and invalid user input

## Tech Stack

- React
- Node.js
- JavaScript (ES Modules)
- Axios
- Spotify Web API
- HTML
- CSS
- Vite

## Getting Started

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

## Purpose

This repository was created to practise building full-stack applications by integrating a React frontend with a Node.js backend and working with a third-party REST API.
