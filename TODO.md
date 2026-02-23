# Project Enhancement & Backend Integration Plan

This document outlines the necessary steps to evolve the static portfolio website into a dynamic application with a backend and an admin panel for managing video content.

## 1. Project Analysis Summary

The current project is a modern, static frontend application built with **React, Vite, and TypeScript**. It uses **Tailwind CSS** and **Shadcn/ui** for styling and components. The main page is structured to showcase video portfolio pieces, divided into "Short Form" and "Long Form" sections. Currently, all content is static and hard-coded into the components.

The goal is to connect this frontend to a backend service that allows an administrator to dynamically add, update, and delete video projects.

---

## 2. Backend Development Tasks

The backend will serve as the content management system for the portfolio. A Node.js backend is recommended to align with the existing JavaScript/TypeScript ecosystem.

### 2.1. Technology Stack Setup
- **Framework**: Choose a Node.js framework.
  - **Express.js**: Robust, widely-used, and well-documented. A safe and solid choice.
  - **Fastify**: Focuses on speed and low overhead. A great modern alternative.
- **Database**: Select a database.
  - **PostgreSQL**: A powerful and reliable relational database. Good for structured data like we'll have.
  - **MongoDB**: A flexible NoSQL database. Good if you anticipate the data structure changing often.
- **ORM / Database Client**:
  - For PostgreSQL: **Prisma** or **Drizzle ORM**.
  - For MongoDB: **Mongoose**.
- **Authentication**: Use **JWT (JSON Web Tokens)** for securing the admin panel endpoints.

### 2.2. Database Schema Design
Create tables/collections for the following models:

- **`Admin`**:
  - `id` (PK)
  - `username` (string, unique)
  - `password` (string, hashed)

- **`Video`**:
  - `id` (PK)
  - `title` (string)
  - `description` (text)
  - `videoUrl` (string, e.g., YouTube, Vimeo link)
  - `thumbnailUrl` (string, optional)
  - `category` (enum: `SHORT_FORM`, `LONG_FORM`)
  - `clientName` (string, optional)
  - `createdAt` (datetime)
  - `updatedAt` (datetime)

### 2.3. API Endpoint (RESTful)
Develop the following API endpoints:

- **Authentication Endpoints**:
  - `POST /api/auth/login`: Authenticates an admin and returns a JWT.

- **Public Video Endpoints**:
  - `GET /api/videos`: Get all videos.
  - `GET /api/videos?category=SHORT_FORM`: Get all short-form videos.
  - `GET /api/videos?category=LONG_FORM`: Get all long-form videos.
  - `GET /api/videos/:id`: Get a single video by its ID.

- **Admin-only Video Endpoints (Protected with JWT middleware)**:
  - `POST /api/videos`: Add a new video.
  - `PUT /api/videos/:id`: Update an existing video.
  - `DELETE /api/videos/:id`: Delete a video.

---

## 3. Frontend Development Tasks

The frontend needs to be updated to fetch data from the new backend API and to include a new admin section.

### 3.1. API Integration
- **Create an API Service Module**: Create a dedicated file (e.g., `src/lib/api.ts`) to manage all `fetch` requests to the backend. Use a library like **TanStack Query** (already installed) to handle data fetching, caching, and state management.
- **Update Portfolio Sections**:
  - Modify `ShortFormSection.tsx` and `LongFormSection.tsx` to fetch videos from the `GET /api/videos` endpoints instead of using static data.
  - Display a loading state (e.g., using `Skeleton` components from Shadcn) while data is being fetched.

### 3.2. Admin Panel Development
This will be a new section of the application, likely under a new route (e.g., `/admin`).

- **Routing**:
  - Add new routes using `react-router-dom`:
    - `/admin/login`: Public-facing login page.
    - `/admin/dashboard`: A private, protected route.
- **Login Page (`/admin/login`)**:
  - Create a simple form with "Username" and "Password" fields.
  - On submit, call the `POST /api/auth/login` endpoint.
  - If successful, save the JWT to local storage and redirect to `/admin/dashboard`.
- **Protected Routes**:
  - Create a higher-order component or a layout route that checks for the presence and validity of the JWT. If not valid, it redirects to the login page.
- **Admin Dashboard (`/admin/dashboard`)**:
  - **Video List**: Display all videos in a `Table` component. Each row should show video details and include "Edit" and "Delete" buttons.
  - **Add/Edit Form**: Create a modal (`Dialog`) or a separate page with a form to add a new video or edit an existing one. The form should include fields for all properties in the `Video` schema.
  - **State Management**: Use `useState` or `react-hook-form` to manage form state.

---

## 4. Deployment & DevOps

- **Backend Deployment**:
  - Deploy the Node.js application to a service like **Vercel**, **Render**, or **Heroku**.
  - Set up environment variables for database credentials and JWT secrets.
- **Frontend Deployment**:
  - The frontend can continue to be deployed as a static site on services like **Vercel** or **Netlify**.
  - Configure environment variables to point to the deployed backend API URL (e.g., `VITE_API_BASE_URL=https://your-api.onrender.com`).
- **CORS**:
  - Ensure the backend server has Cross-Origin Resource Sharing (CORS) enabled to accept requests from the frontend domain.
