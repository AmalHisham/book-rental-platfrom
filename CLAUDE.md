# Book Rental Platform

## Purpose
A learning project to understand the full stack — Express, MongoDB, React, Redux, React Query, Axios.
Same patterns as the plant-rental-platform but simpler. No payments, no OAuth, no image upload, no email, no cart.
Frontend is the main focus. Backend is minimal — write it once and move on.

## Stack
- Backend: Express (JavaScript), MongoDB, Mongoose, Joi, Bcryptjs, JWT, Helmet
- Frontend: React (JavaScript), Redux Toolkit, React Query (TanStack), React Router v7, Tailwind CSS v4, Vite, Axios

## What's Included vs Plant Project

| Feature | Plant Project | Book Project |
|---|---|---|
| JWT access token | ✅ | ✅ |
| Refresh token | ✅ | ✅ |
| Joi validation | ✅ | ✅ |
| catchAsync / AppError | ✅ | ✅ |
| RBAC / authorizeRoles | ✅ | ✅ (user, admin only) |
| React Query (useQuery) | ✅ | ✅ |
| React Query (useMutation) | ✅ | ✅ |
| Redux + authSlice | ✅ | ✅ |
| Axios interceptors | ✅ | ✅ (with refresh logic) |
| React Router + ProtectedRoute | ✅ | ✅ |
| AdminRoute | ✅ | ✅ |
| Tailwind | ✅ | ✅ |
| Cart | ✅ | ❌ removed |
| Razorpay payments | ✅ | ❌ removed |
| Google OAuth | ✅ | ❌ removed |
| Image upload (Cloudinary) | ✅ | ❌ removed |
| Email (Nodemailer) | ✅ | ❌ removed |

## Pages (Frontend)
1. `LoginPage.jsx` — form, Redux dispatch, authSlice
2. `RegisterPage.jsx` — form, POST request
3. `BooksPage.jsx` — useQuery, list books, filter by genre
4. `BookDetailsPage.jsx` — useQuery by ID, conditional rendering
5. `RentPage.jsx` — useMutation, form (startDate, endDate), POST order
6. `MyOrdersPage.jsx` — useQuery, list user's orders
7. `AdminBooksPage.jsx` — add/delete books, useMutation, AdminRoute

## Folder Structure

### Backend
```
backend/src/
├── index.js                        ← server entry point
├── app.js                          ← Express app setup
├── utils/
│   ├── AppError.js                 ← custom error class
│   └── catchAsync.js               ← async error wrapper
├── middlewares/
│   ├── auth.middleware.js           ← JWT verification + authorizeRoles
│   └── error.middleware.js         ← global error handler
└── modules/
    └── <feature>/
        ├── <feature>.schema.js     ← mongoose schema
        ├── <feature>.model.js      ← mongoose model
        ├── <feature>.validation.js ← all Joi schemas
        ├── <feature>.service.js    ← all business logic
        ├── <feature>.controller.js ← validate input, call service, send response
        └── <feature>.routes.js     ← route definitions
```

### Frontend
```
frontend/src/
├── main.jsx
├── App.jsx                         ← route definitions
├── api/
│   └── axiosInstance.js            ← global Axios config + interceptors + refresh logic
├── store/
│   └── index.js                    ← Redux store
├── components/                     ← shared components
│   ├── ProtectedRoute.jsx
│   └── AdminRoute.jsx
└── features/
    └── <feature>/
        ├── components/             ← page and UI components
        ├── hooks/
        │   └── <feature>Queries.js ← React Query hooks (useQuery + useMutation)
        ├── utils/
        │   └── <feature>Api.js     ← Axios API calls
        └── <feature>Slice.js       ← Redux slice (only for auth)
```

## Backend Rules
- Always validate with Joi — all schemas in `<feature>.validation.js`
- Validate req.body, req.params, req.query in controller
- Never put business logic in controllers — controllers only validate + respond
- All business logic goes in service files
- Always wrap route handlers with catchAsync
- Never use try-catch in controllers — handled by global error middleware
- Never hard delete records — always use `isDeleted: true`
- Separate mongoose schema (schema.js) from model (model.js)

## Database Rules
- Use `{ returnDocument: 'after' }` in findByIdAndUpdate — never `{ new: true }` (deprecated in Mongoose 8+)

## Auth Rules
- Access token expires: 15m (signed with JWT_SECRET)
- Refresh token expires: 15d (signed with JWT_REFRESH_SECRET, stored in DB)
- POST /api/auth/refresh-token → accepts { refreshToken }, returns new accessToken
- POST /api/auth/logout → protected, clears refreshToken in DB

## RBAC Rules
Roles: user, admin

Route permissions:
- POST/DELETE /api/books → admin only
- PATCH /api/orders/:id/status → admin only

Always use authorizeRoles() middleware on protected routes.
Never hardcode role checks inside controllers.

## Environment Variables
```
PORT=5000
MONGO_URI=mongodb://...
JWT_SECRET=...
JWT_REFRESH_SECRET=...
```

## Build Phases

### Phase 1 — Project Setup ✅
- Backend: npm init, install dependencies, create index.js + app.js
- Frontend: vite init, install dependencies, create axiosInstance.js + store/index.js

### Phase 2 — Auth Backend ❌
- AppError.js, catchAsync.js, error.middleware.js
- user.schema.js, user.model.js (name, email, password, role, refreshToken, isDeleted)
- user.validation.js (register + login Joi schemas)
- user.service.js (register, login, refreshToken, logout)
- user.controller.js
- user.routes.js
- auth.middleware.js (verifyToken, authorizeRoles)

### Phase 3 — Auth Frontend ❌
- authSlice.js (Redux — store user + accessToken + refreshToken)
- store/index.js
- authApi.js (login, register, logout, refreshToken axios calls)
- LoginPage.jsx, RegisterPage.jsx
- ProtectedRoute.jsx, AdminRoute.jsx

### Phase 4 — Books Backend ❌
- book.schema.js, book.model.js (title, author, genre, pricePerDay, isDeleted)
- book.validation.js
- book.service.js (getAll with genre filter, getById, create, softDelete)
- book.controller.js
- book.routes.js (GET all + GET by id → public; POST + DELETE → admin only)

### Phase 5 — Books Frontend ❌
- booksApi.js (getBooks, getBookById, createBook, deleteBook)
- bookQueries.js (useQuery + useMutation)
- BooksPage.jsx (list books, filter by genre)
- BookDetailsPage.jsx (book info + Rent button)
- AdminBooksPage.jsx (add/delete books)

### Phase 6 — Orders Backend ❌
- order.schema.js (user, book, startDate, endDate, totalPrice, status)
- order.service.js (createOrder, myOrders, getById, updateStatus)
- order.controller.js
- order.routes.js (POST → user; GET my-orders → user; PATCH status → admin)

### Phase 7 — Orders Frontend ❌
- ordersApi.js (createOrder, getMyOrders, getOrderById)
- orderQueries.js (useQuery + useMutation)
- RentPage.jsx (form: startDate + endDate, submit creates order)
- MyOrdersPage.jsx (list user's orders with status)

## Reference Project
Plant rental platform is at: c:\Users\91999\Desktop\Programmes\plant-rental-platform
When stuck, look at how the same pattern is implemented there.
```
Plant  → Book  (simpler — no images, no category filters beyond genre)
Order  → Order (simpler — no deposit, no damage, no payment)
User   → User  (simpler — no OAuth, no email, no password reset)
Cart   → not used
```
