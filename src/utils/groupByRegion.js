import onsenData from '../data.js';

export const regionMap = {
    /* Hokkaido */
    Hokkaido: 'Hokkaido', // 노보리베츠

    /* Tohoku */
    Aomori: 'Tohoku',   // 스카유
    Miyagi: 'Tohoku',   // 자오
    Yamagata: 'Tohoku',   // 긴잔

    /* Kanto */
    Gunma: 'Kanto',   // 쿠사츠·시마·이카호 
    Tochigi: 'Kanto',   // 키누가와
    Kanagawa: 'Kanto',   // 하코네

    /* Chubu */
    Nagano: 'Chubu',      // 시부
    Gifu: 'Chubu',      // 게로

    /* Kansai */
    Hyogo: 'Kansai',   // 아리마·키노사키
    Wakayama: 'Kansai',   // 시라하마

    /* Shikoku */
    Ehime: 'Shikoku',     // 도고

    /* Kyushu */
    Kumamoto: 'Kyushu',  // 구로카와
    Oita: 'Kyushu',  // 벳푸·유후인
    Nagasaki: 'Kyushu',  // 운젠(시마바라)
    Kagoshima: 'Kyushu',  // 이부스키
};

export function groupByRegion(list = onsenData) {
    return list.reduce((acc, o) => {
        const pref = typeof o.prefecture === 'string'
            ? o.prefecture
            : o.prefecture.en;          // 다국어 객체면 영어 fallback
        const region = regionMap[pref] || 'Others';
        (acc[region] ||= []).push(o);
        return acc;
    }, {});
}
