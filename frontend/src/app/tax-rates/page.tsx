'use client';

import { useCallback, useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import toast from 'react-hot-toast';
import { PageLayout } from '@/components/layout/PageLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Button } from '@/components/ui/Button';
import { CARD_CLASS } from '@/components/ui/Card';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { DateInput } from '@/components/ui/DateInput';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { NumericInput } from '@/components/ui/NumericInput';
import { Select } from '@/components/ui/Select';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import apiClient from '@/lib/api';
import { getErrorMessage } from '@/lib/errors';
import { useNumberFormat } from '@/hooks/useNumberFormat';

type Kind = 'tax' | 'contribution';
type Payer = 'employee' | 'employer' | 'both';

interface TaxRate {
  id: string;
  code: string;
  name: string;
  kind: Kind;
  payer: Payer;
  rate: number | null;
  amount: number | null;
  validFrom: string;
  validTo: string | null;
  note: string | null;
}

interface Draft {
  code: string;
  name: string;
  kind: Kind;
  payer: Payer;
  rate: number | undefined;
  amount: number | undefined;
  validFrom: string;
  validTo: string;
  note: string;
}

const EMPTY: Draft = {
  code: '',
  name: '',
  kind: 'contribution',
  payer: 'employee',
  rate: undefined,
  amount: undefined,
  validFrom: '',
  validTo: '',
  note: '',
};

export default function TaxRatesPage() {
  return (
    <ProtectedRoute>
      <TaxRatesContent />
    </ProtectedRoute>
  );
}

function TaxRatesContent() {
  const t = useTranslations('taxes.taxRates');
  const tc = useTranslations('common');
  const { formatNumber } = useNumberFormat();
  const [rows, setRows] = useState<TaxRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<TaxRate | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<TaxRate | null>(null);

  const load = useCallback(async () => {
    try {
      const { data } = await apiClient.get<TaxRate[]>('/tax-rates');
      setRows(data);
    } catch (error) {
      toast.error(getErrorMessage(error, t('loadFailed')));
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    let cancelled = false;
    apiClient
      .get<TaxRate[]>('/tax-rates')
      .then(({ data }) => {
        if (!cancelled) setRows(data);
      })
      .catch((error) => {
        if (!cancelled) toast.error(getErrorMessage(error, t('loadFailed')));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [t]);

  const openNew = () => {
    setEditing(null);
    setDraft(EMPTY);
  };
  const openEdit = (row: TaxRate) => {
    setEditing(row);
    setDraft({
      code: row.code,
      name: row.name,
      kind: row.kind,
      payer: row.payer,
      rate: row.rate ?? undefined,
      amount: row.amount ?? undefined,
      validFrom: row.validFrom,
      validTo: row.validTo ?? '',
      note: row.note ?? '',
    });
  };
  const close = () => setDraft(null);
  const patch = (changes: Partial<Draft>) =>
    setDraft((d) => (d ? { ...d, ...changes } : d));

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    const body = {
      code: draft.code,
      name: draft.name,
      kind: draft.kind,
      payer: draft.payer,
      rate: draft.rate ?? null,
      amount: draft.amount ?? null,
      validFrom: draft.validFrom,
      validTo: draft.validTo || null,
      note: draft.note || null,
    };
    try {
      if (editing) {
        await apiClient.patch(`/tax-rates/${editing.id}`, body);
        toast.success(t('updated'));
      } else {
        await apiClient.post('/tax-rates', body);
        toast.success(t('created'));
      }
      close();
      await load();
    } catch (error) {
      toast.error(getErrorMessage(error, t('saveFailed')));
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await apiClient.delete(`/tax-rates/${deleting.id}`);
      toast.success(t('deleted'));
      setDeleting(null);
      await load();
    } catch (error) {
      toast.error(getErrorMessage(error, t('deleteFailed')));
    }
  };

  const percent = (n: number | null) => (n === null ? '' : `${formatNumber(n, 2)} %`);
  const money = (n: number | null) => (n === null ? '' : formatNumber(n, 2));
  const period = (row: TaxRate) =>
    row.validTo ? `${row.validFrom} - ${row.validTo}` : `${row.validFrom} -`;
  const canSave =
    draft !== null &&
    draft.code.trim() !== '' &&
    draft.name.trim() !== '' &&
    draft.validFrom !== '' &&
    (draft.rate !== undefined || draft.amount !== undefined);

  return (
    <PageLayout>
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        help='taxes'
        actions={<Button onClick={openNew}>{t('add')}</Button>}
      />
      {loading && <LoadingSpinner />}
      {!loading && (
        <div className={`${CARD_CLASS} overflow-x-auto`}>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 dark:text-gray-400">
                <th className="px-4 py-2">{t('colCode')}</th>
                <th className="px-4 py-2">{t('colName')}</th>
                <th className="px-4 py-2">{t('colKind')}</th>
                <th className="px-4 py-2">{t('colPayer')}</th>
                <th className="px-4 py-2 text-right">{t('colRate')}</th>
                <th className="px-4 py-2 text-right">{t('colAmount')}</th>
                <th className="px-4 py-2">{t('colPeriod')}</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t border-gray-100 dark:border-gray-700">
                  <td className="px-4 py-2 font-medium">{row.code}</td>
                  <td className="px-4 py-2" title={row.note ?? undefined}>
                    {row.name}
                  </td>
                  <td className="px-4 py-2">{t(`kind.${row.kind}`)}</td>
                  <td className="px-4 py-2">{t(`payer.${row.payer}`)}</td>
                  <td className="px-4 py-2 text-right">{percent(row.rate)}</td>
                  <td className="px-4 py-2 text-right">{money(row.amount)}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{period(row)}</td>
                  <td className="px-4 py-2 text-right whitespace-nowrap">
                    <Button variant="ghost" onClick={() => openEdit(row)}>
                      {tc('edit')}
                    </Button>
                    <Button variant="ghost" onClick={() => setDeleting(row)}>
                      {tc('delete')}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={draft !== null}
        onClose={close}
        title={editing ? t('editTitle') : t('newTitle')}
        maxWidth="lg"
        allowOverflow
        className="p-6"
      >
        {draft && (
          <div className="space-y-4">
            <Input
              label={t('colCode')}
              value={draft.code}
              maxLength={40}
              onChange={(e) => patch({ code: e.target.value })}
            />
            <Input
              label={t('colName')}
              value={draft.name}
              maxLength={150}
              onChange={(e) => patch({ name: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-4">
              <Select
                label={t('colKind')}
                value={draft.kind}
                options={[
                  { value: 'tax', label: t('kind.tax') },
                  { value: 'contribution', label: t('kind.contribution') },
                ]}
                onChange={(e) => patch({ kind: e.target.value as Kind })}
              />
              <Select
                label={t('colPayer')}
                value={draft.payer}
                options={[
                  { value: 'employee', label: t('payer.employee') },
                  { value: 'employer', label: t('payer.employer') },
                  { value: 'both', label: t('payer.both') },
                ]}
                onChange={(e) => patch({ payer: e.target.value as Payer })}
              />
              <NumericInput
                label={t('fieldRate')}
                value={draft.rate}
                decimalPlaces={4}
                min={0}
                max={100}
                onChange={(rate) => patch({ rate })}
              />
              <NumericInput
                label={t('fieldAmount')}
                value={draft.amount}
                decimalPlaces={2}
                min={0}
                onChange={(amount) => patch({ amount })}
              />
              <DateInput
                label={t('fieldValidFrom')}
                value={draft.validFrom}
                onDateChange={(validFrom) => patch({ validFrom })}
                onChange={(e) => patch({ validFrom: e.target.value })}
              />
              <DateInput
                label={t('fieldValidTo')}
                value={draft.validTo}
                onDateChange={(validTo) => patch({ validTo })}
                onChange={(e) => patch({ validTo: e.target.value })}
              />
            </div>
            <Input
              label={t('fieldNote')}
              value={draft.note}
              maxLength={500}
              onChange={(e) => patch({ note: e.target.value })}
            />
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('needsValue')}</p>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={close}>
                {tc('cancel')}
              </Button>
              <Button onClick={() => void save()} disabled={!canSave || saving}>
                {tc('save')}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={deleting !== null}
        title={t('deleteTitle')}
        message={t('deleteMessage', { code: deleting?.code ?? '' })}
        confirmLabel={tc('delete')}
        variant="danger"
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleting(null)}
      />
    </PageLayout>
  );
}
