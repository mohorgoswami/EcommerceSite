const errorHandler = (error, req, res, next) => {
  console.error('Error:', error);

  // Default error
  let statusCode = 500;
  let message = 'Internal server error';

  // Firebase errors
  if (error.code) {
    switch (error.code) {
      case 'auth/user-not-found':
        statusCode = 404;
        message = 'User not found';
        break;
      case 'auth/invalid-email':
        statusCode = 400;
        message = 'Invalid email address';
        break;
      case 'auth/weak-password':
        statusCode = 400;
        message = 'Password is too weak';
        break;
      case 'auth/email-already-in-use':
        statusCode = 409;
        message = 'Email already in use';
        break;
      case 'permission-denied':
        statusCode = 403;
        message = 'Permission denied';
        break;
      case 'not-found':
        statusCode = 404;
        message = 'Resource not found';
        break;
      case 'already-exists':
        statusCode = 409;
        message = 'Resource already exists';
        break;
      case 'invalid-argument':
        statusCode = 400;
        message = 'Invalid argument provided';
        break;
      default:
        message = error.message || 'An error occurred';
    }
  }

  // Validation errors
  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(error.errors).map(err => err.message).join(', ');
  }

  // Cast errors
  if (error.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource ID';
  }

  // Duplicate key errors
  if (error.code === 11000) {
    statusCode = 409;
    const field = Object.keys(error.keyValue)[0];
    message = `${field} already exists`;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  });
};

module.exports = errorHandler;