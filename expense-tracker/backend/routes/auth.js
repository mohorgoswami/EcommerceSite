const express = require('express');
const router = express.Router();
const { getAuth } = require('../config/firebase');

// @route   POST /api/auth/verify
// @desc    Verify Firebase token
// @access  Public
router.post('/verify', async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Token is required',
      });
    }

    const decodedToken = await getAuth().verifyIdToken(token);

    res.status(200).json({
      success: true,
      data: {
        uid: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name,
        verified: true,
      },
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token',
    });
  }
});

// @route   POST /api/auth/refresh
// @desc    Refresh Firebase token
// @access  Public
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: 'Refresh token is required',
      });
    }

    // Firebase handles token refresh on the client side
    // This endpoint is for future use if custom token logic is needed
    res.status(200).json({
      success: true,
      message: 'Token refresh handled by Firebase SDK',
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Token refresh failed',
    });
  }
});

// @route   GET /api/auth/user/:uid
// @desc    Get user profile
// @access  Private
router.get('/user/:uid', async (req, res) => {
  try {
    const { uid } = req.params;
    const userRecord = await getAuth().getUser(uid);

    res.status(200).json({
      success: true,
      data: {
        uid: userRecord.uid,
        email: userRecord.email,
        displayName: userRecord.displayName,
        emailVerified: userRecord.emailVerified,
        disabled: userRecord.disabled,
        metadata: {
          creationTime: userRecord.metadata.creationTime,
          lastSignInTime: userRecord.metadata.lastSignInTime,
        },
      },
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: 'User not found',
    });
  }
});

module.exports = router;