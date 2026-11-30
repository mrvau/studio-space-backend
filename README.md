# StudioSpace Backend

StudioSpace Backend is the REST API for the StudioSpace application. It serves studio listings and booking data through a versioned Express API backed by MongoDB.

## Features

- Browse studios and filter the listing by category.
- Retrieve featured studios, ranked by average rating.
- View a studio by ID and manage studios belonging to the authenticated owner.
- Create bookings and retrieve the authenticated user's bookings.
- Check for overlapping bookings for the same studio and date.
- Cancel a booking while it is pending; only its owner can cancel it.
- Verify bearer JWTs using the frontend application's JWKS endpoint.
- Return consistent JSON responses for successful requests and API errors.

## Tech stack

- Node.js and TypeScript
- Express 5
- MongoDB Node.js driver
- JOSE for JWT and remote JWKS verification
- dotenv for local environment configuration
- tsx for the development server

## Local setup

### Requirements

- Node.js (the project uses modern ES modules and TypeScript)
- npm
- A MongoDB connection string
- The StudioSpace frontend running locally or deployed, to provide the JWKS endpoint

### Install and configure

1. Open a terminal in the backend directory:

   ```bash
   cd studio-space-backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in this directory with the following values:

   ```dotenv
   MONGODB_URI=mongodb://127.0.0.1:27017
   CLIENT_URL=http://localhost:3000
   ```

   Replace `MONGODB_URI` with your MongoDB connection string. `CLIENT_URL` must be the frontend origin whose `/api/auth/jwks` route serves the signing keys used by the frontend's JWTs.

4. Start the development server:

   ```bash
   npm run dev
   ```

The API connects to the `studio-space-db` database and listens on port `8000`. Its base URL is `http://localhost:8000/api/v1`; the root endpoint is `GET /api/v1/`.

## API overview

All endpoints are under `/api/v1`.

| Method | Path | Authentication | Description |
| --- | --- | --- | --- |
| `GET` | `/` | No | API welcome response |
| `GET` | `/studios` | No | List studios; optional `category` query parameter |
| `GET` | `/studios/featured` | No | Get up to six highest-rated studios |
| `GET` | `/studios/:id` | No | Get a studio by ID |
| `GET` | `/studios/listed` | Bearer token | List studios owned by the current user |
| `POST` | `/studios` | Bearer token | Create a studio for the current user |
| `PUT` | `/studios/:id` | Bearer token | Update an owned studio |
| `DELETE` | `/studios/:id` | Bearer token | Delete an owned studio |
| `GET` | `/bookings` | Bearer token | List bookings belonging to the current user |
| `POST` | `/bookings` | Bearer token | Create a booking, subject to overlap and own-studio checks |
| `PATCH` | `/bookings/:id` | Bearer token | Cancel the current user's pending booking with `{ "status": "Cancelled" }` |

Authenticated requests must send the token in the standard header:

```http
Authorization: Bearer <token>
```

Successful and failed API responses use JSON with `success`, `message`, and `data` fields.
