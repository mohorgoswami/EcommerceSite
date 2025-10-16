import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title } from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';
import { fetchExpenses } from '../../store/slices/expenseSlice';
import LoadingSpinner from '../UI/LoadingSpinner';

// Register Chart.js components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title
);

const Analytics = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { expenses, isLoading } = useSelector((state) => state.expenses);
  const [timeframe, setTimeframe] = useState('all'); // all, year, month, week

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchExpenses(user.uid));
    }
  }, [dispatch, user?.uid]);

  // Filter expenses based on timeframe
  const getFilteredExpenses = () => {
    const now = new Date();
    let startDate = new Date(0); // Beginning of time

    switch (timeframe) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate = new Date(0);
    }

    return expenses.filter(expense => new Date(expense.date) >= startDate);
  };

  const filteredExpenses = getFilteredExpenses();

  // Category breakdown data
  const getCategoryData = () => {
    const categoryTotals = filteredExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});

    const sortedCategories = Object.entries(categoryTotals)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10); // Top 10 categories

    return {
      labels: sortedCategories.map(([category]) => category),
      datasets: [
        {
          data: sortedCategories.map(([, amount]) => amount),
          backgroundColor: [
            '#FF6384',
            '#36A2EB',
            '#FFCE56',
            '#4BC0C0',
            '#9966FF',
            '#FF9F40',
            '#FF6384',
            '#C9CBCF',
            '#4BC0C0',
            '#FF6384',
          ],
          borderWidth: 2,
          borderColor: '#fff',
        },
      ],
    };
  };

  // Monthly trend data
  const getMonthlyTrendData = () => {
    const monthlyTotals = {};
    
    // Get last 12 months
    const now = new Date();
    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = date.toISOString().slice(0, 7); // YYYY-MM
      monthlyTotals[key] = 0;
    }

    // Fill with actual data
    expenses.forEach(expense => {
      const monthKey = new Date(expense.date).toISOString().slice(0, 7);
      if (monthlyTotals.hasOwnProperty(monthKey)) {
        monthlyTotals[monthKey] += expense.amount;
      }
    });

    const labels = Object.keys(monthlyTotals).map(key => {
      const [year, month] = key.split('-');
      return new Date(year, month - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    });

    return {
      labels,
      datasets: [
        {
          label: 'Monthly Expenses',
          data: Object.values(monthlyTotals),
          borderColor: '#3B82F6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        },
      ],
    };
  };

  // Daily expenses for current month
  const getDailyExpensesData = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    const dailyTotals = {};
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Initialize all days
    for (let day = 1; day <= daysInMonth; day++) {
      dailyTotals[day] = 0;
    }
    
    // Fill with actual data
    filteredExpenses
      .filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
      })
      .forEach(expense => {
        const day = new Date(expense.date).getDate();
        dailyTotals[day] += expense.amount;
      });

    return {
      labels: Object.keys(dailyTotals),
      datasets: [
        {
          label: 'Daily Expenses',
          data: Object.values(dailyTotals),
          backgroundColor: 'rgba(34, 197, 94, 0.8)',
          borderColor: '#22C55E',
          borderWidth: 1,
        },
      ],
    };
  };

  // Calculate statistics
  const calculateStats = () => {
    const total = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const count = filteredExpenses.length;
    const average = count > 0 ? total / count : 0;
    
    // Calculate period-specific stats
    let periodLabel = 'All Time';
    let periodMultiplier = 1;
    
    switch (timeframe) {
      case 'week':
        periodLabel = 'This Week';
        periodMultiplier = 52; // weeks in year
        break;
      case 'month':
        periodLabel = 'This Month';
        periodMultiplier = 12; // months in year
        break;
      case 'year':
        periodLabel = 'This Year';
        periodMultiplier = 1;
        break;
      default:
        periodLabel = 'All Time';
        periodMultiplier = 1;
    }

    const projectedYearly = timeframe !== 'all' ? total * periodMultiplier : total;

    return {
      total,
      count,
      average,
      periodLabel,
      projectedYearly,
    };
  };

  const stats = calculateStats();

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  const barChartOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value.toFixed(0);
          },
        },
      },
    },
  };

  if (isLoading) {
    return <LoadingSpinner text="Loading analytics..." />;
  }

  if (expenses.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <span className="text-6xl mb-4 block">📊</span>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Data Available</h2>
          <p className="text-gray-600 mb-4">
            Add some expenses to see your analytics and spending patterns
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-1">Insights into your spending patterns</p>
        </div>
        
        {/* Timeframe Filter */}
        <div>
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Time</option>
            <option value="year">This Year</option>
            <option value="month">This Month</option>
            <option value="week">This Week</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100">
              <span className="text-2xl">💰</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{stats.periodLabel} Total</p>
              <p className="text-2xl font-bold text-gray-900">${stats.total.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100">
              <span className="text-2xl">📊</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Expense</p>
              <p className="text-2xl font-bold text-gray-900">${stats.average.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100">
              <span className="text-2xl">📈</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.count}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100">
              <span className="text-2xl">🎯</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Yearly Projection</p>
              <p className="text-2xl font-bold text-gray-900">${stats.projectedYearly.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Category Breakdown */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Spending by Category</h2>
          <div className="h-80">
            <Pie data={getCategoryData()} options={chartOptions} />
          </div>
        </div>

        {/* Daily Expenses (Current Month) */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Daily Expenses - Current Month</h2>
          <div className="h-80">
            <Bar data={getDailyExpensesData()} options={barChartOptions} />
          </div>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Monthly Spending Trend (Last 12 Months)</h2>
        <div className="h-80">
          <Line data={getMonthlyTrendData()} options={barChartOptions} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;