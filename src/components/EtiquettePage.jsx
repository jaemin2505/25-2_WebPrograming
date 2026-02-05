import { useTranslation } from 'react-i18next';

export default function EtiquettePage() {
  const { t } = useTranslation();

  const icons = ['🧼', '🚫', '🧖', '🔇', '❌', '⏱️', '📵'];

  return (
    <main className="pt-24 px-4">
      {/* 헤더 영역 */}
      <header className="mb-10 text-center">
        <h1 className="inline-flex items-center gap-2 text-4xl md:text-5xl font-extrabold
                       text-amber-600 dark:text-amber-300 drop-shadow">
          🛁 {t('etiquette_title')}
        </h1>
        <p className="mt-3 max-w-xl mx-auto text-lg text-gray-600 dark:text-gray-300">
          {t('etiquette_subtitle')}
        </p>
      </header>

      {/* 카드형 리스트 */}
      <section className="max-w-3xl mx-auto grid gap-6 sm:grid-cols-2">
        {[1, 2, 3, 4, 5, 6, 7].map((n, i) => (
          <article key={n}
            className="flex items-start gap-4 bg-white/90 dark:bg-gray-800/90
                       backdrop-blur rounded-2xl p-5 shadow-lg">
            <span className="text-3xl">{icons[i]}</span>
            <p className="leading-7 text-gray-800 dark:text-gray-200">
              {t(`etiquette_detail${n}`)}
            </p>
          </article>
        ))}
      </section>

      <div className="relative">
        {/* 뒤로가기 버튼 */}
        <button
          onClick={() => window.history.back()}  // 모달 닫기 함수 (props로 전달되거나 상태 제어)
          className="fixed top-20 left-10 z-20 inline-flex items-center gap-1 px-4 py-2 rounded-md font-medium text-blue-700 dark:text-blue-200 bg-blue-100/80 dark:bg-gray-700/60 backdrop-blur-sm shadow hover:bg-blue-200/80 transition"
        >
          ← {t('back')}
        </button>
      </div>
    </main>
  );
}