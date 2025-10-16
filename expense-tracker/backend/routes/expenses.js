const express = require('express');
const router = express.Router();
const { getFirestore } = require('../config/firebase');

// Initialize Firestore
const db = getFirestore();

// @route   GET /api/expenses
// @desc    Get all expenses for authenticated user
// @access  Private
router.get('/', async (req, res) => {
  try {
    const { uid } = req.user;
    const { page = 1, limit = 10, category, startDate, endDate } = req.query;

    let query = db.collection('expenses').where('userId', '==', uid);

    // Add filters
    if (category) {
      query = query.where('category', '==', category);
    }

    if (startDate) {
      query = query.where('date', '>=', new Date(startDate));
    }

    if (endDate) {
      query = query.where('date', '<=', new Date(endDate));
    }

    // Add ordering
    query = query.orderBy('date', 'desc');

    // Add pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query = query.offset(offset).limit(parseInt(limit));

    const snapshot = await query.get();
    const expenses = [];

    snapshot.forEach(doc => {
      expenses.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    res.status(200).json({
      success: true,
      data: expenses,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: expenses.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch expenses',
      error: error.message,
    });
  }
});

// @route   POST /api/expenses
// @desc    Create new expense
// @access  Private
router.post('/', async (req, res) => {
  try {
    const { uid } = req.user;
    const { title, amount, category, description, date } = req.body;

    // Validation
    if (!title || !amount || !category || !date) {
      return res.status(400).json({
        success: false,
        message: 'Title, amount, category, and date are required',
      });
    }

    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0',
      });
    }

    const expenseData = {
      userId: uid,
      title: title.trim(),
      amount: parseFloat(amount),
      category: category.trim(),
      description: description?.trim() || '',
      date: new Date(date),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const docRef = await db.collection('expenses').add(expenseData);

    res.status(201).json({
      success: true,
      data: {
        id: docRef.id,
        ...expenseData,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create expense',
      error: error.message,
    });
  }
});

// @route   GET /api/expenses/:id
// @desc    Get single expense
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const { uid } = req.user;
    const { id } = req.params;

    const doc = await db.collection('expenses').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    const expense = { id: doc.id, ...doc.data() };

    // Check if expense belongs to the authenticated user
    if (expense.userId !== uid) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch expense',
      error: error.message,
    });
  }
});

// @route   PUT /api/expenses/:id
// @desc    Update expense
// @access  Private
router.put('/:id', async (req, res) => {
  try {
    const { uid } = req.user;
    const { id } = req.params;
    const { title, amount, category, description, date } = req.body;

    // Check if expense exists and belongs to user
    const doc = await db.collection('expenses').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    const expense = doc.data();
    if (expense.userId !== uid) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    // Validation
    if (amount && amount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0',
      });
    }

    const updateData = {
      updatedAt: new Date(),
    };

    if (title) updateData.title = title.trim();
    if (amount) updateData.amount = parseFloat(amount);
    if (category) updateData.category = category.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (date) updateData.date = new Date(date);

    await db.collection('expenses').doc(id).update(updateData);

    res.status(200).json({
      success: true,
      data: {
        id,
        ...expense,
        ...updateData,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update expense',
      error: error.message,
    });
  }
});

// @route   DELETE /api/expenses/:id
// @desc    Delete expense
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const { uid } = req.user;
    const { id } = req.params;

    // Check if expense exists and belongs to user
    const doc = await db.collection('expenses').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      });
    }

    const expense = doc.data();
    if (expense.userId !== uid) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    await db.collection('expenses').doc(id).delete();

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete expense',
      error: error.message,
    });
  }
});

// @route   GET /api/expenses/stats/summary
// @desc    Get expense statistics
// @access  Private
router.get('/stats/summary', async (req, res) => {
  try {
    const { uid } = req.user;
    const { startDate, endDate } = req.query;

    let query = db.collection('expenses').where('userId', '==', uid);

    if (startDate) {
      query = query.where('date', '>=', new Date(startDate));
    }

    if (endDate) {
      query = query.where('date', '<=', new Date(endDate));
    }

    const snapshot = await query.get();
    const expenses = [];

    snapshot.forEach(doc => {
      expenses.push(doc.data());
    });

    // Calculate statistics
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const expenseCount = expenses.length;
    const averageExpense = expenseCount > 0 ? totalExpenses / expenseCount : 0;

    // Category breakdown
    const categoryBreakdown = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});

    // Monthly breakdown
    const monthlyBreakdown = expenses.reduce((acc, expense) => {
      const month = new Date(expense.date).toISOString().slice(0, 7); // YYYY-MM
      acc[month] = (acc[month] || 0) + expense.amount;
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: {
        totalExpenses,
        expenseCount,
        averageExpense,
        categoryBreakdown,
        monthlyBreakdown,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch expense statistics',
      error: error.message,
    });
  }
});

module.exports = router;