# Expense Tracker App

A full-featured expense tracking application built with modern web technologies.

## 🚀 Live Demo

[View Live Demo](https://your-expense-tracker.vercel.app) (Replace with your deployed URL)

## ✨ Features

- 🔐 **User Authentication** - Secure login/register with Firebase Auth
- 💰 **Expense Management** - Add, edit, delete, and categorize expenses
- 📊 **Data Visualization** - Interactive charts and analytics
- 🔍 **Advanced Filtering** - Search and filter by date, category, amount
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- 🎯 **Real-time Updates** - Instant synchronization across devices
- 📈 **Analytics Dashboard** - Track spending patterns and trends
- 🎨 **Modern UI** - Clean, intuitive interface with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React.js 18** - User interface framework
- **Redux Toolkit** - State management
- **React Router v6** - Client-side routing
- **Firebase Auth** - Authentication
- **Chart.js & React-Chart.js-2** - Data visualization
- **Tailwind CSS** - Styling framework
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Firebase Admin SDK** - Server-side Firebase integration
- **Firebase Firestore** - NoSQL database
- **CORS, Helmet, Morgan** - Security and logging middleware

### Database & Authentication
- **Firebase Authentication** - User management
- **Cloud Firestore** - Real-time database

### Deployment
- **Frontend**: Vercel
- **Backend**: Vercel Functions
- **Database**: Firebase Hosting

## 📁 Project Structure

```
expense-tracker/
├── frontend/                 # React.js application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Auth/        # Authentication components
│   │   │   ├── Dashboard/   # Dashboard components
│   │   │   ├── Expenses/    # Expense management
│   │   │   ├── Analytics/   # Charts and analytics
│   │   │   ├── Layout/      # Layout components
│   │   │   └── UI/          # Common UI components
│   │   ├── store/           # Redux store configuration
│   │   │   └── slices/      # Redux slices
│   │   ├── services/        # API and Firebase services
│   │   ├── config/          # Configuration files
│   │   └── App.js           # Main application component
│   ├── public/              # Static assets
│   └── package.json         # Dependencies and scripts
├── backend/                 # Node.js API server
│   ├── routes/             # Express route handlers
│   │   ├── auth.js         # Authentication routes
│   │   ├── expenses.js     # Expense CRUD operations
│   │   └── users.js        # User management
│   ├── middleware/         # Express middleware
│   │   ├── auth.js         # Authentication middleware
│   │   └── errorHandler.js # Error handling
│   ├── config/             # Server configuration
│   │   └── firebase.js     # Firebase Admin setup
│   └── server.js           # Main server file
├── vercel.json             # Vercel deployment config
├── SETUP.md                # Detailed setup instructions
├── DEVELOPMENT.md          # Development guide and scripts
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Firebase account

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd expense-tracker
```

### 2. Firebase Setup
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Generate service account credentials

### 3. Environment Configuration

**Frontend (.env):**
```env
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=your-app-id
```

**Backend (.env):**
```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR-KEY\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
```

### 4. Install Dependencies
```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

### 5. Start Development Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm start
```

Visit `http://localhost:3000` to see the application!

## 📖 Usage Guide

### Getting Started
1. **Register/Login** - Create an account or sign in with existing credentials
2. **Dashboard** - View your expense overview and recent transactions
3. **Add Expenses** - Click "Add Expense" to record new expenses
4. **Manage Expenses** - Edit or delete expenses from the expenses list
5. **Analytics** - View spending patterns and category breakdowns
6. **Filter Data** - Use filters to find specific expenses or date ranges

### Key Features

#### Expense Management
- **Add Expenses**: Record expenses with title, amount, category, and date
- **Edit Expenses**: Update expense details inline
- **Delete Expenses**: Remove expenses with confirmation
- **Categories**: Organize expenses by predefined categories

#### Analytics & Insights
- **Category Breakdown**: Pie chart showing spending by category
- **Monthly Trends**: Line chart showing spending over time
- **Daily Expenses**: Bar chart for current month daily spending
- **Statistics**: Total, average, and projected yearly expenses

#### Filtering & Search
- **Search**: Find expenses by title, description, or category
- **Date Range**: Filter by custom date ranges
- **Category Filter**: Show expenses from specific categories
- **Quick Filters**: Last week, month, year presets
- **Sorting**: Sort by date, amount, title, or category

## 🎨 Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Expense List
![Expense List](./screenshots/expenses.png)

### Analytics
![Analytics](./screenshots/analytics.png)

### Add Expense
![Add Expense](./screenshots/add-expense.png)

## 🚀 Deployment

### Vercel Deployment

1. **Connect Repository**
   - Connect your GitHub repository to Vercel
   - Import the project

2. **Configure Build Settings**
   - Framework Preset: Other
   - Build Command: `cd frontend && npm run build`
   - Output Directory: `frontend/build`

3. **Environment Variables**
   Add all production environment variables in Vercel dashboard

4. **Deploy**
   - Push to main branch for automatic deployment
   - Or use `vercel --prod` command

### Manual Deployment

```bash
# Build frontend
cd frontend
npm run build

# Deploy backend to your preferred platform
cd ../backend
# Follow your platform's deployment guide
```

## 🔧 Development

### Available Scripts

**Frontend:**
```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
```

**Backend:**
```bash
npm run dev        # Start with nodemon
npm start          # Start production server
npm test           # Run tests
```

### Project Architecture

#### State Management
- **Redux Toolkit** for global state management
- **Auth Slice** - User authentication state
- **Expense Slice** - Expense data and operations

#### API Integration
- **Firebase SDK** for frontend authentication
- **Firebase Admin SDK** for backend operations
- **Firestore** for real-time data synchronization

#### Security
- JWT token-based authentication
- Firebase security rules
- Input validation and sanitization
- Rate limiting and CORS protection

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm test

# Backend tests
cd backend
npm test

# End-to-end tests
npx cypress open
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Firebase](https://firebase.google.com/) for authentication and database
- [Vercel](https://vercel.com/) for hosting and deployment
- [React](https://reactjs.org/) and [Redux Toolkit](https://redux-toolkit.js.org/)
- [Chart.js](https://www.chartjs.org/) for data visualization
- [Tailwind CSS](https://tailwindcss.com/) for styling

## 📞 Support

If you have any questions or need help:

1. Check the [Setup Guide](SETUP.md) for detailed instructions
2. Review the [Development Guide](DEVELOPMENT.md) for development tips
3. Open an issue on GitHub
4. Contact the maintainers

---

**Built with ❤️ using React, Node.js, and Firebase**