# JAS - Modern SaaS Platform

A premium, production-ready full-stack SaaS platform built with Node.js, Express, MongoDB, and vanilla HTML/CSS/JS.

## Features

- Modern glassmorphism UI with dark/light mode
- Mobile-first responsive design
- Secure authentication (JWT + bcrypt)
- MongoDB integration (Users, Settings, Contact)
- RESTful API with security middleware
- Dashboard, Profile, and Settings pages
- SEO optimized with meta tags and sitemap
- WCAG-friendly accessibility

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose
- **Security:** Helmet, Rate Limiting, CORS, XSS Protection

## Project Structure

```
jas/
  backend/
    config/          - Database configuration
    controllers/     - Route handlers
    middleware/      - Auth, error handling, validation
    models/          - Mongoose schemas
    routes/          - Express routes
    utils/           - Utility classes
    server.js        - Express server entry point
  frontend/
    css/             - Stylesheets
    js/              - Frontend JavaScript
    *.html           - HTML pages
  .env.example       - Environment variables template
  package.json       - Dependencies and scripts
  render.yaml        - Render deployment config
```

## Local Development

### Prerequisites
- Node.js >= 18
- MongoDB Atlas account (or local MongoDB)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/jas.git
cd jas
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the project root (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your values:
```
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/jas?retryWrites=true&w=majority
JWT_SECRET=your-random-secret-key-here
PORT=5000
NODE_ENV=development
```

5. Start the server:
```bash
npm start
```

6. Open http://localhost:5000 in your browser.

## Deploy to Render

### One-click deploy

1. Push the repository to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com/)
3. Click "New +" -> "Web Service"
4. Connect your GitHub repository
5. Render will auto-detect the settings from `render.yaml`
6. Add environment variables:
   - `MONGODB_URI` - Your MongoDB connection string
   - `JWT_SECRET` - A secure random string
7. Deploy!

### Manual deploy

1. Create a new Web Service on Render
2. Set:
   - **Name:** `jas`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node backend/server.js`
3. Add required environment variables
4. Deploy

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | JWT signing secret |
| `JWT_EXPIRES_IN` | No | Token expiry (default: 7d) |
| `JWT_COOKIE_EXPIRES_IN` | No | Cookie expiry in days (default: 7) |
| `PORT` | No | Server port (default: 5000) |
| `NODE_ENV` | No | Environment (development/production) |
| `CLIENT_URL` | No | Frontend URL for CORS |

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `PATCH /api/auth/update-password` - Update password

### Users
- `GET /api/users` - List users (admin)
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/update-me` - Update profile
- `DELETE /api/users/:id` - Deactivate user (admin)

### Settings
- `GET /api/settings` - Get user settings
- `PATCH /api/settings` - Update settings

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get messages (admin)
- `PATCH /api/contact/:id/read` - Mark as read (admin)

## Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Android Chrome)

## License

MIT
