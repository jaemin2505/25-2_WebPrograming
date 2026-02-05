import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// 각 언어별 번역표
const resources = {
  ko: {
    translation: {
      hero_water: '물',
      hero_title_rest: '로 알아보는 일본 온천 여행',
      hero_title2: '일본 온천 여행',
      hero_sub: '당신에게 딱 맞는 일본 온천 찾기',
      traveller_label: '추천 여행객 ',
      traveller_q: '누구와 여행 중인가요?',
      traveller_all: '전체',
      traveller_family: '가족',
      traveller_couple: '커플',
      traveller_solo: '혼자',
      traveller_friend: '친구',
      map_title: '지도 보기',
      not_found: '온천 정보를 찾을 수 없습니다.',
      passport_list: '관심 온천',
      passport_empty: '아직 관심 온천이 없습니다',
      passport_button: '관심 온천',
      etiquette_button: '이용 안내',
      etiquette_title: '온천 이용 에티켓',
      etiquette_close: '닫기',
      etiquette_detail1: '입욕 전 반드시 몸을 깨끗이 씻어야 합니다.',
      etiquette_detail2: '타투나 문신이 있으면 입장 불가능한 온천도 있으니 미리 확인하세요.',
      etiquette_detail3: '욕탕에 수건을 담그거나 머리를 담그면 안됩니다.',
      etiquette_detail4: '다른 이용자에게 불편을 주지 않도록 큰 소리로 대화하면 안됩니다.',
      etiquette_detail5: '욕조에서 뛰거나 장난치지면 안됩니다.',
      etiquette_detail6: '장시간 온천욕은 어지러움 등을 유발할 수 있으므로 10~15분 이내 이용 후 휴식을 권장합니다.',
      etiquette_detail7: '사진 촬영은 지정된 장소 외 욕탕 내부에서는 금지합니다.',
      etiquette_subtitle: '온천을 처음 찾는 분도 안심하고 즐길 수 있도록 필수 매너를 정리했습니다.',
      water_type: "온천수 종류",
      effects: "효능",
      introduction: "온천 소개",
      access: "찾아가는 길",
      passes: "이용권 / 패스",
      stays: "추천 숙소",
      itinerary: "추천 일정",
      one: "당일치기",
      two: "2박 3일",
      activities: "즐길거리",
      season_highlights: "계절별 매력",
      photo_spots: "포토스팟",
      view_all_stays: '전체 숙소 보기',
      back: '뒤로가기',
      more_info: '더 알아보기',
      reset_stamp: '관심 온천 초기화',
      fit: '나에게 맞는',
      find: '찾기',
      search: {
        title: "나에게 맞는 온천 찾기",
        environment: {
          question: "어떤 분위기의 온천을 원하세요?",
          option: {
            nature: "자연 속",
            city: "도심 속"
          }
        },
        experience: {
          question: "온천을 어떻게 즐기고 싶으신가요?",
          option: {
            healing: "힐링",
            activity: "액티비티"
          }
        },
        travelWith: {
          question: "누구와 여행하시나요?",
          option: {
            family: "가족",
            couple: "커플",
            solo: "혼자",
            friend: "친구"
          }
        },
        season: {
          question: "어떤 계절에 가고 싶으세요?",
          spring: "봄",
          summer: "여름",
          autumn: "가을",
          winter: "겨울"
        },
        common: {
          all: "모두"
        },
        noResults: "조건에 맞는 온천이 없습니다.",
        retry: "다시 질문하기",
        resultPrefix: "당신에게 딱 맞는 온천은...",
      },
      region: {
        Hokkaido: '홋카이도',
        Tohoku: '도호쿠',
        Kanto: '간토',
        Chubu: '주부',
        Kansai: '간사이',
        Shikoku: '시코쿠',
        Kyushu: '큐슈',
        Others: '기타'
      },
      add: '이(가) 즐겨찾기에 추가되었습니다.',
      delete: '이(가) 즐겨찾기에서 삭제되었습니다.',
    },
  },
  ja: {
    translation: {
      hero_water: '水',
      hero_title_rest: 'で調べる日本の温泉旅行',
      hero_sub: 'あなたにぴったりの日本の温泉を探そう',
      traveller_label: 'おすすめ ',
      traveller_q: '誰と旅していますか？',
      traveller_all: 'すべて',
      traveller_family: '家族',
      traveller_couple: 'カップル',
      traveller_solo: 'ひとり',
      traveller_friend: '友達',
      map_title: 'マップビュー',
      not_found: '温泉情報が見つかりません。',
      passport_list: 'お気に入り温泉',
      passport_empty: 'まだお気に入り温泉がありません',
      passport_button: 'お気に入り温泉',
      etiquette_button: 'ご利用案内',
      etiquette_title: '温泉マナー',
      etiquette_close: '閉じる',
      etiquette_detail1: '入浴前に必ず体をきれいに洗わなければなりません。',
      etiquette_detail2: 'タトゥーやタトゥーがあると入場できない温泉もありますので、事前に確認しましょう。',
      etiquette_detail3: 'お風呂にタオルを浸したり、髪を浸してはいけません。',
      etiquette_detail4: '他の利用者に迷惑をかけないように大きな声で話してはいけません。',
      etiquette_detail5: 'お風呂で走ったり、ふざけたりしてはいけません。',
      etiquette_detail6: '長時間の温泉浴はめまいなどを誘発することがあるので、10~15分以内の利用後の休息をお勧めします。',
      etiquette_detail7: '写真撮影は、指定された場所以外の浴場の内部では禁止します。',
      etiquette_subtitle: '初めて温泉を訪れる方も安心して楽しめるように、必須のマナーをまとめました。',
      water_type: "温泉の種類",
      effects: "効能",
      introduction: "温泉紹介",
      access: "アクセス",
      passes: "利用券 / パス",
      stays: "おすすめ宿泊施設",
      itinerary: "おすすめ日程",
      one: "日帰り",
      two: "2泊3日",
      activities: "アクティビティ",
      season_highlights: "季節の魅力",
      photo_spots: "フォトスポット",
      view_all_stays: '全宿泊施設を見る',
      back: '戻る',
      more_info: 'もっと知る',
      reset_stamp: 'お気に入り温泉をリセット',
      fit: 'あなたに合った',
      find: '探す',
      search: {
        title: "ぴったりの温泉を探す",
        environment: {
          question: "どんな雰囲気の温泉が良いですか？",
          option: {
            nature: "自然の中",
            city: "都会の中"
          }
        },
        experience: {
          question: "どのように楽しみたいですか？",
          option: {
            healing: "癒し",
            activity: "アクティビティ"
          }
        },
        travelWith: {
          question: "誰と旅行しますか？",
          option: {
            family: "家族",
            couple: "カップル",
            solo: "一人",
            friend: "友達"
          }
        },
        season: {
          question: "どの季節に行きたいですか？",
          spring: "春",
          summer: "夏",
          autumn: "秋",
          winter: "冬"
        },
        common: {
          all: "すべて"
        },
        noResults: "条件に一致する温泉が見つかりませんでした。",
        retry: "もう一度試す",
        resultPrefix: "あなたにぴったりの温泉は...",
      },
      region: {
        Hokkaido: '北海道',
        Tohoku: '東北',
        Kanto: '関東',
        Chubu: '中部',
        Kansai: '関西',
        Shikoku: '四国',
        Kyushu: '九州',
        Others: 'その他'
      },
      add: 'がお気に入りに追加されました。',
      delete: 'がお気に入りから削除されました。',
    }
  },
  en: {
    translation: {
      hero_water: 'Water',
      hero_title_rest: '-Based Guide to Japanese Hot Springs',
      hero_title2: 'Hot Springs by Water',
      hero_sub: 'Find the perfect Japanese onsen for you',
      traveller_label: 'Recommended for ',
      traveller_q: 'Who are you travelling with?',
      traveller_all: 'All',
      traveller_family: 'Family',
      traveller_couple: 'Couple',
      traveller_solo: 'Solo',
      traveller_friend: 'Friends',
      map_title: 'Map View',
      not_found: 'Onsen not found.',
      passport_list: 'Favorite Onsen',
      passport_empty: 'No favorite onsen yet',
      passport_button: 'Favorite Onsen',
      etiquette_button: 'Bath Etiquette',
      etiquette_title: 'Onsen Etiquette',
      etiquette_close: 'Close',
      etiquette_detail1: 'Make sure to wash your body thoroughly before bathing.',
      etiquette_detail2: 'There are hot springs where you can\'t enter if you have tattoos or tattoos, so check them out in advance.',
      etiquette_detail3: 'Do not dip towels in the bath or dip your hair in it.',
      etiquette_detail4: 'Don\'t talk loudly so that you don\'t inconvenience other users.',
      etiquette_detail5: 'Don\'t run or mess around in the bathtub.',
      etiquette_detail6: 'Long hot spring baths can cause dizziness, so it is recommended to rest after using within 10 to 15 minutes.',
      etiquette_detail7: 'Photography is prohibited inside the bath outside the designated place.',
      etiquette_subtitle: 'We have organized the essential manners so that even first-time visitors to the onsen can enjoy it with confidence.',
      water_type: "Types of Hot Spring Water",
      effects: "Effects",
      introduction: "Onsen Introduction",
      access: "Access",
      passes: "Passes",
      stays: "Recommended Stays",
      itinerary: "Recommended Itinerary",
      one: "Day Trip",
      two: "2 Nights 3 Days",
      activities: "Activities",
      season_highlights: "Season Highlights",
      photo_spots: "Photo Spots",
      view_all_stays: 'View All Stays',
      back: 'Back',
      more_info: 'More Info',
      reset_stamp: 'Clear favorites',
      fit: 'Finding a',
      find: 'that suits me',
      search: {
        title: "Find Your Perfect Hot Spring",
        environment: {
          question: "What setting do you prefer?",
          option: {
            nature: "In Nature",
            city: "In the City"
          }
        },
        experience: {
          question: "How would you like to enjoy it?",
          option: {
            healing: "Healing",
            activity: "Activity"
          }
        },
        travelWith: {
          question: "Who are you traveling with?",
          option: {
            family: "Family",
            couple: "Couple",
            solo: "Solo",
            friend: "Friends"
          }
        },
        season: {
          question: "Which season do you prefer?",
          spring: "Spring",
          summer: "Summer",
          autumn: "Autumn",
          winter: "Winter"
        },
        common: {
          all: "All"
        },
        noResults: "No matching hot springs found.",
        retry: "Try Again",
        resultPrefix: "The perfect hot spring for you is...",
      },
      region: {
        Hokkaido: 'Hokkaido',
        Tohoku: 'Tohoku',
        Kanto: 'Kanto',
        Chubu: 'Chubu',
        Kansai: 'Kansai',
        Shikoku: 'Shikoku',
      },
      add: 'has been added to your favorites.',
      delete: 'has been removed from your favorites.',
    }
  }
};

// 초기화
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('lang') || 'ko',   // 기본 한국어
    fallbackLng: 'ko',
    interpolation: { escapeValue: false }
  });

export default i18n;
