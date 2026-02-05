import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import onsenData from '../data.js';
import { useTranslation } from 'react-i18next';

export default function SearchPage() {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({});

    const QUESTIONS = [
        {
            key: 'environment',
            question: t('search.environment.question'),
            options: [
                { label: t('search.environment.option.nature'), value: 'nature' },
                { label: t('search.environment.option.city'), value: 'city' },
                { label: t('search.common.all'), value: 'all' },
            ],
        },
        {
            key: 'experience',
            question: t('search.experience.question'),
            options: [
                { label: t('search.experience.option.healing'), value: 'healing' },
                { label: t('search.experience.option.activity'), value: 'activity' },
                { label: t('search.common.all'), value: 'all' },
            ],
        },
        {
            key: 'travelWith',
            question: t('search.travelWith.question'),
            options: [
                { label: t('search.travelWith.option.family'), value: 'family' },
                { label: t('search.travelWith.option.couple'), value: 'couple' },
                { label: t('search.travelWith.option.solo'), value: 'solo' },
                { label: t('search.travelWith.option.friend'), value: 'friend' },
                { label: t('search.common.all'), value: 'all' },
            ],
        },
        {
            key: 'season',
            question: t('search.season.question'),
            options: [
                { label: t('search.season.spring'), value: 'spring' },
                { label: t('search.season.summer'), value: 'summer' },
                { label: t('search.season.autumn'), value: 'autumn' },
                { label: t('search.season.winter'), value: 'winter' },
                { label: t('search.common.all'), value: 'all' },
            ],
        },
    ];

    const currentQ = QUESTIONS[step];

    const handleSelect = (value) => {
        setAnswers((prev) => ({ ...prev, [currentQ.key]: value }));
        setStep((s) => s + 1);
    };

    const isDone = step >= QUESTIONS.length;

    const filtered = isDone
        ? onsenData.filter((o) => {
            const matchEnv = answers.environment === 'all' || o.environment === answers.environment;
            const matchExp = answers.experience === 'all' || o.experience === answers.experience;
            const matchTravel = answers.travelWith === 'all' || o.tags.includes(answers.travelWith);
            return matchEnv && matchExp && matchTravel;
        })
        : [];

    return (
        <main className="pt-24 px-4 max-w-xl mx-auto flex flex-col justify-center min-h-screen relative">
            {!isDone ? (
                <div className="transform -translate-y-6 text-center space-y-6">
                    <h1 className="text-3xl font-bold mb-2">{t('search.title')}</h1>
                    <p className="text-lg">{currentQ.question}</p>
                    <div className="flex flex-col items-center gap-4">
                        {currentQ.options.map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => handleSelect(opt.value)}
                                className="w-48 py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                    <button
                        onClick={() => navigate(-1)}
                        className="fixed bottom-0 left-1/2 transform -translate-x-1/2 translate-y-20 inline-flex items-center gap-1 px-4 py-2 rounded-md font-medium text-blue-700 dark:text-blue-200 bg-blue-100/80 dark:bg-gray-700/60 backdrop-blur-sm shadow hover:bg-blue-200/80 transition"
                    >
                        ← {t('back')}
                    </button>
                </div>
            ) : (
                <>
                    <div className="w-full flex flex-col items-center">
                        <img
                            src="/img/onsen_background.png"
                            alt="온천 추천 배경"
                            className="w-72 h-auto mb-6"
                        />
                        <h2 className="text-4xl font-extrabold text-center mb-8 dark:text-white">
                            {t('search.resultPrefix')}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {filtered.length > 0 ? (
                                filtered.map((o) => (
                                    <Link
                                        key={o.id}
                                        to={`/onsen/${o.id}`}
                                        className="block border rounded-lg overflow-hidden shadow hover:shadow-lg bg-white"
                                    >
                                        <img
                                            src={o.thumb}
                                            alt={o.name.en}
                                            className="w-full h-32 object-cover"
                                        />
                                        <div className="p-3">
                                            <h3 className="font-semibold">{o.name[i18n.language]}</h3>
                                            <p className="text-sm text-gray-500">
                                                {o.prefecture[i18n.language]}
                                            </p>
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <p className="col-span-full text-center text-white">
                                    {t('search.noResults')}
                                </p>
                            )}
                        </div>
                        <div className="flex justify-center mt-8 mb-8">
                            <button
                                onClick={() => {
                                    setStep(0);
                                    setAnswers({});
                                }}
                                className="py-2 px-6 bg-gray-200 rounded hover:bg-gray-300 text-gray-800"
                            >
                                {t('search.retry')}
                            </button>
                        </div>
                    </div>
                    {/* 뒤로가기 버튼 */}
                    <button
                        onClick={() => navigate(-1)}
                        className="fixed top-20 left-10 z-20 inline-flex items-center gap-1 px-4 py-2 rounded-md font-medium text-blue-700 dark:text-blue-200 bg-blue-100/80 dark:bg-gray-700/60 backdrop-blur-sm shadow hover:bg-blue-200/80 transition"
                    >
                        ← {t('back')}
                    </button>
                </>
            )}
        </main>
    );
}
