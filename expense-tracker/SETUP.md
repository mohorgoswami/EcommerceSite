# Expense Tracker - Setup Instructions

Welcome to the complete Expense Tracker application! This guide will help you set up and run the project locally.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Firebase account
- Git

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd expense-tracker

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore database
5. Get your Firebase configuration

#### Frontend Firebase Config
1. Copy `frontend/.env.example` to `frontend/.env`
2. Fill in your Firebase configuration:

```env
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=your-app-id
```

#### Backend Firebase Config
1. Go to Firebase Console → Project Settings → Service Accounts
2. Generate a new private key (JSON file)
3. Copy `backend/.env.example` to `backend/.env`
4. Fill in your Firebase Admin configuration:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
```

### 3. Run the Application

#### Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```
Backend will run on http://localhost:5000

#### Start Frontend (Terminal 2)
```bash
cd frontend
npm start
```
Frontend will run on http://localhost:3000

## 🏗️ Project Structure

```
expense-tracker/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── store/           # Redux store and slices
│   │   ├── services/        # API services
│   │   ├── config/          # Firebase config
│   │   └── App.js
│   ├── public/
│   └── package.json
├── backend/                 # Node.js backend
│   ├── routes/             # API routes
│   ├── middleware/         # Express middleware
│   ├── config/             # Configuration files
│   └── server.js
├── vercel.json             # Deployment config
└── README.md
```

## 🎯 Features

### ✅ Completed Features
- User authentication (login/register/logout)
- Add, edit, delete expenses
- Real-time expense list with filters
- Dashboard with statistics
- Category-based expense tracking
- Data visualization with charts
- Responsive design
- Search and filter functionality
- Date range filtering
- Export capabilities

### 🔧 Tech Stack

**Frontend:**
- React.js 18
- Redux Toolkit
- React Router v6
- Chart.js & React-Chart.js-2
- Tailwind CSS
- React Toastify
- Firebase SDK

**Backend:**
- Node.js
- Express.js
- Firebase Admin SDK
- CORS, Helmet, Morgan
- Rate limiting

**Database & Auth:**
- Firebase Authentication
- Cloud Firestore

## 🚀 Deployment

### Deploy to Vercel

1. **Prepare for deployment:**
   ```bash
   # Build the frontend
   cd frontend
   npm run build
   ```

2. **Deploy using Vercel CLI:**
   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Deploy
   vercel
   ```

3. **Environment Variables:**
   Add these environment variables in Vercel dashboard:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_PRIVATE_KEY`
   - `FIREBASE_CLIENT_EMAIL`
   - `NODE_ENV=production`

### Deploy Backend to Railway/Render

1. **Railway:**
   - Connect your GitHub repo
   - Set environment variables
   - Deploy automatically

2. **Render:**
   - Connect your GitHub repo
   - Choose "Web Service"
   - Set build command: `cd backend && npm install`
   - Set start command: `cd backend && npm start`

## 📱 Usage

1. **Register/Login:** Create an account or sign in
2. **Add Expenses:** Use the "Add Expense" button or quick action
3. **View Dashboard:** See your spending overview and recent expenses
4. **Manage Expenses:** Edit or delete expenses from the expenses list
5. **Analytics:** View charts and spending patterns
6. **Filter & Search:** Use filters to find specific expenses

## 🔒 Security Features

- Firebase Authentication
- Token-based API authentication
- Input validation and sanitization
- Rate limiting
- CORS protection
- Helmet security headers

## 🐛 Troubleshooting

### Common Issues

1. **Firebase Authentication Error:**
   - Check your Firebase configuration
   - Ensure Authentication is enabled in Firebase Console
   - Verify API keys are correct

2. **Build Errors:**
   - Delete `node_modules` and run `npm install`
   - Check Node.js version (v18+)
   - Ensure all environment variables are set

3. **API Connection Issues:**
   - Verify backend is running on port 5000
   - Check CORS configuration
   - Ensure frontend proxy is configured

### Environment Setup

Make sure you have these files with correct values:
- `frontend/.env`
- `backend/.env`

## 📊 Database Schema

### Expenses Collection
```javascript
{
  id: "auto-generated",
  userId: "firebase-user-id",
  title: "Expense title",
  amount: 123.45,
  category: "Food & Dining",
  description: "Optional description",
  date: "2023-12-01",
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### Users Collection (Optional)
```javascript
{
  id: "firebase-user-id",
  preferences: {
    currency: "USD",
    theme: "light"
  },
  budget: {
    monthly: 2000,
    categories: {}
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the troubleshooting section
2. Review Firebase Console for errors
3. Check browser console for client-side errors
4. Review server logs for backend issues

---

**Happy expense tracking! 💰📊**