import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchExpenses, deleteExpense } from '../../store/slices/expenseSlice';
import LoadingSpinner from '../UI/LoadingSpinner';
import ExpenseItem from './ExpenseItem';
import ExpenseFilters from './ExpenseFilters';
import { toast } from 'react-toastify';

const ExpenseList = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { expenses, isLoading, error } = useSelector((state) => state.expenses);

  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    startDate: '',
    endDate: '',
    search: '',
    sortBy: 'date',
    sortOrder: 'desc',
  });

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchExpenses(user.uid));
    }
  }, [dispatch, user?.uid]);

  useEffect(() => {
    let filtered = [...expenses];

    // Apply filters
    if (filters.category) {
      filtered = filtered.filter(expense => expense.category === filters.category);
    }

    if (filters.startDate) {
      filtered = filtered.filter(expense => 
        new Date(expense.date) >= new Date(filters.startDate)
      );
    }

    if (filters.endDate) {
      filtered = filtered.filter(expense => 
        new Date(expense.date) <= new Date(filters.endDate)
      );
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(expense =>
        expense.title.toLowerCase().includes(searchLower) ||
        expense.description?.toLowerCase().includes(searchLower) ||
        expense.category.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (filters.sortBy) {
        case 'date':
          comparison = new Date(a.date) - new Date(b.date);
          break;
        case 'amount':
          comparison = a.amount - b.amount;
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
        default:
          comparison = 0;
      }

      return filters.sortOrder === 'desc' ? -comparison : comparison;
    });

    setFilteredExpenses(filtered);
  }, [expenses, filters]);

  const handleDelete = async (expenseId) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await dispatch(deleteExpense({ userId: user.uid, expenseId })).unwrap();
        toast.success('Expense deleted successfully');
      } catch (error) {
        toast.error('Failed to delete expense');
      }
    }
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const totalFilteredAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  if (isLoading) {
    return <LoadingSpinner text="Loading expenses..." />;
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <span className="text-6xl mb-4 block">❌</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Expenses</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => dispatch(fetchExpenses(user.uid))}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
          <p className="text-gray-600 mt-1">
            {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? 's' : ''} • 
            Total: ${totalFilteredAmount.toFixed(2)}
          </p>
        </div>
        <Link
          to="/add-expense"
          className="btn-primary flex items-center space-x-2"
        >
          <span>➕</span>
          <span>Add Expense</span>
        </Link>
      </div>

      {/* Filters */}
      <ExpenseFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        expenses={expenses}
      />

      {/* Expenses List */}
      {filteredExpenses.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
          <div className="divide-y divide-gray-200">
            {filteredExpenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      ) : expenses.length > 0 ? (
        // No filtered results but has expenses
        <div className="text-center py-12">
          <span className="text-6xl mb-4 block">🔍</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No expenses found</h2>
          <p className="text-gray-600 mb-4">
            Try adjusting your filters to see more results
          </p>
          <button
            onClick={() => setFilters({
              category: '',
              startDate: '',
              endDate: '',
              search: '',
              sortBy: 'date',
              sortOrder: 'desc',
            })}
            className="btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        // No expenses at all
        <div className="text-center py-12">
          <span className="text-6xl mb-4 block">📝</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No expenses yet</h2>
          <p className="text-gray-600 mb-6">
            Start tracking your expenses by adding your first expense entry
          </p>
          <Link
            to="/add-expense"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>➕</span>
            <span>Add Your First Expense</span>
          </Link>
        </div>
      )}

      {/* Summary Card */}
      {filteredExpenses.length > 0 && (
        <div className="mt-8 bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary-600">{filteredExpenses.length}</p>
              <p className="text-sm text-gray-600">Total Expenses</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">${totalFilteredAmount.toFixed(2)}</p>
              <p className="text-sm text-gray-600">Total Amount</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                ${filteredExpenses.length > 0 ? (totalFilteredAmount / filteredExpenses.length).toFixed(2) : '0.00'}
              </p>
              <p className="text-sm text-gray-600">Average</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {new Set(filteredExpenses.map(e => e.category)).size}
              </p>
              <p className="text-sm text-gray-600">Categories</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseList;