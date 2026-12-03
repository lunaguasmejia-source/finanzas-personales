import { mockTransactions, mockCategories } from '../mockData';

export function useDashboardData() {
  return {
    transactions: mockTransactions,
    categories: mockCategories,
    loading: false,
    error: '',
  };
}