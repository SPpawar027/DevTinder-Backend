# DevTinder

DevTinder is a developer-connection app project with a Next.js frontend and an Express/MongoDB backend. The frontend currently provides login and sign-up screens; it is not yet connected to the backend API.

## Project structure

```text
.
├── backend/   # Express API, authentication, user profiles, and connection requests
├── frontend/  # Next.js app
└── md/        # Project notes and feature documents
```

## Tech stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, Redux Toolkit
- **Backend:** Node.js, Express, Mongoose, MongoDB
- **Authentication:** JWT in an HTTP-only cookie; passwords are hashed with bcrypt

## Prerequisites

- Node.js and npm
- MongoDB, either running locally or available through a MongoDB connection URI

## Run locally

Open two terminals from the repository root.

### 1. Start the backend

Create `backend/.env` with your own local configuration:

```env
MONGO_URL=mongodb://127.0.0.1:27017/devtinder
JWT_SECRET=replace-with-a-long-random-secret
PORT=3001
```

Use a private, sufficiently random value for `JWT_SECRET`. Do not commit `.env` files or real credentials.

Then install dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The API will be available at `http://localhost:3001`. MongoDB must be running and reachable before the server starts.

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The frontend uses port `3000` by default, so the backend is configured above for port `3001` to avoid a conflict.

## Backend API

The Express API includes:

- Authentication and profile endpoints: sign up, log in, log out, get/update/delete profile, and change password
- User lookup and listing
- Connection request endpoints: send, ignore, accept, reject, and list requests
- Health check at `GET /health`

The checked-in Postman collection is in [`backend/postman/`](./backend/postman/). Its local environment defaults to port `3000`; when using the setup above, change its `baseUrl` to `http://localhost:3001`.

## Project notes

The documents in [`md/`](./md/) currently describe an NK Automobiles service-booking concept rather than the DevTinder app. Treat them as separate planning notes until they are updated to match this project.
