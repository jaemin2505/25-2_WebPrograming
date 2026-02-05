import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function EtiquetteModal() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start">
      {/* ── Modal ─────────────────────────────────────────────── */}
      {open && (
        <div
          className="mb-3 w-72 max-h-[75vh] overflow-y-auto rounded-xl shadow-2xl
                     bg-white/90 backdrop-blur p-4 dark:bg-gray-800/90"
        >
          <h3 className="text-lg font-semibold mb-3 dark:text-white">
            {t('etiquette_title')}
          </h3>

          {/* 실제 본문: JSX·Markdown 등으로 교체 */}
          <ol className="list-decimal space-y-1 pl-5 text-sm dark:text-gray-200">
            <li>{t('etiquette_detail1')}</li>
            <li>{t('etiquette_detail2')}</li>
            <li>{t('etiquette_detail3')}</li>
            <li>{t('etiquette_detail4')}</li>
            <li>{t('etiquette_detail5')}</li>
            <li>{t('etiquette_detail6')}</li>
            <li>{t('etiquette_detail7')}</li>
            {/* … */}
          </ol>

          <button
            onClick={() => setOpen(false)}
            className="mt-4 w-full rounded-md bg-amber-500 py-1.5 text-white
                       hover:bg-amber-600 focus:outline-none focus:ring-4
                       focus:ring-amber-300 dark:focus:ring-amber-700"
          >
            {t('etiquette_close')}
          </button>
        </div>
      )}

      {/* ── FAB ──────────────────────────────────────────────── */}
      <button
        type="button"
        aria-label={t('etiquette_button')}
        onClick={() => setOpen(!open)}
        className="grid h-14 w-14 place-items-center rounded-full bg-amber-400
                   text-white text-xl shadow-xl ring-offset-2
                   hover:bg-amber-500 focus:outline-none focus:ring-4
                   focus:ring-amber-300 dark:focus:ring-amber-700"
      >
        ❓
      </button>
    </div>
  );
}