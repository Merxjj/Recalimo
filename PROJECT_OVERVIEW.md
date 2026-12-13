# ClaimIt — Complete Project Overview (Interview Preparation)

> Every section below is based strictly on the source code in `claimit/`. Where a configuration, index, or file does not exist in the codebase, it is marked **Not found**.

---

## 1. Purpose, Users, and Main Features

### Purpose
**ClaimIt** is a full-stack MERN (MongoDB, Express, React, Node.js) campus Lost & Found web application (`README.md`, `client/index.html`). It lets students report lost or found items, search and filter listings, submit claims on items, and connect with item owners via email once a claim is approved.

### Users
There is a single `User` role (`server/models/User.js`)—no separate admin or moderator role exists in the codebase (**Not found**). A user can act as:
- **Guest (unauthenticated):** Browse items (`ItemsPage.jsx`), view item details (`ItemDetailPage.jsx`), and view platform stats and recent items (`HomePage.jsx`).
- **Item Owner (authenticated):** Post lost/found items (`PostItemPage.jsx`), view their posts (`MyPostsPage.jsx`), delete their posts, and approve/reject incoming claims (`ClaimsPanel.jsx`).
- **Claimant (authenticated):** Submit a claim on another user's active item (`ItemDetailPage.jsx`), track claim statuses (`MyClaimsPage.jsx`), and receive the owner's contact email upon approval.

### Main Features
- **Authentication:** Register and login with JWT-based stateless auth (`authController.js`, `AuthContext.jsx`).
- **Browse, Search & Filter:** Debounced (400ms) search across `title`, `description`, and `location`, plus `type` (`lost`/`found`) and `category` filters (`ItemsPage.jsx`, `itemController.js`).
- **Report Items with Image Upload:** Post lost/found items with client-side preview and Cloudinary image upload (`PostItemPage.jsx`, `cloudinary.js`).
- **Claim Lifecycle & Contact Reveal:** Submit claims, approve/reject with confirmation dialogs, auto-resolve items on approval, and reveal owner name/email to the approved claimant (`claimController.js`, `ClaimsPanel.jsx`, `MyClaimsPage.jsx`).
- **Email Notifications:** Automated transactional emails via Gmail/Nodemailer on claim submission, approval, and rejection (`sendEmail.js`, `claimController.js`).
- **Platform Stats:** Live counts of total items, resolved items, total users, and total claims (`HomePage.jsx`, `itemController.js`).
- **UI/UX Details:** Image fullscreen lightbox (`ItemDetailPage.jsx`), scroll-to-top button (`ScrollToTop.jsx`), skeleton loaders, and toast notifications (`react-hot-toast` in `main.jsx`).

---

## 2. Tech Stack and Important Libraries

### Frontend (`client/package.json`)
| Library | Purpose in This Project |
|---|---|
| `react` (`^19.2.6`) & `react-dom` | UI component rendering with hooks (`useState`, `useEffect`, `useCallback`, `useContext`, `useRef`). |
| `vite` (`^8.0.12`) & `@vitejs/plugin-react` | Dev server (port `5173`) and production bundler (`vite.config.js`). |
| `tailwindcss` (`^4.3.0`) & `@tailwindcss/vite` | Utility-first CSS styling configured as a Vite plugin (`vite.config.js`). |
| `react-router-dom` (`^7.15.1`) | Client-side routing (`BrowserRouter` in `main.jsx`, `Routes`/`Route` in `App.jsx`). |
| `axios` (`^1.16.1`) | HTTP client with request/response interceptors for JWT attachment and `401` handling (`services/api.js`). |
| `react-hot-toast` (`^2.6.0`) | Global toast notifications mounted in `main.jsx`. |

### Backend (`server/package.json`)
| Library | Purpose in This Project |
|---|---|
| `express` (`^5.2.1`) | REST API framework, routing, and middleware pipeline (`server.js`). |
| `mongoose` (`^9.6.2`) | MongoDB ODM for schemas, validation, and `.populate()` joins (`models/`). |
| `jsonwebtoken` (`^9.0.3`) | Signing (`authController.js`) and verifying (`authMiddleware.js`) 7-day JWTs. |
| `bcryptjs` (`^3.0.3`) | Password hashing (10 salt rounds) and comparison (`authController.js`). |
| `dotenv` (`^17.4.2`) | Loads `.env` environment variables (`server.js`, `cloudinary.js`, `sendEmail.js`). |
| `cors` (`^2.8.6`) | Restricts cross-origin requests to `http://localhost:5173` and `CLIENT_URL` (`server.js`). |
| `express-rate-limit` (`^8.5.2`) | Limits `/api` routes to 100 requests per 15 minutes per IP (`server.js`). |
| `express-mongo-sanitize` (`^2.2.0`) | Strips MongoDB operator injection (`$`, `.`) from `body`, `params`, `headers`, `query` (`server.js`). |
| `multer` (`^2.1.1`) | Parses `multipart/form-data` for image uploads, enforcing 5MB size and MIME-type limits (`cloudinary.js`). |
| `cloudinary` (`^1.41.3`) & `multer-storage-cloudinary` (`^4.0.0`) | Streams uploaded images directly to the `claimit` Cloudinary folder (`cloudinary.js`). |
| `nodemailer` (`^10.0.10`) | Sends HTML emails through Gmail SMTP (`sendEmail.js`). |
| `nodemon` (`^3.1.14`, dev) | Auto-restarts `server.js` during `npm run dev`. |

---

## 3. Folder Structure and Architecture

ClaimIt is a **decoupled Client–Server MERN application** with two independent apps in one repository:

```text
claimit/
├── README.md
├── client/                          # React + Vite SPA (port 5173)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/                      # Static assets (claimit-logo.png, favicon.png)
│   └── src/
│       ├── main.jsx                 # Entry: BrowserRouter, AuthProvider, Toaster
│       ├── App.jsx                  # Layout (Navbar, Footer, ScrollToTop) + Routes
│       ├── index.css / App.css
│       ├── assets/                  # Bundled static assets
│       ├── context/
│       │   └── AuthContext.jsx      # Global user state, login(), logout()
│       ├── services/
│       │   └── api.js               # Axios instance + JWT & 401 interceptors
│       ├── components/              # Reusable UI (Navbar, Footer, ItemCard, ClaimsPanel, ProtectedRoute, ScrollToTop)
│       └── pages/                   # Route-level pages (Home, Items, ItemDetail, PostItem, MyPosts, MyClaims, Login, Register, NotFound)
└── server/                          # Node.js + Express REST API (port 5000)
    ├── package.json
    ├── server.js                    # App setup, security middleware, route mounting, DB start
    ├── models/                      # Mongoose schemas (User.js, Item.js, Claim.js)
    ├── routes/                      # Express routers (authRoutes.js, itemRoutes.js, claimRoutes.js)
    ├── middleware/                  # Auth guard (authMiddleware.js)
    ├── controllers/                 # Business logic (authController.js, itemController.js, claimController.js)
    └── utils/                       # Integrations (cloudinary.js, sendEmail.js)
```

### Architecture Flow
- **Frontend:** `Pages` & `Components` → read auth state from `AuthContext.jsx` → make HTTP calls through `services/api.js`.
- **Backend (Layered MVC-style):** `server.js` (global middleware) → `routes/` → `middleware/authMiddleware.js` (when protected) → `controllers/` → `models/` (MongoDB) + `utils/` (Cloudinary/Nodemailer).
- **Database:** MongoDB stores three collections (`users`, `items`, `claims`) linked by `ObjectId` references.

---

## 4. Database Models, Fields, Relationships, and Indexes

### `User` (`server/models/User.js`)
| Field | Type | Constraints / Default |
|---|---|---|
| `name` | `String` | `required`, `trim: true` |
| `email` | `String` | `required`, `unique: true`, `lowercase: true`, `trim: true` |
| `password` | `String` | `required`, `minlength: 6` |
| `createdAt` / `updatedAt` | `Date` | Auto-managed via `{ timestamps: true }` |

### `Item` (`server/models/Item.js`)
| Field | Type | Constraints / Default |
|---|---|---|
| `title` | `String` | `required`, `trim: true` |
| `description` | `String` | `required` |
| `category` | `String` | `required`, `enum: ['Electronics', 'Clothing', 'Books', 'Accessories', 'Other']` |
| `type` | `String` | `required`, `enum: ['lost', 'found']` |
| `imageURL` | `String` | `default: ''` |
| `location` | `String` | `required` |
| `date` | `Date` | `required` |
| `status` | `String` | `enum: ['active', 'resolved']`, `default: 'active'` |
| `postedBy` | `ObjectId` | `ref: 'User'`, `required` |
| `createdAt` / `updatedAt` | `Date` | Auto-managed via `{ timestamps: true }` |

### `Claim` (`server/models/Claim.js`)
| Field | Type | Constraints / Default |
|---|---|---|
| `item` | `ObjectId` | `ref: 'Item'`, `required` |
| `claimedBy` | `ObjectId` | `ref: 'User'`, `required` |
| `status` | `String` | `enum: ['pending', 'approved', 'rejected']`, `default: 'pending'` |
| `createdAt` / `updatedAt` | `Date` | Auto-managed via `{ timestamps: true }` |

### Relationships
- **User 1 → N Items:** `Item.postedBy` references `User._id`.
- **Item 1 → N Claims:** `Claim.item` references `Item._id` (cascade-deleted in `itemController.js` `deleteItem` via `Claim.deleteMany({ item: item._id })`).
- **User 1 → N Claims:** `Claim.claimedBy` references `User._id`.

### Indexes
- `User.email` has `unique: true` (creates a unique index in MongoDB).
- Additional custom/compound/text indexes (e.g., on `Item.postedBy`, `Claim.item`, or text search fields): **Not found**.

---

## 5. All API Routes

All routes are mounted in `server/server.js` under `/api/auth`, `/api/items`, and `/api/claims`.

### Auth Routes (`server/routes/authRoutes.js` → `authController.js`)
| Method | Path | Purpose | Login Required |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user, hash password, return user + JWT | No |
| `POST` | `/api/auth/login` | Verify email/password, return user + JWT | No |

### Item Routes (`server/routes/itemRoutes.js` → `itemController.js`)
| Method | Path | Purpose | Login Required |
|---|---|---|---|
| `GET` | `/api/items/stats` | Return `{ totalItems, resolvedItems, totalUsers, totalClaims }` | No |
| `GET` | `/api/items/my` | Return items posted by the logged-in user | Yes (`protect`) |
| `GET` | `/api/items` | List all items with optional `?search`, `?type`, `?category`, `?status` | No |
| `GET` | `/api/items/:id` | Get a single item populated with `postedBy` (`name`, `email`) | No |
| `POST` | `/api/items` | Create an item with optional `image` upload (`upload.single('image')`) | Yes (`protect`) |
| `PUT` | `/api/items/:id` | Update an item (owner only) | Yes (`protect` + owner check) |
| `DELETE` | `/api/items/:id` | Delete an item and cascade-delete its claims (owner only) | Yes (`protect` + owner check) |

### Claim Routes (`server/routes/claimRoutes.js` → `claimController.js`)
| Method | Path | Purpose | Login Required |
|---|---|---|---|
| `POST` | `/api/claims/:itemId` | Submit a claim on an item and email the owner | Yes (`protect`) |
| `PUT` | `/api/claims/:id/approve` | Approve a claim, mark item `resolved`, email claimant | Yes (`protect` + owner check) |
| `PUT` | `/api/claims/:id/reject` | Reject a claim and email claimant | Yes (`protect` + owner check) |
| `GET` | `/api/claims/:itemId` | Get all claims for a given item | Yes (`protect`, *no owner check in controller*) |
| `GET` | `/api/claims/my/all` | Get all claims submitted by the logged-in user | Yes (`protect`) |

---

## 6. Authentication and Authorization Flow

### Token Storage
- **Where stored:** Browser `localStorage` under two keys in `client/src/context/AuthContext.jsx`:
  - `localStorage.getItem('token')` — raw JWT string
  - `localStorage.getItem('user')` — JSON-stringified `{ _id, name, email, token }`

### Step-by-Step Flow
1. **Register / Login (`LoginPage.jsx` / `RegisterPage.jsx` → `authController.js`):**
   - Frontend sends credentials via `api.post('/auth/login' | '/auth/register')`.
   - Backend hashes password with `bcryptjs` (`genSalt(10)`) on register, or verifies with `bcrypt.compare` on login.
   - `generateToken(user._id)` signs `{ id: userId }` with `JWT_SECRET` (`expiresIn: '7d'`).
   - Backend returns `{ _id, name, email, token }`.
2. **Client Persistence (`AuthContext.jsx`):**
   - `login(userData)` saves `token` and `user` to `localStorage` and updates React `user` state.
   - On page reload, `AuthProvider`'s `useEffect` reads `localStorage.getItem('user')` to restore `user` state while `loading` flips from `true` to `false`.
3. **Protected Frontend Routes (`ProtectedRoute.jsx`):**
   - Wraps `/post-item`, `/my-posts`, and `/my-claims` in `App.jsx`.
   - Redirects to `/login` (`<Navigate to="/login" replace />`) if `!user`.
4. **Automatic Token Attachment (`client/src/services/api.js`):**
   - Axios request interceptor reads `localStorage.getItem('token')` and sets `Authorization: Bearer <token>` on every outgoing request.
5. **Backend Authentication (`server/middleware/authMiddleware.js`):**
   - `protect` checks for `Authorization: Bearer <token>`.
   - Calls `jwt.verify(token, process.env.JWT_SECRET)`, sets `req.user = decoded` (containing `{ id }`), and calls `next()`. Returns `401` if missing/invalid/expired.
6. **Backend Authorization (Ownership Checks):**
   - `updateItem` and `deleteItem` (`itemController.js`) verify `item.postedBy.toString() === req.user.id` (returns `403` otherwise).
   - `approveClaim` and `rejectClaim` (`claimController.js`) verify `claim.item.postedBy._id.toString() === req.user.id` (returns `403` otherwise).
7. **Global Token Expiry Handling (`services/api.js`):**
   - Axios response interceptor catches any `401` response, clears `token` and `user` from `localStorage`, and redirects via `window.location.href = '/login'`.

---

## 7. Data Flow of the 3 Most Important Features

### 1. Reporting a Lost/Found Item with Image Upload
1. **UI (`PostItemPage.jsx`):** User selects `lost`/`found`, fills `title`, `description`, `category`, `location`, `date`, and optionally picks an image (`handleImageChange` validates `<= 5MB` and creates a preview via `URL.createObjectURL`).
2. **Request (`PostItemPage.jsx` → `api.js`):** `handleSubmit` packs fields + `image` into a `FormData` object and calls `api.post('/items', data)`. Axios attaches the `Bearer` token.
3. **Upload Middleware (`itemRoutes.js` → `cloudinary.js`):** `protect` verifies JWT; `upload.single('image')` (Multer + `CloudinaryStorage`) validates MIME type (`jpg`, `jpeg`, `png`, `webp`) and 5MB limit, then streams the file to Cloudinary's `claimit` folder, setting `req.file.path` to the CDN URL.
4. **Controller & DB (`itemController.js`):** `createItem` reads `req.file.path` as `imageURL` and calls `Item.create({ ..., postedBy: req.user.id })`, returning `201`.
5. **UI Feedback (`PostItemPage.jsx`):** Shows `toast.success('Item posted successfully!')` and navigates to `/my-posts`.

### 2. Browsing, Searching, and Filtering Items
1. **UI (`ItemsPage.jsx`):** User types in the search box or changes `typeFilter` / `categoryFilter`.
2. **Debounce (`ItemsPage.jsx`):** `useEffect` waits `400ms` after the last state change before calling `fetchItems()`.
3. **Request (`ItemsPage.jsx` → `api.js`):** Sends `GET /api/items` with query params `{ search, type, category }`.
4. **Controller & DB (`itemController.js`):** `getAllItems` builds a Mongoose `filter` object (using case-insensitive `$regex` `$or` across `title`, `description`, `location`), queries `Item.find(filter).populate('postedBy', 'name email').sort({ createdAt: -1 })`, and returns JSON.
5. **Render (`ItemsPage.jsx` → `ItemCard.jsx`):** Maps items into `ItemCard` components linking to `/items/:id`.

### 3. Submitting and Approving a Claim (with Email & Contact Reveal)
1. **Claim Click (`ItemDetailPage.jsx`):** Authenticated non-owner clicks `"Claim This Item"` → `api.post('/claims/${id}')`.
2. **Claim Creation (`claimController.js`):** `createClaim` checks that the item exists, isn't owned by `req.user.id`, isn't `'resolved'`, and hasn't already been claimed by `req.user.id`. Creates a `Claim` (`status: 'pending'`) and calls `sendEmail()` to notify `item.postedBy.email`.
3. **Owner Review (`MyPostsPage.jsx` → `ClaimsPanel.jsx`):** Owner opens `/my-posts`; `ClaimsPanel` fetches `GET /api/claims/${itemId}`. Clicking `"Approve"` triggers `window.confirm` then `api.put('/claims/${claimId}/approve')`.
4. **Approval & Resolution (`claimController.js`):** `approveClaim` verifies ownership, sets `claim.status = 'approved'`, updates the `Item` to `status: 'resolved'`, and emails the claimant with `claim.item.postedBy.name` and `email`.
5. **Contact Reveal (`MyClaimsPage.jsx`):** When the claimant visits `/my-claims` (`GET /api/claims/my/all`), approved claims render a green card displaying `claim.item.postedBy.name` and a `mailto:` link.

---

## 8. React: Components, State Management, Routing, and API Calls

- **Entry & Providers (`main.jsx`):** Wraps `<App />` in `<StrictMode>`, `<BrowserRouter>`, `<AuthProvider>`, and `<Toaster />`.
- **Routing (`App.jsx`):**
  - Public: `/`, `/items`, `/items/:id`, `/login`, `/register`, `*` (`NotFoundPage`).
  - Protected (`ProtectedRoute.jsx`): `/post-item`, `/my-posts`, `/my-claims`.
- **State Management:**
  - Global auth state via React Context (`AuthContext.jsx` exposing `{ user, login, logout, loading }`). No Redux/Zustand is used.
  - Local component state (`useState`, `useEffect`) for page data, loading skeletons, filters, and modals/dropdowns.
- **Main Components (`client/src/components/`):**
  - `Navbar.jsx`: Sticky header, active `NavLink`s, user avatar dropdown, responsive mobile menu.
  - `Footer.jsx`: Brand info, social links, navigation links.
  - `ItemCard.jsx`: Card preview with image fallback, type/status badges, location, and date.
  - `ClaimsPanel.jsx`: Embedded inside `MyPostsPage.jsx` per item to list and approve/reject claims.
  - `ProtectedRoute.jsx`: Auth gate redirecting unauthenticated users to `/login`.
  - `ScrollToTop.jsx`: Resets scroll on route change and renders a floating scroll-to-top button when `window.scrollY > 300`.
- **API Calls (`services/api.js`):** Single Axios instance with `baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'` and interceptors for auth headers and `401` auto-logout.

---

## 9. Error Handling, Validation, and Security Measures

### Validation
- **Frontend:** HTML5 `required` attributes on forms (`LoginPage.jsx`, `RegisterPage.jsx`, `PostItemPage.jsx`), client-side 5MB image size check (`PostItemPage.jsx`), and disabled submit if `type` is unselected.
- **Backend:** Mongoose schema validation (`required`, `enum`, `minlength: 6` on password, `unique` on email in `models/`), Multer file size (5MB) and MIME-type filter (`cloudinary.js`), and business-rule checks in `claimController.js` (no self-claim, no claiming resolved items, no duplicate claims).

### Error Handling
- **Backend:** Controllers wrap async logic in `try/catch` and return `400`/`401`/`403`/`404`/`500` JSON `{ message }`. `itemRoutes.js` has a router-level error handler for `multer.MulterError` and file-type errors. `sendEmail.js` catches email errors silently so email failures do not crash claim requests.
- **Frontend:** `try/catch` around `api` calls displays errors via `toast.error(...)` or inline error states; `api.js` globally handles `401` responses.

### Security Measures Implemented
- **Password Hashing:** `bcryptjs` with 10 salt rounds (`authController.js`).
- **JWT Auth:** Signed tokens with 7-day expiry (`authController.js`, `authMiddleware.js`).
- **CORS:** Restricted to `http://localhost:5173` and `process.env.CLIENT_URL` (`server.js`).
- **Rate Limiting:** `express-rate-limit` on `/api` (100 requests / 15 min per IP) with `app.set('trust proxy', 1)` (`server.js`).
- **NoSQL Injection Prevention:** `express-mongo-sanitize` applied to `req.body`, `req.params`, `req.headers`, `req.query` (`server.js`).

---

## 10. Third-Party Services and Deployment Setup

### Third-Party Services
1. **MongoDB / MongoDB Atlas:** Primary database connected via `MONGO_URI` (`server.js`).
2. **Cloudinary:** Cloud image storage & CDN (`claimit` folder) configured in `server/utils/cloudinary.js`.
3. **Gmail (via Nodemailer):** Transactional SMTP email service (`service: 'gmail'`, `family: 4` IPv4 forced) in `server/utils/sendEmail.js`.
4. **Unsplash:** External image URLs used directly in `HomePage.jsx` and `Footer.jsx`.

### Required Environment Variables (Names Only)
- **Server (`server/.env`):** `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `PORT`, `CLIENT_URL`, `EMAIL_USER`, `EMAIL_PASS`.
- **Client (`client/.env`):** `VITE_API_URL` (falls back to `http://localhost:5000/api` in `services/api.js`).

### Deployment Setup
- Deployment config files (`vercel.json`, `render.yaml`, `Dockerfile`, CI/CD workflows): **Not found** in the repository.
- Per `README.md`, the intended setup is **Vercel** for `client/` (`npm run build` → `dist`) and **Render** for `server/` (`npm install --legacy-peer-deps` → `node server.js`), with `app.set('trust proxy', 1)` in `server.js` and `family: 4` in `sendEmail.js` added specifically for Render hosting.

---

## 11. Challenging or Unusual Parts of the Code

1. **`--legacy-peer-deps` Required on Server:** `server/package.json` pairs `multer` (`^2.1.1`) with `multer-storage-cloudinary` (`^4.0.0`), which expects an older `multer` peer dependency, requiring `--legacy-peer-deps` during install (`README.md`).
2. **Express 5 Compatibility Workaround for `express-mongo-sanitize`:** In `server/server.js` (lines 30–36), instead of `app.use(mongoSanitize())`, it manually calls `mongoSanitize.sanitize(...)` on `body`, `params`, `headers`, and `query` inside a custom middleware (Express 5 makes `req.query` a read-only getter, which breaks the default middleware).
3. **`family: 4` in Nodemailer (`sendEmail.js`):** Forces IPv4 DNS resolution for Gmail SMTP because some cloud hosts (like Render) have IPv6 connectivity issues with Gmail.
4. **Explicit `dotenv.config()` + `import 'dotenv/config'`:** Loaded at the top of `server.js`, `cloudinary.js`, and `sendEmail.js` because ES Module `import` statements are hoisted and execute before `server.js`'s body runs.
5. **Route Ordering in `App.jsx`:** `<Route path="*" element={<NotFoundPage />} />` (line 34) is placed *above* `<Route path="/my-claims" ... />` (line 35). React Router v6/v7 ranks static routes higher than `*`, so `/my-claims` still works, though placing `*` last is standard practice.

---

## 12. Bugs, Weaknesses, Security Gaps, and Possible Improvements

### Security Gaps
1. **Missing Ownership Check on `GET /api/claims/:itemId` (`claimController.js`):** `getClaimsForItem` uses `protect` (any logged-in user) but does **not** verify that `req.user.id` owns `itemId`. Any authenticated user can query claims on another user's item and view claimants' names and emails.
2. **Mass Assignment in `updateItem` (`itemController.js`):** `Item.findByIdAndUpdate(req.params.id, req.body, ...)` passes raw `req.body`, allowing an owner to overwrite `postedBy`, `status`, or `imageURL` arbitrarily. Should whitelist editable fields.
3. **Unescaped `$regex` in Search (`itemController.js`):** `getAllItems` passes raw `search` into `$regex: search`. Special regex characters (e.g., `(`, `[`, `*`) can cause MongoDB regex errors (`500`) or slow regex evaluation.
4. **JWT Stored in `localStorage` (`AuthContext.jsx`):** Vulnerable to XSS compared to `HttpOnly` cookies.
5. **Missing `helmet` & Request Body Size Limits:** `server.js` does not use `helmet` for HTTP security headers.

### Bugs & Logic Weaknesses
1. **Case-Sensitive Login Lookup (`authController.js`):** `login` queries `User.findOne({ email })` without `.toLowerCase().trim()`. If a user types uppercase letters at login, it fails to match the lowercased email stored by the schema.
2. **Unhandled Missing Fields Before `bcrypt.hash` (`authController.js`):** In `register`, if `password` is missing/`undefined`, `bcrypt.hash(password, salt)` throws a `500` error before Mongoose validation runs.
3. **Orphaned Pending Claims on Approval (`claimController.js`):** `approveClaim` sets one claim to `'approved'` and the item to `'resolved'`, but leaves any other `'pending'` claims on that item as `'pending'` instead of auto-rejecting them. Also, `approveClaim`/`rejectClaim` do not guard against re-actioning an already approved/rejected claim, nor against `claim.item` being `null`.
4. **Cloudinary Image Leak on Item Deletion (`itemController.js`):** `deleteItem` removes the item and its claims from MongoDB, but never deletes the image from Cloudinary.
5. **Email Sent Synchronously (`claimController.js`):** `await sendEmail(...)` blocks the HTTP response until Gmail SMTP completes.
6. **Public `email` Exposed in `getAllItems` / `getItemById` (`itemController.js`):** Both endpoints `.populate('postedBy', 'name email')`, exposing the item owner's email in the API response even before any claim is approved (though the UI only displays `postedBy.name`).

### Incomplete Features & Missing Pieces
- **Automated Tests:** **Not found** (`server/package.json` `"test"` script exits with error; no test files in `client/` or `server/`).
- **Edit Item UI:** `PUT /api/items/:id` exists on the backend, but no edit form/button exists in the frontend (**Not found**).
- **Pagination:** `getAllItems` returns all matching documents at once (`README.md` lists pagination under Future Improvements).
- **Client `ErrorBoundary` & Global Express Error Middleware:** **Not found**.
