import { useTransactions } from '../../transactions/hooks/useTransactions';
import { useCategories } from '../../categories/hooks/useCategories';

export function useDashboardData() {
  const t = useTransactions();
  const c = useCategories();
  return {
    transactions: t.transactions,
    categories: c.categories,
    loading: t.loading || c.loading,
    error: t.error || c.error,
  };
}
