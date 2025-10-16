import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';

export const expenseService = {
  // Get all expenses for a user
  async getExpenses(userId) {
    try {
      const expensesRef = collection(db, 'expenses');
      const q = query(
        expensesRef,
        where('userId', '==', userId),
        orderBy('date', 'desc')
      );
      const querySnapshot = await getDocs(q);
      
      const expenses = [];
      querySnapshot.forEach((doc) => {
        expenses.push({
          id: doc.id,
          ...doc.data(),
          date: doc.data().date?.toDate?.() || new Date(doc.data().date),
        });
      });
      
      return expenses;
    } catch (error) {
      throw new Error('Failed to fetch expenses: ' + error.message);
    }
  },

  // Add a new expense
  async addExpense(userId, expenseData) {
    try {
      const expensesRef = collection(db, 'expenses');
      const docRef = await addDoc(expensesRef, {
        ...expenseData,
        userId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      
      return {
        id: docRef.id,
        ...expenseData,
        userId,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    } catch (error) {
      throw new Error('Failed to add expense: ' + error.message);
    }
  },

  // Update an expense
  async updateExpense(userId, expenseId, expenseData) {
    try {
      const expenseRef = doc(db, 'expenses', expenseId);
      await updateDoc(expenseRef, {
        ...expenseData,
        updatedAt: serverTimestamp(),
      });
      
      return {
        id: expenseId,
        ...expenseData,
        userId,
        updatedAt: new Date(),
      };
    } catch (error) {
      throw new Error('Failed to update expense: ' + error.message);
    }
  },

  // Delete an expense
  async deleteExpense(userId, expenseId) {
    try {
      const expenseRef = doc(db, 'expenses', expenseId);
      await deleteDoc(expenseRef);
    } catch (error) {
      throw new Error('Failed to delete expense: ' + error.message);
    }
  },

  // Get expenses by date range
  async getExpensesByDateRange(userId, startDate, endDate) {
    try {
      const expensesRef = collection(db, 'expenses');
      const q = query(
        expensesRef,
        where('userId', '==', userId),
        where('date', '>=', startDate),
        where('date', '<=', endDate),
        orderBy('date', 'desc')
      );
      const querySnapshot = await getDocs(q);
      
      const expenses = [];
      querySnapshot.forEach((doc) => {
        expenses.push({
          id: doc.id,
          ...doc.data(),
          date: doc.data().date?.toDate?.() || new Date(doc.data().date),
        });
      });
      
      return expenses;
    } catch (error) {
      throw new Error('Failed to fetch expenses by date range: ' + error.message);
    }
  },

  // Get expenses by category
  async getExpensesByCategory(userId, category) {
    try {
      const expensesRef = collection(db, 'expenses');
      const q = query(
        expensesRef,
        where('userId', '==', userId),
        where('category', '==', category),
        orderBy('date', 'desc')
      );
      const querySnapshot = await getDocs(q);
      
      const expenses = [];
      querySnapshot.forEach((doc) => {
        expenses.push({
          id: doc.id,
          ...doc.data(),
          date: doc.data().date?.toDate?.() || new Date(doc.data().date),
        });
      });
      
      return expenses;
    } catch (error) {
      throw new Error('Failed to fetch expenses by category: ' + error.message);
    }
  },
};