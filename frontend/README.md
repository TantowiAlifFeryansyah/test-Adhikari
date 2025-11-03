
# Ionic React LMS Frontend (v5-ready)

This is a ready-to-run Ionic + React frontend (compatible with react-router-dom v5) that connects to your backend at:
`http://localhost:4000`

Pages included:
- /login
- /register
- / (dashboard)

How to run:
1. `npm install`
2. `npm start`

Notes:
- Authentication stores JWT in localStorage under `token`.
- API helper: `src/services/api.js`
- Images are dummy placeholders in `public/assets/`
- Routing uses react-router-dom v5 (`Switch`, `Route`, `Redirect`, `useHistory`)
