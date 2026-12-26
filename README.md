# Recalimo — Campus Lost & Found

> Lost something? Let's bring it back.

**Live Demo:** [recalimo-5iw5-psi.vercel.app](https://recalimo-5iw5-psi.vercel.app/)  
**Backend API:** [recalimo.onrender.com](https://recalimo.onrender.com)

A full-stack MERN web application where students can report lost or found items, search and filter listings, submit claims, and connect with owners via email to coordinate returns.

## Features

- **Report Items:** Post lost or found belongings with details, campus location, and image upload (Cloudinary).
- **Browse & Search:** Debounced search across title, description, and location with type and category filters.
- **Claims & Notifications:** Submit claims, approve or reject requests from your dashboard, reveal owner contact details on approval, and send automated email notifications (Nodemailer).
- **JWT Authentication:** Register/login with protected routes and ownership checks.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios, react-hot-toast
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Multer, Cloudinary, Nodemailer

## Local Setup

### 1. Clone the repository
```bash
git clone https://github.com/Merxjj/Recalimo.git
cd Recalimo
```

### 2. Backend (`server/`)
```bash
cd server
npm install --legacy-peer-deps
```

Create `server/.env`:
```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```

*(Optional)* Seed demo listings or clear them:
```bash
npm run seed
npm run seed:clear
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Author

**Meraj Alam**  
[GitHub](https://github.com/Merxjj) · [LinkedIn](https://www.linkedin.com/in/merajalam25/) · [Email](mailto:merajalamprivate@gmail.com)
