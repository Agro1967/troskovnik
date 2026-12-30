import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@/test/render';
import userEvent from '@testing-library/user-event';
import TaxRatesPage from './page';

const get = vi.fn();
const post = vi.fn();
const del = vi.fn();
vi.mock('@/lib/api', () => ({
  default: {
    get: (...a: unknown[]) => get(...a),
    post: (...a: unknown[]) => post(...a),
    patch: vi.fn(),
    delete: (...a: unknown[]) => del(...a),
  },
}));
vi.mock('@/components/auth/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
vi.mock('@/components/layout/PageLayout', () => ({
  PageLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

const pio = {
  id: 'r-1',
  code: 'PIO',
  name: 'Penzijsko i invalidsko osiguranje',
  kind: 'contribution',
  payer: 'employee',
  rate: 14,
  amount: null,
  validFrom: '2026-01-01',
  validTo: null,
  note: null,
};

describe('TaxRatesPage', () => {
  beforeEach(() => {
    get.mockReset().mockResolvedValue({ data: [pio] });
    post.mockReset().mockResolvedValue({ data: pio });
    del.mockReset().mockResolvedValue({});
  });

  it('lists the rates read from the server', async () => {
    render(<TaxRatesPage />);
    expect(await screen.findByText('PIO')).toBeInTheDocument();
    expect(screen.getByText(/14/)).toBeInTheDocument();
  });

  it('deletes a rate after confirmation', async () => {
    render(<TaxRatesPage />);
    await screen.findByText('PIO');
    await userEvent.click(screen.getAllByRole('button', { name: /delete/i })[0]);
    await userEvent.click(screen.getAllByRole('button', { name: /delete/i }).at(-1)!);
    await waitFor(() => expect(del).toHaveBeenCalledWith('/tax-rates/r-1'));
  });

  it('keeps Save disabled until a code, name, start date and a figure are given', async () => {
    render(<TaxRatesPage />);
    await screen.findByText('PIO');
    await userEvent.click(screen.getByRole('button', { name: /add rate/i }));
    expect(screen.getByRole('button', { name: /^save$/i })).toBeDisabled();
  });
});
