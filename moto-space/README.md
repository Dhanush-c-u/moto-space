# 🏍️ Moto Space — Full Stack Project

A motorcycle community social media landing page with Node.js + Express backend, MongoDB database, and email subscription system.

---

## 📁 Project Structure

```
moto-space/
├── frontend/
│   ├── index.html          ← Main landing page
│   ├── css/
│   │   └── style.css       ← All styles
│   ├── js/
│   │   └── main.js         ← Frontend logic + API calls
│   └── pages/              ← Future pages (contact, about etc.)
│
├── backend/
│   ├── server.js           ← Express app entry point
│   ├── package.json        ← Dependencies
│   ├── .env.example        ← Copy to .env and fill in values
│   ├── routes/
│   │   ├── subscribeRoutes.js
│   │   ├── contactRoutes.js
│   │   └── adminRoutes.js
│   ├── controllers/
│   │   ├── subscribeController.js
│   │   ├── contactController.js
│   │   └── adminController.js
│   ├── models/
│   │   ├── Subscriber.js
│   │   └── Contact.js
│   ├── middleware/
│   │   └── authMiddleware.js   ← JWT protection
│   └── config/
│       └── mailer.js           ← Nodemailer (Gmail)
│
└── README.md
```

---

## 🚀 Local Setup (Step by Step)

### 1. Install Node.js
Download from https://nodejs.org (LTS version)

### 2. Clone / Download this project
```bash
cd moto-space/backend
```

### 3. Install dependencies
```bash
npm install
```

### 4. Set up environment variables
```bash
cp .env.example .env
```
Open `.env` and fill in:
- Your MongoDB Atlas URI
- Gmail + App Password
- A strong JWT secret

### 5. Set up MongoDB Atlas (free)
1. Go to https://cloud.mongodb.com
2. Create a free cluster
3. Click "Connect" → "Drivers" → copy the URI
4. Paste into `.env` as `MONGO_URI`

### 6. Set up Gmail App Password
1. Go to your Google Account → Security
2. Enable 2-Step Verification
3. Search "App Passwords" → create one for "Mail"
4. Paste the 16-char password into `.env` as `EMAIL_PASS`

### 7. Run the server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

### 8. Open the site
Visit: http://localhost:5000

---

## 🌐 Deploy to Render.com (Free Hosting)

Render is the easiest free host for Node.js apps in India.

### Steps:
1. Push your project to GitHub
2. Go to https://render.com → "New Web Service"
3. Connect your GitHub repo
4. Set:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add all your `.env` variables in the "Environment" tab
6. Click Deploy — your site is live!

### Free domain example:
```
https://moto-space.onrender.com
```

---

## 🌍 Custom Domain (motospace.in)

1. Buy domain from BigRock / GoDaddy India (~₹600/year)
2. In Render dashboard → Settings → Custom Domain
3. Add your domain and copy the CNAME record
4. In your domain registrar's DNS settings, add that CNAME
5. Wait 10–30 minutes → your site is live on your domain with free HTTPS

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/subscribe | Subscribe email | None |
| POST | /api/subscribe/unsubscribe | Unsubscribe | None |
| POST | /api/contact | Send contact message | None |
| POST | /api/admin/login | Admin login → JWT token | None |
| GET | /api/admin/stats | Dashboard stats | JWT |
| GET | /api/admin/subscribers | All subscribers | JWT |
| GET | /api/admin/messages | All contact messages | JWT |

---

## 🔐 Admin Access

To view subscribers and messages, call the login endpoint:

```bash
POST /api/admin/login
{
  "email": "admin@motospace.in",
  "password": "YourAdminPassword"
}
```

Returns a JWT token. Use it as:
```
Authorization: Bearer <token>
```

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | HTML, CSS, Vanilla JS |
| Backend | Node.js + Express |
| Database | MongoDB Atlas (free) |
| Email | Nodemailer + Gmail |
| Auth | JWT |
| Hosting | Render.com (free) |
| Domain | BigRock / GoDaddy (.in) |
