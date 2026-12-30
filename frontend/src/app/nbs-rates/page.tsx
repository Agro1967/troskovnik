'use client';

import { useCallback, useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Button } from '@/components/ui/Button';
import { CARD_CLASS } from '@/components/ui/Card';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import apiClient from '@/lib/api';
import { useNumberFormat } from '@/hooks/useNumberFormat';

interface NbsRow {
  code: string;
  parity: number;
  buy: number;
  middle: number;
  sell: number;
}

interface NbsList {
  date: string;
  rows: NbsRow[];
}

export default function NbsRatesPage() {
  return (
    <ProtectedRoute>
      <NbsRatesContent />
    </ProtectedRoute>
  );
}

function NbsRatesContent() {
  const t = useTranslations('currencies.nbsList');
  const { formatNumber } = useNumberFormat();
  const [list, setList] = useState<NbsList | null>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      const { data } = await apiClient.get<NbsList | null>('/currencies/nbs-list');
      setList(data);
      setFailed(data === null);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const rate = (n: number) => formatNumber(n, 4);

  return (
    <PageLayout>
      <PageHeader title={t('title')} subtitle={t('subtitle')} />
      {loading && <LoadingSpinner />}
      {!loading && failed && (
        <div className={`${CARD_CLASS} p-6 flex items-center gap-4`}>
          <p className="text-gray-700 dark:text-gray-300">{t('loadFailed')}</p>
          <Button onClick={() => void load()}>{t('retry')}</Button>
        </div>
      )}
      {!loading && list && (
        <div className={`${CARD_CLASS} overflow-x-auto`}>
          <p className="px-4 pt-4 text-sm text-gray-500 dark:text-gray-400">
            {t('asOf', { date: list.date })}
          </p>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 dark:text-gray-400">
                <th className="px-4 py-2">{t('colCurrency')}</th>
                <th className="px-4 py-2 text-right">{t('colUnits')}</th>
                <th className="px-4 py-2 text-right">{t('colBuy')}</th>
                <th className="px-4 py-2 text-right">{t('colMiddle')}</th>
                <th className="px-4 py-2 text-right">{t('colSell')}</th>
              </tr>
            </thead>
            <tbody>
              {list.rows.map((row) => (
                <tr key={row.code} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="px-4 py-2 font-medium">{row.code}</td>
                  <td className="px-4 py-2 text-right">{row.parity}</td>
                  <td className="px-4 py-2 text-right">{rate(row.buy)}</td>
                  <td className="px-4 py-2 text-right">{rate(row.middle)}</td>
                  <td className="px-4 py-2 text-right">{rate(row.sell)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </PageLayout>
  );
}
