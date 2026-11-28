# Campus Lost & Found Portal

A web-based application that helps students and administrators manage lost and found belongings within a campus.

## Live Application

- **Frontend:** https://campus-lost-and-found-frontend-v1lw.onrender.com
- **Backend:** https://campus-lost-and-found-1-k6dt.onrender.com
- **GitHub Repository:** https://github.com/thanushc-29-art/Campus-Lost-and-Found

## Project Overview

The Campus Lost & Found Portal provides a centralized platform where students can report lost or found items, search for belongings, and submit claims to recover items. Administrators can manage reported items and review claims.

## Features

### Student Features
- Student registration and login
- Report lost and found items
- Browse and search reported items
- Filter items by category
- View personal reported items
- Submit claims for found items
- Track claim status

### Admin Features
- Admin dashboard
- Manage reported items
- View submitted claims
- Approve or reject claims
- Monitor item and claim statistics

## Technologies Used

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JSON Web Token (JWT) |
| API Testing | Postman |
| Code Editor | Visual Studio Code |
| Deployment | Render |
| Version Control | Git and GitHub |

## Project Structure

```text
Campus-Lost-and-Found/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── report.html
│   └── dashboard.html
├── postman/
├── .gitignore
├── package.json
└── package-lock.json
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/thanushc-29-art/Campus-Lost-and-Found.git
```

2. Open the project folder:

```bash
cd Campus-Lost-and-Found
```

3. Install dependencies:

```bash
npm install
```

4. Configure the environment variables in a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the backend server:

```bash
node backend/server.js
```

6. Open the frontend using a local development server, such as the VS Code Live Server extension.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/users/register` | Register a student |
| POST | `/api/users/login` | Login |
| GET | `/api/items` | Retrieve all items |
| POST | `/api/items` | Create an item |
| GET | `/api/items/my-items` | Retrieve personal items |
| PUT | `/api/items/:id` | Update an item |
| DELETE | `/api/items/:id` | Delete an item |
| POST | `/api/claims` | Submit a claim |
| GET | `/api/claims/my-claims` | Retrieve personal claims |
| GET | `/api/claims` | Admin: retrieve claims |
| PATCH | `/api/claims/:id/review` | Admin: review a claim |

Protected endpoints require authentication. Admin endpoints require administrator authorization.

## Database

MongoDB Atlas is used to store application data, including:
- User information and roles
- Lost and found item details
- Claim information and statuses

## Testing

The REST APIs were tested using Postman. Testing included:
- User registration and login
- Item creation, retrieval, updating and deletion
- Claim submission and retrieval
- Admin claim approval
- Authentication and authorization checks

## Deployment

The application is deployed using Render.

- Frontend: https://campus-lost-and-found-frontend-v1lw.onrender.com
- Backend: https://campus-lost-and-found-1-k6dt.onrender.com

## Author

**Student Project – B.Tech Third Semester**  
**Course:** Full Stack Development  
**Academic Session:** 2026–2027

## License

This project was developed for academic purposes as part of the Full Stack Development course.