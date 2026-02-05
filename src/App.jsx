import { useEffect, useState, useRef } from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    useParams,
    useNavigate
} from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from './i18n';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import onsenData from './data.js';
import './leaflet-fix.js';

import HeroSlider from './components/HeroSlider';
import { groupByRegion, regionMap } from './utils/groupByRegion';
import { iconMap } from './utils/iconMap';
import EtiquetteModal from './components/EtiquetteModal';
import EtiquettePage from './components/EtiquettePage';
import ScrollToTop from './components/ScrollToTop';
import SearchPage from './components/SearchPage';
import { SnackbarProvider, useSnackbar } from './components/SnackbarContext';
import FadeSlideSection from './components/FadeSlideSection';
import WaveDivider from './components/WaveDivider';
import LoadingIndicator from './components/LoadingIndicator';

// GSAP 플러그인은 한 번만 등록
if (!gsap.core.globals()['ScrollTrigger']) gsap.registerPlugin(ScrollTrigger);

const tileConfig = {
    ko: {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attr: '&copy; <a href="https://openstreetmap.org/">OpenStreetMap</a> contributors',
    },
    ja: {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attr: '&copy; <a href="https://openstreetmap.org/">OpenStreetMap</a> contributors',
    },
    en: {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attr: '&copy; <a href="https://openstreetmap.org/">OpenStreetMap</a> contributors',
    },
};

export default function App() {
    const [isLoading, setIsLoading] = useState(false);

    return (
        <SnackbarProvider>
            <Router>
                <ScrollToTop />
                {isLoading && <LoadingIndicator />}

                <div className="font-sans scroll-smooth min-h-screen bg-white dark:bg-gray-900">
                    <Header />
                    <EtiquetteModal />

                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/search" element={<SearchPage />} />
                        <Route path="/onsen/:id" element={<OnsenDetail />} />
                        <Route path="/etiquette" element={<EtiquettePage />} />
                    </Routes>
                </div>
            </Router>
        </SnackbarProvider>
    );
}

/* -------------------------------------------------------------
   🔝 Header — 로고 / 다크모드 / 언어 토글
------------------------------------------------------------- */
function Header() {
    const [dark, setDark] = useState(
        () =>
            window.matchMedia('(prefers-color-scheme: dark)').matches ||
            new Date().getHours() >= 22 ||
            new Date().getHours() <= 5
    );
    const [open, setOpen] = useState(false);
    const dropRef = useRef(null);
    const { t, i18n } = useTranslation();

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark);
    }, [dark]);

    useEffect(() => {
        if (!open) return;
        const close = (e) =>
            dropRef.current &&
            !dropRef.current.contains(e.target) &&
            setOpen(false);
        document.addEventListener('mousedown', close);
        return () => document.removeEventListener('mousedown', close);
    }, [open]);

    const changeLang = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('lang', lng);
        setOpen(false);
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50 backdrop-blur shadow-md bg-white/70 dark:bg-gray-900/70">
            <div className="max-w-7xl mx-auto flex items-center justify-between p-4 gap-3">
                <Link
                    to="/"
                    className="text-xl font-bold tracking-tight text-brand dark:text-white"
                >
                    ♨️ {t('hero_water')}
                    {t('hero_title_rest')} {t('hero_title2')}
                </Link>

                <Link
                    to="/search"
                    className="ml-auto px-4 py-2 flex items-center bg-blue-400 text-white rounded-full hover:bg-blue-500 transition"
                >
                    {t('fit')}
                    <img
                        src="/img/onsen.png"
                        alt="온천"
                        className="inline-block w-5 h-5 mx-1"
                    />
                    {t('find')}
                </Link>

                <div className="relative flex items-center gap-3">
                    <Link
                        to="/etiquette"
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-500 text-white font-semibold shadow-lg focus:outline-none focus:ring-4 focus:ring-amber-300 dark:focus:ring-amber-700 transition"
                    >
                        🛁 {t('etiquette_button')}
                    </Link>

                    <button
                        onClick={() => setDark(!dark)}
                        className="rounded-full p-2 hover:bg-gray-200 dark:hover:bg-gray-700"
                        aria-label="toggle dark mode"
                    >
                        {dark ? '🌞' : '🌙'}
                    </button>

                    <button
                        onClick={() => setOpen(!open)}
                        className="px-3 py-1 rounded-full bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
                    >
                        {i18n.language.toUpperCase()}
                    </button>
                    {open && (
                        <ul
                            ref={dropRef}
                            className="absolute right-0 top-full mt-1 w-24 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow max-h-52 overflow-auto"
                        >
                            {['ko', 'ja', 'en'].map((lng) => (
                                <li key={lng}>
                                    <button
                                        onClick={() => changeLang(lng)}
                                        className="block w-full text-left px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
                                    >
                                        {lng === 'ko'
                                            ? '한국어'
                                            : lng === 'ja'
                                                ? '日本語'
                                                : 'English'}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </header>
    );
}

/* -------------------------------------------------------------
   Home — Hero ▶︎ Traveller Filter ▶︎ Map ▶︎ Card List
------------------------------------------------------------- */
function Home() {
    const { t, i18n } = useTranslation();
    const lang = i18n.language.slice(0, 2);
    const [filter, setFilter] = useState(() => localStorage.getItem('traveller') || 'all');
    const show = useSnackbar();
    const [stamp, setStamp] = useState(() => JSON.parse(localStorage.getItem('stamp') || '[]'));
    const navigate = useNavigate();

    useEffect(() => {
        gsap.to('.heroWrap img', {
            scale: 1.1,
            scrollTrigger: {
                trigger: '.heroWrap',
                scrub: true,
                start: 'top top',
                end: '+=1000',
            },
        });
    }, []);

    const clearStamp = () => {
        setStamp([]);
        localStorage.setItem('stamp', JSON.stringify([]));
    };

    const filtered =
        filter === 'all'
            ? onsenData
            : onsenData.filter((o) => o.tags.includes(filter));

    const grouped = groupByRegion(filtered);

    const toggleStamp = (id) => {
        setStamp((prev) => {
            const isAdding = !prev.includes(id);
            const next = isAdding
                ? [...prev, id]
                : prev.filter((s) => s !== id);
            localStorage.setItem('stamp', JSON.stringify(next));

            const onsen = onsenData.find((o) => o.id === id);
            const name = onsen?.name?.[lang] || onsen?.name?.en || '해당 온천';

            // 스낵바 메시지
            show(
                isAdding
                    ? `${name}${t('add')}`
                    : `${name}${t('delete')}`
            );
            return next;
        });
    };

    return (
        <>
            {/* 1) Hero Slider */}
            <FadeSlideSection className="relative heroWrap py-12">
                <HeroSlider />

                {/* 슬라이더 중앙 오버레이 텍스트 */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
                    <img
                        src="/img/splash.png"
                        alt="splash"
                        className="self-start mb-6 w-24 h-auto ml-[200px] relative top-9"
                    />
                    <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
                        <span className="text-sky-400">{t('hero_water')}</span>{t('hero_title_rest')}
                    </h1>
                    <p className="mt-4 text-lg md:text-3xl text-white drop-shadow-md">
                        {t('hero_sub')}
                    </p>
                </div>
            </FadeSlideSection>

            <WaveDivider />

            {/* 2) Traveller Filter */}
            <FadeSlideSection className="py-8 bg-gray-50 dark:bg-gray-900">
                <section className="max-w-6xl mx-auto px-4 flex gap-4">
                    {['all', 'family', 'couple', 'solo', 'friend'].map((key) => (
                        <button
                            key={key}
                            onClick={() => {
                                setFilter(key);
                                localStorage.setItem('traveller', key);
                            }}
                            className={`px-4 py-2 rounded-full ${filter === key ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'
                                } transition`}
                        >
                            {iconMap[key]} {t(`traveller_${key}`)}
                        </button>
                    ))}
                    <button
                        onClick={clearStamp}
                        className="ml-auto px-4 py-2 bg-red-400 text-white rounded-full hover:bg-red-500 transition"
                    >
                        {t('reset_stamp')}
                    </button>
                </section>
            </FadeSlideSection>

            <WaveDivider />

            {/* 3) Map */}
            <FadeSlideSection className="py-10">
                <section className="max-w-6xl mx-auto px-4">
                    <MapContainer
                        center={filtered[0]?.coords || [35, 135]}
                        zoom={5}
                        className="h-96 rounded-lg"
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution="&copy; OpenStreetMap contributors"
                        />
                        {filtered.map((o) => (
                            <Marker key={o.id} position={o.coords}>
                                <Popup>
                                    <Link to={`/onsen/${o.id}`} className="font-bold">
                                        {o.name[lang]}
                                    </Link>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </section>
            </FadeSlideSection>

            <WaveDivider />

            {/* 4) 지역별 카드 리스트 */}
            <FadeSlideSection className="py-12">
                {Object.entries(grouped).map(([regionKey, list]) => (
                    <div key={regionKey} className="mb-12">
                        {/* 지역명도 t('region.<키>')로 다국어 처리 */}
                        <h2 className="text-2xl font-semibold mb-4 dark:text-white pl-5">
                            {t(`region.${regionKey}`)}
                        </h2>
                        <section className="grid gap-6 px-4 md:px-0 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
                            {list.map(o => (
                                <Link
                                    key={o.id}
                                    to={`/onsen/${o.id}`}
                                    className="block focus:outline-none focus:ring-2 focus:ring-amber-400"
                                >
                                    <OnsenCard
                                        {...o}
                                        stamped={stamp.includes(o.id)}
                                        toggleStamp={() => toggleStamp(o.id)}
                                    />
                                </Link>
                            ))}
                        </section>
                    </div>
                ))}
            </FadeSlideSection>

            {/* 5) Passport (즐겨찾기 버튼 + 목록) */}
            <Passport stampedIds={stamp} data={onsenData} />
        </>
    );
}

/* -------------------------------------------------------------
   📇 OnsenCard
------------------------------------------------------------- */
const pickLang = (val, lang) => (typeof val === 'string' ? val : val?.[lang] || val?.en || '');

function OnsenCard({ id, name, prefecture, thumb, tags = [], stamped, toggleStamp }) {
    const { t, i18n } = useTranslation();
    const lang = i18n.language.slice(0, 2);

    const displayName = pickLang(name, lang);
    const displayPref = pickLang(prefecture, lang);

    return (
        <div className="group relative overflow-hidden rounded-2xl shadow hover:shadow-lg transition bg-white dark:bg-gray-800">
            <img
                src={thumb}
                alt={displayName}
                className="w-full h-32 lg:h-40 object-cover group-hover:scale-105 transition"
            />

            <div className="p-4">
                <h3 className="text-lg font-semibold mb-1 dark:text-white">{displayName}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-300 mb-2">{displayPref}</p>
                <span className="font-medium">{t('traveller_label')}:</span>
                {['family', 'couple', 'solo', 'friend'].map(
                    (tg) => tags.includes(tg) && (
                        <span key={tg} title={tg} className="text-lg">
                            {iconMap[tg]}
                        </span>
                    ),
                )}
                {tags.length === 0 && (
                    <span title="all" className="text-lg">
                        {iconMap.all}
                    </span>
                )}
            </div>

            <button
                type="button"
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleStamp(id);
                }}
                className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur bg-white/60 shadow ${stamped ? 'text-amber-500' : 'text-gray-400 hover:text-amber-400'
                    }`}
                title="Add to stamp rally"
            >
                {stamped ? '✔' : '➕'}
            </button>
        </div>
    );
}

/* -------------------------------------------------------------
   🗺️ OnsenDetail
------------------------------------------------------------- */
function OnsenDetail() {
    const { t, i18n } = useTranslation();
    const { id } = useParams();
    const onsen = onsenData.find((o) => o.id === id) ?? null;
    const lang = i18n.language.slice(0, 2);
    const navigate = useNavigate();

    /* 이미지 배열 안전 처리 */
    const imgs = onsen?.images?.length ? onsen.images : onsen?.thumb ? [onsen.thumb] : ['/imgs/placeholder.jpg'];
    const [cur, setCur] = useState(0);

    const [expanded, setExpanded] = useState(
        new Array(onsen.stays?.[lang]?.length).fill(false)
    );

    /* 5초마다 다음 이미지 */
    useEffect(() => {
        if (!imgs.length) return;
        const tid = setInterval(() => setCur((p) => (p + 1) % imgs.length), 5000);
        return () => clearInterval(tid);
    }, [imgs.length]);

    if (!onsen) {
        return <p className="mt-24 text-center dark:text-white">{t('not_found')}</p>;
    }

    /* 다국어 필드 변환 */
    const name = pickLang(onsen.name, lang);
    const prefecture = pickLang(onsen.prefecture, lang);
    const desc = pickLang(onsen.description ?? '', lang);
    const tagline = pickLang(onsen.tagline ?? '', lang);
    const waterType = pickLang(onsen.waterType ?? '', lang);
    const effectsRaw = onsen.effects ?? [];
    const effects = Array.isArray(effectsRaw)
        ? effectsRaw
        : Array.isArray(effectsRaw[lang] ?? effectsRaw.en)
            ? (effectsRaw[lang] ?? effectsRaw.en)
            : String(pickLang(effectsRaw, lang))
                .split(/\s*,\s*/)
                .filter(Boolean);

    return (
        <article className="pt-20 max-w-5xl mx-auto px-10 flex-grow">
            {/* 1) 이미지 슬라이더 */}
            <img
                src={imgs[cur]}
                alt={`${name} ${cur + 1}`}
                className="w-full h-[70vh] md:h-[85vh] object-cover rounded-2xl mb-6 transition-opacity duration-700"
            />

            {/* 2) 온천 이름(name) */}
            <h1 className="text-3xl font-bold mb-2 dark:text-white">{name}</h1>

            {/* 3) 헤드카피(tagline) */}
            {tagline && (
                <h2 className="text-2xl font-semibold mb-4 text-amber-600 dark:text-amber-300">
                    {tagline}
                </h2>
            )}

            {/* 4) 소개문(description) */}
            {desc && (
                <section className="mb-8 border-b border-gray-300 pb-4">
                    <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                        {t('introduction')}
                    </h3>
                    <p className="leading-7 whitespace-pre-line text-gray-700 dark:text-gray-300">
                        {desc}
                    </p>
                </section>
            )}

            {/* 5) 온천수 종류 */}
            {waterType && (
                <section className="mb-8 border-b border-gray-300 pb-4">
                    <h3 className="flex items-center text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                        <span className="mr-2">{iconMap.water_type}</span> {t('water_type')}
                    </h3>
                    <p className="text-base text-gray-800 dark:text-gray-200">
                        {waterType}
                    </p>
                </section>
            )}

            {/* 6) 효능 */}
            {effects.length > 0 && (
                <section className="mb-8 border-b border-gray-300 pb-4">
                    <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                        <span className="mr-2">{iconMap.effects}</span> {t('effects')}
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                        {effects.map((eff) => (
                            <li key={eff}>{eff}</li>
                        ))}
                    </ul>
                </section>
            )}

            {/* 7) 찾아가는 길 */}
            {onsen.access?.[lang]?.length > 0 && (
                <section className="mb-8 border-b border-gray-300 pb-4">
                    <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                        <span className="mr-2">{iconMap.access}</span> {t('access')}
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                        {onsen.access[lang].map((line, i) => (
                            <li key={i}>{line}</li>
                        ))}
                    </ul>
                </section>
            )}

            {/* 8) 이용권 / 패스 */}
            <section className="mb-8 border-b border-gray-300 pb-4">
                <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                    <span className="mr-2">{iconMap.passes}</span> {t('passes')}
                </h3>
                <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                    {onsen.passes?.[lang]?.map((item, i) => (
                        <li key={i}>
                            {item}
                            {onsen.passes.links?.[i] && (
                                <>
                                    <br />
                                    <a
                                        href={onsen.passes.links[i]}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 underline dark:text-blue-400"
                                    >
                                        {onsen.passes.links[i]}
                                    </a>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            </section>

            {/* 추천 숙소 */}
            <section className="mb-8 border-b border-gray-300 pb-4">
                <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                    <span className="mr-2">{iconMap.stays}</span> {t('stays')}
                </h3>
                <div className="space-y-6">
                    {onsen.stays?.[lang]?.map((desc, i) => (
                        <div key={i}>
                            <div className="flex gap-4 mb-2">
                                <img
                                    src={onsen.stays.images?.[i * 2]}
                                    alt={`Stay ${i + 1} image 1`}
                                    className="w-72 h-48 object-cover rounded shadow"
                                />
                                <img
                                    src={onsen.stays.images?.[i * 2 + 1]}
                                    alt={`Stay ${i + 1} image 2`}
                                    className="w-72 h-48 object-cover rounded shadow"
                                />
                            </div>
                            <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                                <li>
                                    {desc}
                                </li>
                            </ul>

                            {/* 자세히 알아보기 */}
                            <details>
                                <summary className='cursor-pointer text-gray-700 dark:text-gray-300 hover:underline mt-2'>
                                    {t('more_info')}
                                </summary>
                                <p className="mt-2 text-gray-600 dark:text-gray-300">
                                    {onsen.stays.hiddenDescriptions?.[lang]?.[i] || '추가 정보가 없습니다.'}
                                </p>
                            </details>
                        </div>
                    ))}
                </div>
                {onsen.stays?.links?.length > 0 && (
                    <div className="mt-2">
                        {onsen.stays.links.map((link, i) => (
                            <a
                                key={i}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-blue-600 underline dark:text-blue-400 mt-1"
                            >
                                {t('view_all_stays')}
                            </a>
                        ))}
                    </div>
                )}
            </section>

            {/* 추천 일정 */}
            {onsen.itinerary?.[lang] && (
                <section className="mb-8 border-b border-gray-300 pb-4">
                    <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                        <span className="mr-2">{iconMap.itinerary}</span> {t('itinerary')}
                    </h3>
                    {onsen.itinerary[lang].dayTrip?.length > 0 && (
                        <>
                            <h4 className="font-semibold mt-2 dark:text-gray-200">{t('one')}</h4>
                            <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                                {onsen.itinerary[lang].dayTrip.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </>
                    )}
                    {onsen.itinerary[lang].twoNights?.length > 0 && (
                        <>
                            <h4 className="font-semibold mt-2 dark:text-gray-200">{t('two')}</h4>
                            <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                                {onsen.itinerary[lang].twoNights.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </>
                    )}
                </section>
            )}

            {/* 주요 활동 */}
            {onsen.activities?.[lang]?.length > 0 && (
                <section className="mb-8 border-b border-gray-300 pb-4">
                    <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                        <span className="mr-2">{iconMap.activities}</span> {t('activities')}
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                        {onsen.activities[lang].map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </section>
            )}

            {/* 계절별 매력 */}
            {onsen.seasonHighlights?.[lang] && (
                <section className="mb-8 border-b border-gray-300 pb-4">
                    <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                        <span className="mr-2">{iconMap.season_highlights}</span> {t('season_highlights')}
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                        <li><strong>봄:</strong> {onsen.seasonHighlights[lang].spring}</li>
                        <li><strong>여름:</strong> {onsen.seasonHighlights[lang].summer}</li>
                        <li><strong>가을:</strong> {onsen.seasonHighlights[lang].autumn}</li>
                        <li><strong>겨울:</strong> {onsen.seasonHighlights[lang].winter}</li>
                    </ul>
                </section>
            )}

            {/* 포토 스팟 */}
            {onsen.photoSpots?.[lang]?.length > 0 && (
                <section className="mb-8 border-b border-gray-300 pb-4">
                    <h3 className="text-xl font-extrabold text-blue-500 mb-2 border-l-4 border-blue-400 pl-2">
                        <span className="mr-2">{iconMap.photo_spots}</span> {t('photo_spots')}
                    </h3>
                    <ul className="list-disc list-inside space-y-1 text-base text-gray-800 dark:text-gray-200">
                        {onsen.photoSpots[lang].map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </section>
            )}

            <button
                onClick={() => navigate(-1)}
                className="fixed top-20 left-10 z-20 inline-flex items-center gap-1 px-4 py-2 rounded-md font-medium text-blue-700 dark:text-blue-200 bg-blue-100/80 dark:bg-gray-700/60 backdrop-blur-sm shadow hover:bg-blue-200/80 transition"
            >
                ← {t('back')}
            </button>
        </article>
    );
}

/* -------------------------------------------------------------
   🧳 Passport (고정 버튼+목록)
------------------------------------------------------------- */
function Passport({ stampedIds = [], data = [] }) {
    const { t, i18n } = useTranslation();
    const lang = i18n.language;
    const [open, setOpen] = useState(false);

    /* 스탬프 찍은 온천 객체 + 변환된 이름 */
    const stampedList = data.filter((o) => stampedIds.includes(o.id));
    const names = stampedList.map((o) => pickLang(o.name, lang));

    return (
        <div className="fixed bottom-6 right-6 flex flex-col items-end z-50">
            {/* 펼쳐진 목록 */}
            {open && (
                <div className="mb-2 w-60 max-h-60 overflow-y-auto bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-lg rounded-lg p-4">
                    <h3 className="font-semibold mb-2">{t('passport_list')}</h3>
                    {names.length ? (
                        <ul className="space-y-1 text-sm">
                            {names.map((n) => (
                                <li key={n}>✔ {n}</li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t('passport_empty')}</p>
                    )}
                </div>
            )}

            {/* 원형 버튼 */}
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="w-16 h-16 rounded-full bg-amber-500 text-white flex flex-col items-center justify-center shadow-xl focus:outline-none focus:ring-4 focus:ring-amber-300"
                aria-label={t('passport_button')}
            >
                <span className="text-xl font-bold">{stampedIds.length}</span>
                <span className="text-[10px] leading-none">{t('passport_button')}</span>
            </button>
        </div>
    );
}
