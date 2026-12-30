import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@/test/render';
import NbsRatesPage from './page';

const get = vi.fn();
vi.mock('@/lib/api', () => ({ default: { get: (...a: unknown[]) => get(...a) } }));
vi.mock('@/components/auth/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
vi.mock('@/components/layout/PageLayout', () => ({
  PageLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

describe('NbsRatesPage', () => {
  beforeEach(() => get.mockReset());

  it('shows the list read from the server', async () => {
    get.mockResolvedValue({
      data: { date: '2026-12-30', rows: [{ code: 'EUR', parity: 1, buy: 117.1, middle: 117.5, sell: 117.8 }] },
    });
    render(<NbsRatesPage />);
    expect(await screen.findByText('EUR')).toBeInTheDocument();
  });

  it('says so when the source did not answer', async () => {
    get.mockResolvedValue({ data: null });
    render(<NbsRatesPage />);
    expect(await screen.findByRole('button')).toBeInTheDocument();
  });
});
