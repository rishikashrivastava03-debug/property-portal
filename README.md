<<<<<<< HEAD
# PropertyPortal

A full-stack property listing and land-plat search platform, built as a final internship project.

## Features

- **User Panel**
  - Search properties by keyword, city, or property type
  - View listings on an interactive map (Leaflet + OpenStreetMap)
  - View each property's official plat (land survey) document and photo
  - Register / login with secure authentication

- **Admin Panel**
  - Add, edit, and delete property listings
  - Upload a plat document (PDF or image) and a property photo per listing
  - Role-based access — only accounts with the `admin` role can manage listings

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Tailwind CSS v4, Leaflet / react-leaflet |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (JSON Web Tokens) + bcrypt password hashing |
| File uploads | Multer |

## Project Structure
PropertyPortal/
├── PortalBackend/ # Express API server
│ ├── config/db.js # MongoDB connection
│ ├── models/ # User.js, Property.js (Mongoose schemas)
│ ├── controllers/ # Business logic for auth & properties
│ ├── routes/ # API endpoint definitions
│ ├── middleware/ # auth.js (JWT verification, role check), upload.js (multer config)
│ ├── uploads/ # Stores uploaded plat documents & property photos
│ └── server.js # App entry point
│
└── PortalFrontend/ # React application
└── src/
├── context/AuthContext.jsx # Global login state
├── services/api.js # Axios instance with auth token injection
├── components/ # Navbar, PropertyCard, ProtectedRoute
└── pages/ # Home, Login, Register, PropertyDetail,
# AdminDashboard, UserDashboard
## How Authentication & Roles Work

1. On registration, a user is created with `role: "user"` by default (role cannot be self-assigned via the public API — it must be changed directly in the database, e.g. via MongoDB Compass, to protect against privilege escalation).
2. On login, the server verifies the password against its bcrypt hash and issues a signed JWT.
3. The frontend stores this JWT and attaches it to every API request as an `Authorization: Bearer <token>` header.
4. Protected backend routes use a `protect` middleware to verify the JWT, and an `adminOnly` middleware to check `req.user.role === "admin"` before allowing property create/edit/delete actions.

## Running Locally

**Prerequisites:** Node.js, npm, and MongoDB installed and running locally.

### Backend
\`\`\`bash
cd PortalBackend
npm install
npm run dev
\`\`\`
Runs on `http://localhost:5000`. Configure `.env` with `MONGO_URI`, `JWT_SECRET`, and `PORT`.

### Frontend
\`\`\`bash
cd PortalFrontend
npm install
npm run dev
\`\`\`
Runs on `http://localhost:5173`. API calls are proxied to the backend automatically (see `vite.config.js`).

## Future Improvements

- Saved / favorite properties for users
- Multiple photos per property (currently one)
- Admin analytics dashboard (views, inquiries)
- Deployment to a cloud host (e.g. Render/Railway for backend, Vercel/Netlify for frontend, MongoDB Atlas for the database)
=======
# property-portal
>>>>>>> d82e72ad75ac3d8e549567bbaa2e6ac6a9873dc7
