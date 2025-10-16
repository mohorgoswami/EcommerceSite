const express = require('express');
const router = express.Router();
const { getAuth, getFirestore } = require('../config/firebase');

// Initialize Firestore
const db = getFirestore();

// @route   GET /api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', async (req, res) => {
  try {
    const { uid } = req.user;
    const userRecord = await getAuth().getUser(uid);

    // Get additional user data from Firestore if it exists
    const userDoc = await db.collection('users').doc(uid).get();
    const userData = userDoc.exists ? userDoc.data() : {};

    res.status(200).json({
      success: true,
      data: {
        uid: userRecord.uid,
        email: userRecord.email,
        displayName: userRecord.displayName,
        emailVerified: userRecord.emailVerified,
        photoURL: userRecord.photoURL,
        metadata: {
          creationTime: userRecord.metadata.creationTime,
          lastSignInTime: userRecord.metadata.lastSignInTime,
        },
        ...userData,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user profile',
      error: error.message,
    });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', async (req, res) => {
  try {
    const { uid } = req.user;
    const { displayName, preferences, budget } = req.body;

    const updateData = {
      updatedAt: new Date(),
    };

    // Update Firebase Auth profile if displayName is provided
    if (displayName) {
      await getAuth().updateUser(uid, { displayName });
      updateData.displayName = displayName;
    }

    // Update additional user data in Firestore
    if (preferences) updateData.preferences = preferences;
    if (budget) updateData.budget = budget;

    await db.collection('users').doc(uid).set(updateData, { merge: true });

    res.status(200).json({
      success: true,
      data: updateData,
      message: 'Profile updated successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
      error: error.message,
    });
  }
});

// @route   DELETE /api/users/account
// @desc    Delete user account
// @access  Private
router.delete('/account', async (req, res) => {
  try {
    const { uid } = req.user;

    // Delete user's expenses
    const expensesSnapshot = await db.collection('expenses').where('userId', '==', uid).get();
    const batch = db.batch();

    expensesSnapshot.forEach(doc => {
      batch.delete(doc.ref);
    });

    // Delete user profile document
    batch.delete(db.collection('users').doc(uid));

    await batch.commit();

    // Delete Firebase Auth user
    await getAuth().deleteUser(uid);

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete account',
      error: error.message,
    });
  }
});

// @route   GET /api/users/settings
// @desc    Get user settings
// @access  Private
router.get('/settings', async (req, res) => {
  try {
    const { uid } = req.user;
    const userDoc = await db.collection('users').doc(uid).get();

    if (!userDoc.exists) {
      return res.status(200).json({
        success: true,
        data: {
          preferences: {
            currency: 'USD',
            theme: 'light',
            notifications: true,
          },
          budget: {
            monthly: 0,
            categories: {},
          },
        },
      });
    }

    const userData = userDoc.data();
    res.status(200).json({
      success: true,
      data: {
        preferences: userData.preferences || {
          currency: 'USD',
          theme: 'light',
          notifications: true,
        },
        budget: userData.budget || {
          monthly: 0,
          categories: {},
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user settings',
      error: error.message,
    });
  }
});

// @route   PUT /api/users/settings
// @desc    Update user settings
// @access  Private
router.put('/settings', async (req, res) => {
  try {
    const { uid } = req.user;
    const { preferences, budget } = req.body;

    const updateData = {
      updatedAt: new Date(),
    };

    if (preferences) updateData.preferences = preferences;
    if (budget) updateData.budget = budget;

    await db.collection('users').doc(uid).set(updateData, { merge: true });

    res.status(200).json({
      success: true,
      data: updateData,
      message: 'Settings updated successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update settings',
      error: error.message,
    });
  }
});

module.exports = router;