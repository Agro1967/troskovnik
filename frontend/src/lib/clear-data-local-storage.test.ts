import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  clearDataLocalStorage,
  isKeptAfterDataWipe,
} from '@/lib/clear-data-local-storage';

const clearChat = vi.fn();
vi.mock('@/store/aiChatStore', () => ({
  useAiChatStore: { getState: () => ({ clear: clearChat }) },
}));

describe('clearDataLocalStorage', () => {
  beforeEach(() => {
    window.localStorage.clear();
    clearChat.mockClear();
  });

  it('drops every filter and remembered value that can name a wiped record (#3063)', () => {
    const doomed = [
      'troskovnik-bills-payee-ids',
      'troskovnik-bills-category-ids',
      'troskovnik-bills-filter-type',
      'transactions.filter.payeeIds',
      'accounts.filter.search',
      'troskovnik-reports-cash-flow-accounts',
      'troskovnik-favourite-reports',
      'troskovnik-last-transaction-date',
      'troskovnik:ai-chat-messages',
      'troskovnik:monte-carlo-results',
      'dashboard.topMovers.filter',
      'securityDetail:range:abc',
    ];
    doomed.forEach((key) => window.localStorage.setItem(key, '"x"'));

    clearDataLocalStorage();

    doomed.forEach((key) => expect(window.localStorage.getItem(key)).toBeNull());
  });

  it('keeps display settings and session keys', () => {
    const kept = [
      'auth-storage',
      'troskovnik-preferences',
      'troskovnik:logout-incomplete',
      'troskovnik-sign-in-email',
      'troskovnik-theme',
      'troskovnik-color-theme',
      'troskovnik-density',
      'troskovnik-transactions-density',
      'troskovnik-hidden-columns',
      'troskovnik-payees-sort-field',
      'troskovnik-payees-sort-dir',
      'troskovnik-transactions-chart-collapsed',
      'accounts.filter.sortField',
    ];
    kept.forEach((key) => window.localStorage.setItem(key, '"x"'));

    clearDataLocalStorage();

    kept.forEach((key) => expect(window.localStorage.getItem(key)).toBe('"x"'));
  });

  it('empties the in-memory chat so its store does not write it back', async () => {
    clearDataLocalStorage();
    await vi.waitFor(() => expect(clearChat).toHaveBeenCalled());
  });

  it('treats a filter as data, not display', () => {
    expect(isKeptAfterDataWipe('troskovnik-bills-payee-ids')).toBe(false);
    expect(isKeptAfterDataWipe('troskovnik-tags-density')).toBe(true);
  });
});
