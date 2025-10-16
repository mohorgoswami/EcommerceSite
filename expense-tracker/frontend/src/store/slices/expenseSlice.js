import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { expenseService } from '../../services/expenseService';

// Async thunk for fetching expenses
export const fetchExpenses = createAsyncThunk(
  'expenses/fetchExpenses',
  async (userId, { rejectWithValue }) => {
    try {
      const expenses = await expenseService.getExpenses(userId);
      return expenses;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for adding expense
export const addExpense = createAsyncThunk(
  'expenses/addExpense',
  async ({ userId, expenseData }, { rejectWithValue }) => {
    try {
      const expense = await expenseService.addExpense(userId, expenseData);
      return expense;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for updating expense
export const updateExpense = createAsyncThunk(
  'expenses/updateExpense',
  async ({ userId, expenseId, expenseData }, { rejectWithValue }) => {
    try {
      const expense = await expenseService.updateExpense(userId, expenseId, expenseData);
      return expense;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for deleting expense
export const deleteExpense = createAsyncThunk(
  'expenses/deleteExpense',
  async ({ userId, expenseId }, { rejectWithValue }) => {
    try {
      await expenseService.deleteExpense(userId, expenseId);
      return expenseId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  expenses: [],
  isLoading: false,
  error: null,
  totalExpenses: 0,
  currentMonthTotal: 0,
  categories: {},
};

const expenseSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    clearExpenses: (state) => {
      state.expenses = [];
      state.totalExpenses = 0;
      state.currentMonthTotal = 0;
      state.categories = {};
      state.error = null;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    calculateTotals: (state) => {
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();
      
      state.totalExpenses = state.expenses.reduce((total, expense) => total + expense.amount, 0);
      
      state.currentMonthTotal = state.expenses
        .filter(expense => {
          const expenseDate = new Date(expense.date);
          return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
        })
        .reduce((total, expense) => total + expense.amount, 0);
      
      // Calculate category totals
      state.categories = state.expenses.reduce((cats, expense) => {
        cats[expense.category] = (cats[expense.category] || 0) + expense.amount;
        return cats;
      }, {});
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch expenses
      .addCase(fetchExpenses.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.expenses = action.payload;
        expenseSlice.caseReducers.calculateTotals(state);
      })
      .addCase(fetchExpenses.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Add expense
      .addCase(addExpense.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addExpense.fulfilled, (state, action) => {
        state.isLoading = false;
        state.expenses.unshift(action.payload);
        expenseSlice.caseReducers.calculateTotals(state);
      })
      .addCase(addExpense.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Update expense
      .addCase(updateExpense.fulfilled, (state, action) => {
        const index = state.expenses.findIndex(expense => expense.id === action.payload.id);
        if (index !== -1) {
          state.expenses[index] = action.payload;
          expenseSlice.caseReducers.calculateTotals(state);
        }
      })
      // Delete expense
      .addCase(deleteExpense.fulfilled, (state, action) => {
        state.expenses = state.expenses.filter(expense => expense.id !== action.payload);
        expenseSlice.caseReducers.calculateTotals(state);
      });
  },
});

export const { clearExpenses, setFilter, calculateTotals } = expenseSlice.actions;
export default expenseSlice.reducer;