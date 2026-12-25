# Cvora

Cvora is a resume editor with account sign-in, editable resume sections, selectable templates and colors, public resume links, PDF export, profile image upload, and AI-assisted text improvement.

The React app keeps the editor state in the browser while it loads and saves resume documents through the Express API. Resume records are stored in MongoDB and scoped to the signed-in user. The preview renders the saved document through the selected template; the export action creates a PDF in the browser. ImageKit stores uploaded profile images. The AI routes use the Gemini OpenAI-compatible API for summary and experience text improvements. The current PDF import route stores a new resume record; it does not extract content from the uploaded PDF.

## Stack

The frontend uses React, Vite, React Router, Redux Toolkit, Axios, Tailwind CSS, Framer Motion, Lucide React, and react-hot-toast. The backend uses Node.js, Express, Mongoose, bcrypt, JSON Web Tokens, Multer, ImageKit, and the OpenAI SDK pointed at Gemini's compatible API.

## Folders

`frontend/src/pages` contains the home, account, dashboard, builder, and public preview screens. `frontend/src/components` contains resume section forms and template previews. `backend/routes` maps API endpoints to controllers, `backend/models` defines users and resumes, and `backend/configs` configures MongoDB, ImageKit, and AI access.

## Configuration

Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`, and `IMAGEKIT_PRIVATE_KEY`. `PORT` and `CLIENT_URL` have local defaults. Copy `frontend/.env.example` to `frontend/.env`; `VITE_BASE_URL` defaults to the local API address.

## Run locally

Start MongoDB first. From `Cvora/backend`, run `npm install` and `npm run server`. From `Cvora/frontend`, run `npm install` and `npm run dev`. The API listens on port 3000 by default and Vite prints the frontend address, normally port 5173.

## Limitations

PDF upload currently creates a blank resume record rather than parsing the document. AI enhancement and profile image upload need valid external service credentials. The app has no automated end-to-end test suite.
