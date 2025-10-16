# Expense Tracker Development Scripts

This file contains useful scripts and commands for development and deployment.

## Frontend Scripts

```bash
# Development
cd frontend
npm start                 # Start development server
npm run build            # Build for production
npm test                 # Run tests
npm run eject            # Eject from Create React App

# Dependency management
npm install              # Install all dependencies
npm install package-name # Install specific package
npm update               # Update all packages
```

## Backend Scripts

```bash
# Development
cd backend
npm start                # Start production server
npm run dev              # Start development server with nodemon
npm test                 # Run tests

# Dependency management
npm install              # Install all dependencies
npm install package-name # Install specific package
npm update               # Update all packages
```

## Deployment Scripts

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel

# Deploy to production
vercel --prod

# Check deployment logs
vercel logs
```

### Manual Build Process
```bash
# Build frontend
cd frontend
npm run build

# Test backend
cd ../backend
npm test

# Start production backend
npm start
```

## Database Scripts

### Firestore Rules (copy to Firebase Console)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own expenses
    match /expenses/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
    
    // Users can access their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Firebase Security Rules for Storage (if using file uploads)
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Development Workflow

### 1. Setting up development environment
```bash
# Clone repository
git clone <your-repo-url>
cd expense-tracker

# Setup frontend
cd frontend
cp .env.example .env
# Edit .env with your Firebase config
npm install

# Setup backend
cd ../backend
cp .env.example .env
# Edit .env with your Firebase admin config
npm install

# Start development servers
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm start
```

### 2. Making changes
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make your changes
# ... edit files ...

# Test changes
cd frontend && npm test
cd backend && npm test

# Commit changes
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
```

### 3. Deployment checklist
```bash
# 1. Test everything locally
cd frontend && npm run build
cd backend && npm start

# 2. Update environment variables
# - Check all .env files
# - Update production environment variables

# 3. Deploy
vercel --prod

# 4. Verify deployment
# - Test authentication
# - Test expense CRUD operations
# - Test analytics
# - Test responsive design
```

## Useful Docker Commands (Optional)

### Frontend Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Backend Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - FIREBASE_PROJECT_ID=${FIREBASE_PROJECT_ID}
      - FIREBASE_PRIVATE_KEY=${FIREBASE_PRIVATE_KEY}
      - FIREBASE_CLIENT_EMAIL=${FIREBASE_CLIENT_EMAIL}
    
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
```

## Testing Scripts

### Frontend Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- ExpenseList.test.js
```

### Backend Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- routes/expenses.test.js
```

## Performance Optimization

### Frontend Optimization
```bash
# Analyze bundle size
npm run build
npx webpack-bundle-analyzer build/static/js/*.js

# Lighthouse audit
npx lighthouse http://localhost:3000 --view

# Performance profiling
npm run build
serve -s build
# Use browser dev tools for performance analysis
```

### Backend Optimization
```bash
# Monitor API performance
npm install -g clinic
clinic doctor -- node server.js

# Memory usage analysis
clinic heapprofiler -- node server.js

# Load testing
npm install -g autocannon
autocannon -c 10 -d 5 -p 10 http://localhost:5000/api/expenses
```

## Environment Variables Reference

### Frontend (.env)
```
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
REACT_APP_FIREBASE_APP_ID=
REACT_APP_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=
JWT_SECRET=
```

### Production Environment Variables
```
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-vercel-app.vercel.app
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
```