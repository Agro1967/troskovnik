import { useCallback, useMemo } from 'react';
import type { BillsFilterState, BillsTypeFilter } from '@/lib/bills-filters';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const STORAGE_KEYS = {
  type: 'troskovnik-bills-filter-type',
  search: 'troskovnik-bills-name-search',
  payeeIds: 'troskovnik-bills-payee-ids',
  accountIds: 'troskovnik-bills-account-ids',
  categoryIds: 'troskovnik-bills-category-ids',
} as const;

const NONE: string[] = [];

/** The Bills & Deposits filters as one value, remembered in this browser. */
export function useBillsFilters(): [BillsFilterState, (next: BillsFilterState) => void] {
  const [type, setType] = useLocalStorage<BillsTypeFilter>(STORAGE_KEYS.type, 'all');
  const [search, setSearch] = useLocalStorage(STORAGE_KEYS.search, '');
  const [payeeIds, setPayeeIds] = useLocalStorage<string[]>(STORAGE_KEYS.payeeIds, NONE);
  const [accountIds, setAccountIds] = useLocalStorage<string[]>(STORAGE_KEYS.accountIds, NONE);
  const [categoryIds, setCategoryIds] = useLocalStorage<string[]>(STORAGE_KEYS.categoryIds, NONE);

  const filters = useMemo(
    () => ({ type, search, payeeIds, accountIds, categoryIds }),
    [type, search, payeeIds, accountIds, categoryIds],
  );
  const setFilters = useCallback(
    (next: BillsFilterState) => {
      setType(next.type);
      setSearch(next.search);
      setPayeeIds(next.payeeIds);
      setAccountIds(next.accountIds);
      setCategoryIds(next.categoryIds);
    },
    [setType, setSearch, setPayeeIds, setAccountIds, setCategoryIds],
  );
  return [filters, setFilters];
}
