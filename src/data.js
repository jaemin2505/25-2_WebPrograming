export default [
  // ── Kanto & Chubu ──────────────────────────────────────────────
  {
    id: 'hakone',
    name: { ko: '하코네 유모토', ja: '箱根湯本', en: 'Hakone Yumoto' },
    prefecture: { ko: '카나가와', ja: '神奈川', en: 'Kanagawa' },
    coords: [35.2329, 139.1056],
    tags: ['family', 'couple', 'solo', 'friend'],
    thumb: '/hero/hakone01.jpg',
    images: [
      '/img/hakone01.jpg',
      '/img/hakone02.jpg',
    ],
    environment: 'nature',
    experience: 'healing',

    /* ── 기본 소개 ───────────────────────────────────────── */
    tagline: {
      ko: '일본에서 가장 유명한 온천 여행지, 1200년 역사의 하코네',
      ja: '日本を代表する温泉リゾート、1200年の歴史を誇る箱根',
      en: 'Japan’s most famous hot-spring resort - 1,200 years of history in Hakone',
    },
    description: {
      ko: '일본을 대표하는 온천 휴양지로 1200년 전통을 지녔습니다. 도쿄에서 1-2시간이면 닿아 당일·숙박 모두 편리하며, 알칼리성 단순천·염화물천이 피부를 매끈하게 해 줍니다.',
      ja: '日本を代表する温泉リゾートで、都心から1〜2時間とアクセス抜群。アルカリ性単純泉と塩化物泉が肌をなめらかに整えてくれます。',
      en: 'A 1,200-year-old resort only 1-2 h from Tokyo. Alkaline simple & chloride springs leave skin silky smooth.',
    },
    waterType: {
      ko: '알칼리성 단순천, 나트륨-염화물천',
      ja: 'アルカリ性単純泉、ナトリウム-塩化物泉',
      en: 'Alkaline simple spring, sodium-chloride spring',
    },
    effects: {
      ko: ['신경통', '근육통', '관절통', '피부미용', '피로회복'],
      ja: ['神経痛', '筋肉痛', '関節痛', '美肌', '疲労回復'],
      en: ['Neuralgia', 'Muscle pain', 'Joint pain', 'Skin care', 'Fatigue relief'],
    },

    /** 찾아가는 길 */
    access: {
      ko: [
        '버스 : 하네다공항 → 하코네 유모토 직행 (2시간 20분, 약 3,000엔)',
        '신칸센 : 도쿄역 → 오다와라역 (40분) → 하코네 등산열차 (15분)',
        '전철 : 신주쿠역 → 오다큐 로망스카 (1시간 20분, 2,340엔)',
      ],
      ja: [
        'バス : 羽田空港 → 箱根湯本直行 (2時間20分、約3,000円)',
        '新幹線 : 東京駅 → 小田原駅 (40分) → 箱根登山鉄道 (15分)',
        '特急ロマンスカー : 新宿駅 → 箱根湯本 (1時間20分、2,340円)',
      ],
      en: [
        'Bus: Haneda Airport → Hakone-Yumoto direct (2 h 20 m, ¥3,000~)',
        'Shinkansen: Tokyo → Odawara (40 m) → Hakone Tozan Railway (15 m)',
        'Train: Shinjuku → Odakyu Romancecar (1 h 20 m, ¥2,340)',
      ],
    },

    /** 프리패스 / 이용권 */
    passes: {
      ko: ['하코네 프리패스 (8종 교통 무제한)', '로망스카 특급권'],
      ja: ['箱根フリーパス (8種交通乗り放題)', 'ロマンスカー特急券'],
      en: ['Hakone Freepass (unlimited travel on 8 lines)', 'Romancecar limited-express ticket'],
      links: [
        'https://www.odakyu.jp/korean/passes/hakone/',
        'https://www.odakyu.jp/korean/romancecar/',
      ], /* 링크는 공통 */
    },

    /** 추천 숙소 */
    stays: {
      ko: [
        '갓파 텐고쿠 - 역에서 3분, 언덕 위 족욕 데크가 인기 (1만 엔대~)',
        '요시이케 료칸 - 1만 평 정원·6개 자가 원천 (2만 엔대 중반~)',
        '고라 카단 - 옛 황족 별장을 개조한 5성 럭셔리 (8만 엔대~)',
      ],
      ja: [
        'かっぱ天国 — 駅徒歩3分、足湯デッキが人気 (1万円台〜)',
        '吉池旅館 — 1万坪庭園と6源泉 (2万円台中盤〜)',
        '強羅花壇 — 旧皇族別荘を改装した5つ星 (8万円台〜)',
      ],
      en: [
        'Kappa Tengoku - 3 min from station, hill-top footbath (from ¥10k)',
        'Yoshiike Ryokan - 10-acre garden, 6 private sources (mid-¥20k)',
        'Gora Kadan - 5-star relais châteaux in former imperial villa (from ¥80k)',
      ],
      images: [
        '/img/Kappa Tengoku1.jpg',
        '/img/Kappa Tengoku2.jpg',
        '/img/Yoshiike Ryokan1.jpg',
        '/img/Yoshiike Ryokan2.jpg',
        '/img/Gora Kadan1.jpg',
        '/img/Gora Kadan2.jpg',
      ],
      links: [
        "https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_kanagawa_prefecture/hsp_hakone_yumoto_hot_spring_kanagawa/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended"
      ],
      hiddenDescriptions: {
        ko: [
          '역에서 도보 3분, 언덕 위 족욕 데크와 가성비 좋은 노천탕이 인기이며, 1만 엔대부터 가볍게 즐길 수 있습니다.',
          '1만 평 규모의 일본식 정원과 6개의 자가 원천을 갖추었고, 당일 온천＋산책 코스로도 만족도가 높습니다.',
          '옛 황족 별장을 개조한 5성급 럭셔리 리레이 샤또로, 모든 객실에 노천탕이 딸려 있으며 미쉐린 스타 가이세키를 제공합니다.'
        ],
        ja: [
          '駅から徒歩3分、丘の上の足湯デッキとコストパフォーマンスの良い露天風呂が人気で、1万円台から気軽に楽しめます。',
          '1万坪の日本庭園と6つの自家源泉を備え、日帰り温泉＋散策コースでも満足度が高いです。',
          '旧皇族別荘を改装した5つ星のリレ・シャトーで、全客室に露天風呂が付いており、ミシュラン星付きの懐石料理を提供しています。',
        ],
        en: [
          '3 min walk from the station, popular for its hilltop footbath deck and cost-effective open-air baths, starting from ¥10k.',
          'Features a 10-acre Japanese garden and 6 private sources, highly rated for day-use hot springs and walking courses.',
          'A 5-star Relais & Châteaux in a former imperial villa, with open-air baths in all rooms and Michelin-starred kaiseki cuisine.',
        ]
      },
    },

    /** 추천 방문 일정 */
    itinerary: {
      ko: {
        dayTrip: ['오전: 유모토 마을 산책·쇼핑', '점심: 하츠하나 소바', '오후: 로프웨이로 오와쿠다니·온천욕', '저녁: 유바 요리 후 도쿄 복귀'],
        twoNights: ['1일차: 숙소 체크인·노천탕', '2일차: 로프웨이+아시노코 유람선·유넷상', '3일차: 정원 산책 후 귀가'],
      },
      ja: {
        dayTrip: ['午前:湯本村散策·ショッピング', '昼:初花そば', '午後:ロープウェイで大涌谷·温泉浴', '夕方:湯葉料理後東京復帰'],
        twoNights: ['1日目:宿チェックイン·露天風呂', '2日目:ロープウェイ+芦ノ湖遊覧船·ユネッサン', '3日目:庭の散歩後帰宅'],
      },
      en: {
        dayTrip: ['Yumoto Village Walking and Shopping', 'Lunch: Hatsuhana Soba', 'Afternoon: Owakudani · Hot Spring Bath on the ropeway', 'Dinner: Return to Tokyo after Yuba Cooking'],
        TwoNights: ['Day 1: Check -in and open - air bath at the hotel], Day 2: Ropeway + Asinoco Cruise Ship and Unnet Award], Day 3: Return home after walking in the garden'],
      },
    },

    /** 즐길거리 / 명소 */
    activities: {
      ko: [
        '유카타 대여 후 마을 산책',
        '하코네 로프웨이 & 해적선 투어',
        '온천 테마파크 유넷상',
        '다마다레 신사·하코네 마치 상점가',
        '센고쿠하라 억새 초원',
      ],
      ja: [
        '浴衣レンタル後のまち歩き',
        '箱根ロープウェイ&海賊船ツアー',
        '温泉テーマパークユネット賞',
        '玉垂神社·箱根町商店街',
        '仙石原ススキ草原',
      ],
      en: [
        'Taking a walk in the village after renting a yukata',
        'Hakone Ropeway & Pirate Ship Tour',
        'The Hot Spring Theme Park U-net Award',
        'Tamadare Shrine, Hakone-like shopping district',
        'Sengokuhara silver grass',
      ],
    },

    /** 계절별 매력 (간단 문구) */
    seasonHighlights: {
      ko: {
        spring: '만개한 벚꽃과 함께 노천탕',
        summer: '녹음이 우거진 숲·계곡 트레킹',
        autumn: '10-11월 붉은 단풍 절경',
        winter: '눈 덮인 후지산·설경 노천욕',
      },
      ja: {
        spring: '満開の桜と共に露天風呂',
        summer: '緑豊かな森·渓谷トレッキング',
        autumn: '10-11月赤い紅葉絶景',
        winter: '雪に覆われた富士山·雪景色の露天風呂',
      },
      en: {
        spring: 'Open-air bath with full cherry blossoms',
        summer: 'Recorded forest/valley trekking',
        autumn: 'A magnificent view of red autumn leaves in October-November',
        Winter: 'Snowy Mount Fuji and Snowy Open-air Baths',
      },
    },

    /** 포토스팟 */
    photoSpots: {
      ko: [
        '하코네 로프웨이 & 오와쿠다니 계곡 - 후지산 절경',
        '아시노 호수 - 해적선 + 호수 배경',
        '요시이케 료칸 일본식 정원',
      ],
      ja: [
        '箱根ロープウェイ＆大涌谷 - 富士山ビュー',
        '芦ノ湖 - 海賊船と湖の絶景',
        '吉池旅館の日本庭園',
      ],
      en: [
        'Hakone Ropeway & Owakudani - Mt. Fuji view',
        'Lake Ashi - pirate ship + lake backdrop',
        'Yoshiike Ryokan’s Japanese garden',
      ],
    },
  },

  {
    id: 'kusatsu',
    name: { ko: '쿠사츠', ja: '草津', en: 'Kusatsu' },
    prefecture: { ko: '군마', ja: '群馬', en: 'Gunma' },
    coords: [36.6223, 138.5962],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/kusatsu01.jpg',
    images: [
      '/img/kusatsu01.jpg',
      '/img/kusatsu02.jpg',
      '/img/kusatsu03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '일본 3대 명천, 분당 32,000ℓ 용출되는 치유의 산성천',
      ja: '日本三名泉、毎分32,000ℓ湧き出る癒しの酸性泉',
      en: 'One of Japan’s “Three Great Springs” - a healing acid spring gushing 32,000ℓ a minute',
    },
    description: {
      ko: '강산성·유황泉 특유의 살균력 덕분에 “어떤 병도 고친다”는 전설이 전해집니다. 유모미·지칸유 전통 목욕법과 시원한 숲 공기로 진정한 힐링을 선사합니다.',
      ja: '強い殺菌力を持つ酸性硫黄泉で「万病に効く」と言われます。湯もみ・時間湯などの伝統入浴法と爽やかな高原の空気で心身を癒やします。',
      en: 'Its strongly acidic sulphur water is said to cure every ailment. Traditional “yumomi” rituals and crisp mountain air offer deep relaxation.',
    },
    waterType: {
      ko: '산성천, 유황천, 염화물천',
      ja: '酸性泉、硫黄泉、塩化物泉',
      en: 'Acidic spring, sulphur spring, chloride spring',
    },
    effects: {
      ko: ['신경통', '관절통', '소화기 질환', '피부병', '부인병', '냉증', '피로회복'],
      ja: ['神経痛', '関節痛', '消化器疾患', '皮膚病', '婦人病', '冷え性', '疲労回復'],
      en: ['Neuralgia', 'Joint pain', 'Digestive issues', 'Skin disease', 'Gynecological issues', 'Chilliness', 'Fatigue'],
    },
    /** 찾아가는 길 */
    access: {
      ko: [
        '버스: 신주쿠·도쿄 → 쿠사츠 (3시간~, 약 ¥3,000)',
        '신칸센: 도쿄 → 가루이자와 (70분) → 버스 80분',
        '특급 쿠사츠: 우에노 → 장정 2시간 30분 → 버스 30분',
      ],
      ja: [
        'バス: 新宿・東京 → 草津 (3時間〜、約¥3,000)',
        '新幹線: 東京 → 軽井沢 (70分) → バス 80分',
        '特急 草津: 上野 → 長野原草津口 (2時間30分) → バス 30分',
      ],
      en: [
        'Bus: Shinjuku/Tokyo → Kusatsu (~3h, ¥3,000)',
        'Shinkansen: Tokyo → Karuizawa (70m) → bus 80m',
        'Ltd-exp Kusatsu: Ueno → Naganohara-Kusatsuguchi (2h30m) → bus 30m',
      ],
    },

    /** 프리패스 / 이용권 */
    passes: {
      ko: ['쿠사츠 공공탕 프리패스', '공식 교통 안내'],
      ja: ['草津公共浴場フリーパス', '公式アクセスガイド'],
      en: ['Kusatsu public-bath free pass', 'Official access guide'],
      links: ['https://www.kusatsu-onsen.ne.jp/access/car.php'],
    },

    /** 추천 숙소 */
    stays: {
      ko: [
        '호텔 이치이 - 유바타케 앞 합리적 시티형 호텔',
        '호텔 분 - 정원·노천탕이 매력적인 중형 료칸',
        '호텔 사쿠라이 - 대노천탕 + 유모미 쇼',
      ],
      ja: [
        'ホテルイチイ - 湯畑前のお手頃ホテル',
        'ホテル分 - 庭園と露天風呂の中型旅館',
        'ホテル櫻井 - 大露天風呂と湯もみショー',
      ],
      en: [
        'Hotel Ichii - budget city hotel by Yubatake',
        'Hotel Boun - mid-size ryokan with garden & baths',
        'Hotel Sakurai - large rotenburo & yumomi show',
      ],
      images: [
        '/img/Hotel Ichii1.jpg',
        '/img/Hotel Ichii2.jpg',
        '/img/hotel boun1.webp',
        '/img/hotel boun2.jpg',
        '/img/hotel sakurai1.webp',
        '/img/hotel sakurai2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_gunma_prefecture/hsp_kusatsu_hot_spring/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '유바타케 광장 바로 앞에 위치한 합리적 시티형 호텔로, 100% 원천수를 부담 없이 즐길 수 있습니다.',
          '역에서 3분 거리의 중형 료칸으로, 정원과 노천탕이 어우러진 공간과 전세탕·다실풍 로비가 강점입니다.',
          '길이 30m의 대노천탕과 매일 밤 열리는 유모미＋다이코 쇼로 유명한 대형 리조트입니다.'
        ],
        ja: [
          '湯畑広場の目の前にある手頃なシティホテルで、100%源泉を気軽に楽しめます。',
          '駅から徒歩3分の中型旅館で、庭園と露天風呂が調和した空間と貸切風呂・茶室風ロビーが魅力です。',
          '長さ30mの大露天風呂と毎晩行われる湯もみ＋太鼓ショーで有名な大型リゾートです。',
        ],
        en: [
          'A budget city hotel right by Yubatake, offering 100% natural spring water.',
          'A mid-size ryokan 3 min from the station, featuring a garden and open-air baths, plus a private bath and tea-room-style lobby.',
          'A large resort famous for its 30 m open-air bath and nightly yumomi & taiko drum show.',
        ],
      },
    },

    /** 추천 방문 일정 */
    itinerary: {
      ko: {
        dayTrip: ['유바타케 광장·유모미 쇼', '노천탕 입욕', '도쿄 귀환'],
        twoNights: ['1일차: 유모미·료칸', '2일차: 공공탕 순례', '3일차: 숲 트레킹'],
      },
      ja: {
        dayTrip: ['湯畑広場・湯もみショー', '露天風呂入浴', '東京帰還'],
        twoNights: ['1日目: 湯もみと旅館', '2日目: 公共浴場めぐり', '3日目: 森林散策'],
      },
      en: {
        dayTrip: ['Yubatake plaza & yumomi show', 'Outdoor bath entry', 'Return to Tokyo'],
        twoNights: ['Day1: Yumomi & ryokan stay', 'Day2: Public-bath hopping', 'Day3: Forest trek'],
      },
    },

    /** 즐길거리 / 명소 */
    activities: {
      ko: ['유모미 체험', '지고쿠다니 원천 투어', '유바타케 야경'],
      ja: ['湯もみ体験', '地獄谷源泉ツアー', '湯畑夜景'],
      en: ['Yumomi ritual', 'Jigokudani source tour', 'Yubatake night view'],
    },

    /** 계절별 매력 */
    seasonHighlights: {
      ko: {
        spring: '신록과 봄꽃·노천탕',
        summer: '고원 피서·축제',
        autumn: '단풍과 황금 억새',
        winter: '눈 덮인 온천街',
      },
      ja: {
        spring: '新緑と春花・露天風呂',
        summer: '高原避暑・祭り',
        autumn: '紅葉とすすき',
        winter: '雪の温泉街',
      },
      en: {
        spring: 'Fresh greens & blossoms in open baths',
        summer: 'Mountain cool & festivals',
        autumn: 'Autumn leaves & silver grass',
        winter: 'Snowy onsen town',
      },
    },

    /** 포토스팟 */
    photoSpots: {
      ko: [
        '유바타케 광장·분수',
        '사이노카와라 공원',
        '숲속 유모미무대',
      ],
      ja: [
        '湯畑広場と噴水',
        '西の河原公園',
        '森の湯もみステージ',
      ],
      en: [
        'Yubatake plaza & fountain',
        'Sainokawara Park',
        'Forest yumomi stage',
      ],
    },
  },
  {
    id: 'kurokawa',
    name: { ko: '구로카와', ja: '黒川', en: 'Kurokawa' },
    prefecture: { ko: '구마모토', ja: '熊本', en: 'Kumamoto' },
    coords: [33.0626, 131.1090],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/kurokawa01.jpg',
    images: ['/img/kurokawa01.jpg', '/img/kurokawa02.jpg', '/img/kurokawa03.jpg'],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '계곡 속 비밀 정원, 노천탕 순례의 성지',
      ja: '渓谷の秘密の庭園、露天風呂巡りの聖地',
      en: 'Hidden garden in the valley, mecca of outdoor baths'
    },
    description: {
      ko: '20여 곳 노천탕을 자유롭게 순례할 수 있는 곳으로, 다양한 수질이 피부미용과 피로회복에 좋습니다.',
      ja: '20以上の露天風呂を自由に巡れる場所で、多様な泉質が美肌や疲労回復に効果的です。',
      en: 'A place where you can freely tour over 20 outdoor baths. Diverse spring types are great for skin care and fatigue recovery.'
    },
    waterType: {
      ko: '단순천, 유황천, 산성천, 염화물천, 황산염천',
      ja: '単純泉、硫黄泉、酸性泉、塩化物泉、硫酸塩泉',
      en: 'Simple, sulphur, acidic, chloride, sulphate springs'
    },
    effects: {
      ko: ['신경통', '관절통', '피로회복', '피부미용', '냉증', '상처 치유', '만성 피부병'],
      ja: ['神経痛', '関節痛', '疲労回復', '美肌', '冷え性', '傷の治癒', '慢性皮膚病'],
      en: ['Neuralgia', 'Joint pain', 'Fatigue recovery', 'Skin care', 'Chilliness', 'Wound healing', 'Chronic skin disease']
    },
    access: {
      ko: [
        '버스: 후쿠오카 하카타 → 구로카와 온천 직행 (2시간 30분)',
      ],
      ja: [
        'バス: 福岡博多 → 黒川温泉直行 (2時間30分)',
      ],
      en: [
        'Bus: Fukuoka Hakata → Kurokawa Onsen direct (2h30m)',
      ]
    },
    passes: {
      ko: ['구로카와 온천 프리패스 (3곳 입욕 가능)'],
      ja: ['黒川温泉フリーパス (3カ所入浴可)'],
      en: ['Kurokawa Onsen Free Pass (3 baths selectable)'],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_kumamoto_prefecture/hsp_kurokawa_hot_spring_kumamoto/?numberOfAdults_1=2&numberOfUnits=1']
    },
    stays: {
      ko: [
        '오쿠노유 - 동굴탕, 흙벽탕이 인기',
        '호잔테이 - 전 객실 노천탕',
        '야마미즈키 - 강변 삼나무림 대노천',
      ],
      ja: [
        '奥の湯 - 洞窟風呂、土壁風呂が人気',
        '帆山亭 - 全客室露天風呂付き',
        '山みず木 - 川沿いの大露天風呂',
      ],
      en: [
        'Okunoyu - popular cave and mud-wall bath',
        'Hozantei - all rooms with outdoor baths',
        'Yamamizuki - riverside large outdoor bath',
      ],
      images: [
        '/img/okunoyu1.jpg',
        '/img/okunoyu2hoz.jpg',
        '/img/Hozantei1.webp',
        '/img/Hozantei2.jpg',
        '/img/yamamizuki1.jpg',
        '/img/yamamizuki2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_kumamoto_prefecture/hsp_kurokawa_hot_spring_kumamoto/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '계곡을 내려다보는 동굴탕과 흙벽 노천탕이 독특한 매력을 더해주는 중형 료칸입니다.',
          '마을 상류 숲 속 비밀스러운 별채 료칸으로, 전 객실에 노천탕이 딸려 있어 프라이빗한 휴식을 제공합니다.',
          '강변 삼나무 숲 속에 위치한 대형 노천탕이 ‘구로카와 대표 풍경’으로 손꼽히며, 사계절 내내 아름다운 경관을 자랑합니다.'
        ],
        ja: [
          '渓谷を見下ろす洞窟風呂と土壁の露天風呂が独特の魅力を加える中型旅館です。',
          '村の上流の森にある秘密の別荘旅館で、全客室に露天風呂が付いており、プライベートな休息を提供します。',
          '川沿いの杉林に位置する大型露天風呂が「黒川代表風景」として知られ、四季折々の美しい景観を誇ります。',
        ],
        en: [
          'A mid-size ryokan with unique cave and mud-wall outdoor baths overlooking the valley.',
          'A secret villa ryokan in the upstream forest, with all rooms featuring outdoor baths for private relaxation.',
          'A large outdoor bath in a riverside cedar forest, known as the “Kurokawa representative view,” boasting beautiful scenery year-round.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['계곡 산책', '노천탕 입욕', '기념품 쇼핑'],
        twoNights: ['1일차: 온천 순례', '2일차: 계곡 산책', '3일차: 숲속 트레킹']
      },
      ja: {
        dayTrip: ['渓谷散策', '露天風呂入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 温泉巡り', '2日目: 渓谷散策', '3日目: 森のトレッキング']
      },
      en: {
        dayTrip: ['Valley walk', 'Outdoor bath', 'Souvenir shopping'],
        twoNights: ['Day 1: Onsen tour', 'Day 2: Valley walk', 'Day 3: Forest trekking']
      }
    },
    activities: {
      ko: ['노천탕 순례', '계곡 산책', '족욕 체험'],
      ja: ['露天風呂巡り', '渓谷散策', '足湯体験'],
      en: ['Outdoor bath tour', 'Valley walk', 'Foot bath experience']
    },
    seasonHighlights: {
      ko: {
        spring: '신록과 벚꽃 산책',
        summer: '계곡 바람과 반딧불',
        autumn: '단풍 절경과 온천',
        winter: '눈 덮인 계곡과 온천'
      },
      ja: {
        spring: '新緑と桜の散策',
        summer: '渓谷の風と蛍',
        autumn: '紅葉絶景と温泉',
        winter: '雪に覆われた渓谷と温泉'
      },
      en: {
        spring: 'Fresh green and cherry blossom walk',
        summer: 'Valley breeze and fireflies',
        autumn: 'Autumn leaves and onsen',
        winter: 'Snow-covered valley and onsen'
      }
    },
    photoSpots: {
      ko: [
        '계곡과 노천탕 아침 풍경',
        '초저녁 초롱불 거리',
        '단풍과 온천 김 어우러진 계곡',
      ],
      ja: [
        '渓谷と露天風呂の朝の風景',
        '夕方の提灯街',
        '紅葉と温泉の湯気が調和する渓谷',
      ],
      en: [
        'Morning view of valley and outdoor bath',
        'Lantern-lit streets at dusk',
        'Valley with autumn leaves and onsen steam',
      ]
    },
  },
  {
    id: 'ginzan',
    name: { ko: '긴잔', ja: '銀山', en: 'Ginzan' },
    prefecture: { ko: '야마가타', ja: '山形', en: 'Yamagata' },
    coords: [38.5449, 140.4404],
    tags: ['family', 'couple', 'solo', 'friend'],
    thumb: '/hero/ginzan01.jpg',
    images: [
      '/img/ginzan01.jpg',
      '/img/ginzan02.jpg',
      '/img/ginzan03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '램프 불 밝히는 타이쇼 낭만의 목조 온천 거리',
      ja: 'ランプ灯る大正ロマンの木造温泉街',
      en: 'Taisho romance wooden onsen town lit by lanterns'
    },
    description: {
      ko: '100여 년 전 목조 료칸이 강을 따라 늘어서 초롱불이 켜지면 시간이 멈춘 듯한 풍경을 연출합니다. 탄산나트륨과 황산염을 머금은 온천수는 관절통을 부드럽게 달래 줍니다.',
      ja: '100年以上前の木造旅館が川沿いに並び、提灯が灯ると時間が止まったような風景になります。炭酸ナトリウムと硫酸塩を含む温泉水は関節痛を和らげます。',
      en: 'Wooden inns line the river, creating a timeless scene when lanterns are lit. The sodium carbonate and sulphate-rich spring soothes joint pain.'
    },
    waterType: {
      ko: '나트륨-염화물천, 황산염천',
      ja: 'ナトリウム-塩化物泉、硫酸塩泉',
      en: 'Sodium-chloride spring, sulphate spring'
    },
    effects: {
      ko: ['신경통', '관절통', '상처 치유', '피부미용', '피로회복'],
      ja: ['神経痛', '関節痛', '傷の治癒', '美肌', '疲労回復'],
      en: ['Neuralgia', 'Joint pain', 'Wound healing', 'Skin care', 'Fatigue recovery']
    },
    access: {
      ko: [
        '신칸센: 도쿄 → 오이시다 (2시간) → 긴잔 온천행 버스 (40분)'
      ],
      ja: [
        '新幹線: 東京 → 大石田 (2時間) → 銀山温泉行バス (40分)'
      ],
      en: [
        'Shinkansen: Tokyo → Oishida (2h) → bus to Ginzan Onsen (40m)'
      ]
    },
    passes: {
      ko: ['공공탕 개별 입욕권', '숙박자 무료 입욕'],
      ja: ['公共湯個別入浴券', '宿泊者無料入浴'],
      en: ['Public bath individual ticket', 'Free for hotel guests'],
      links: ['https://www.jreast.co.jp/multi/pass/index.html']
    },
    stays: {
      ko: [
        '후지야 - 구마 켄고 디자인, 프라이빗탕',
        '노토야 - 문화재급 목조 료칸, 개인 노천탕'
      ],
      ja: [
        '藤屋 - 隈研吾デザイン、プライベート風呂',
        '能登屋 - 文化財級木造旅館、個人露天風呂'
      ],
      en: [
        'Fujiya - Kuma Kengo design, private baths',
        'Notoya - cultural property wooden inn, private open-air baths'
      ],
      images: [
        '/img/fujiya1.jpg',
        '/img/fujiya2.jpg',
        '/img/notoya1.jpg',
        '/img/notoya2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_yamagata_prefecture/hsp_ginzan_hot_spring/?searchText=link'],
      hiddenDescriptions: {
        ko: [
          '건축가 구마 켄고가 디자인한 8실 한정의 모던 료칸으로, 5종의 프라이빗 노천탕이 각기 다른 테마를 지니고 있어 조용하고 고급스러운 온천 체험을 제공합니다.',
          '다이쇼 로망을 느낄 수 있는 문화재급 목조건물 료칸으로, 객실마다 딸린 개인 노천탕에서 강변 풍광을 즐기며 온천욕을 만끽할 수 있습니다.'
        ],
        ja: [
          '建築家隈研吾がデザインした8室限定のモダン旅館で、5種類のプライベート露天風呂がそれぞれ異なるテーマを持ち、静かで上質な温泉体験を提供します。',
          '大正ロマンを感じる文化財級の木造旅館で、客室ごとに付いた個人露天風呂から川の景色を楽しみながら温泉浴を満喫できます。',
        ],
        en: [
          'A modern ryokan designed by architect Kuma Kengo, limited to 8 rooms, featuring 5 private open-air baths, each with a unique theme for a quiet and luxurious onsen experience.',
          'A cultural property wooden inn that evokes Taisho romance, with private open-air baths in each room to enjoy riverside views while soaking.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['초롱불 거리 산책', '공공탕 입욕', '강변 산책'],
        twoNights: ['1일차: 료칸 체크인·온천', '2일차: 공공탕 순례·마을 산책', '3일차: 기념품 쇼핑 후 귀가']
      },
      ja: {
        dayTrip: ['提灯街散策', '公共湯入浴', '川沿い散策'],
        twoNights: ['1日目: 旅館チェックイン·温泉', '2日目: 公共湯巡り·町歩き', '3日目: お土産ショッピング後帰宅']
      },
      en: {
        dayTrip: ['Lantern-lit street walk', 'Public bath entry', 'Riverside walk'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Public bath tour, village stroll', 'Day 3: Souvenir shopping, return']
      }
    },
    activities: {
      ko: ['공공탕 순례', '초롱불 거리 산책', '강변 산책'],
      ja: ['公共湯巡り', '提灯街散策', '川沿い散策'],
      en: ['Public bath tour', 'Lantern-lit street walk', 'Riverside walk']
    },
    seasonHighlights: {
      ko: {
        spring: '강변 벚꽃과 연초록',
        summer: '초저녁 반딧불이와 초롱불',
        autumn: '단풍과 초롱불 야경',
        winter: '설경 속 초롱불 거리'
      },
      ja: {
        spring: '川沿いの桜と新緑',
        summer: '夕方の蛍と提灯',
        autumn: '紅葉と提灯夜景',
        winter: '雪景色の提灯街'
      },
      en: {
        spring: 'Riverside cherry blossoms and fresh green',
        summer: 'Fireflies and lanterns at dusk',
        autumn: 'Autumn leaves and lantern night view',
        winter: 'Snowy lantern-lit streets'
      }
    },
    photoSpots: {
      ko: [
        '초롱불 거리 야경',
        '눈 덮인 료칸과 강변',
        '강변 단풍과 온천 김'
      ],
      ja: [
        '提灯街の夜景',
        '雪に覆われた旅館と川沿い',
        '川沿いの紅葉と温泉の湯気'
      ],
      en: [
        'Lantern-lit streets at night',
        'Snow-covered inns and riverside',
        'Riverside autumn leaves and onsen steam'
      ]
    }
  },
  {
    id: 'gero',
    name: { ko: '게로', ja: '下呂', en: 'Gero' },
    prefecture: { ko: '기후', ja: '岐阜', en: 'Gifu' },
    coords: [35.8090, 137.2430],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/gero01.jpg',
    images: [
      '/img/gero01.jpg',
      '/img/gero02.jpg',
      '/img/gero03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '일본 3대 명천, 강과 하나된 노천탕 마을',
      ja: '日本三名泉、川と一体となった露天風呂の町',
      en: 'One of Japan’s Three Great Springs, a town of riverside outdoor baths'
    },
    description: {
      ko: '히다강을 따라 펼쳐지는 온천 마을로, 공공탕과 족욕탕을 자유롭게 즐길 수 있습니다. 부드러운 알칼리 단순천은 피부미용에 효과적입니다.',
      ja: '飛騨川沿いに広がる温泉街で、公共浴場や足湯を自由に楽しめます。柔らかなアルカリ性単純泉は美肌に効果的です。',
      en: 'An onsen town along the Hida River, where you can enjoy public baths and footbaths freely. The soft alkaline simple spring is great for skin care.'
    },
    waterType: {
      ko: '알칼리성 단순천',
      ja: 'アルカリ性単純泉',
      en: 'Alkaline simple spring'
    },
    effects: {
      ko: ['신경통', '근육통', '관절통', '피부미용', '피로회복'],
      ja: ['神経痛', '筋肉痛', '関節痛', '美肌', '疲労回復'],
      en: ['Neuralgia', 'Muscle pain', 'Joint pain', 'Skin care', 'Fatigue recovery']
    },
    access: {
      ko: [
        '특급: 나고야 → 게로 (1시간 30분)',
        '자동차: 나고야 → 게로 (2시간)'
      ],
      ja: [
        '特急: 名古屋 → 下呂 (1時間30分)',
        '車: 名古屋 → 下呂 (2時間)'
      ],
      en: [
        'Limited express: Nagoya → Gero (1h30m)',
        'Car: Nagoya → Gero (2h)'
      ]
    },
    passes: {
      ko: ['게로 온천 공공탕 패스', '족욕탕 프리패스'],
      ja: ['下呂温泉公共浴場パス', '足湯フリーパス'],
      en: ['Gero Onsen public bath pass', 'Footbath free pass'],
      links: ['https://www.gero-spa.or.jp/']
    },
    stays: {
      ko: [
        '스이메이칸 - 강변 뷰와 대형 노천탕',
        '유노시마칸 - 100년 전통 목조 료칸',
        '무츠미칸 - 전 객실 다다미룸, 일본식 정원과 노천탕'
      ],
      ja: [
        '水明館 - 川沿いの大露天風呂',
        '湯之島館 - 100年の伝統木造旅館',
        '睦館 - 全室畳ルーム、和風庭園と露天風呂'
      ],
      en: [
        'Suimeikan - riverside view with large outdoor bath',
        'Yunoshimakan - 100-year traditional wooden inn',
        'Mutsumikan - All rooms in the tatami room, Japanese-style garden and open-air bath'
      ],
      images: [
        '/img/suimeikan1.jpg',
        '/img/suimeikan2.jpg',
        '/img/yunoshimakan1.jpg',
        '/img/yunoshimakan2.jpg',
        '/img/mutsumikan1.avif',
        '/img/mutsumikan2.webp',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_gifu_prefecture/hsp_gero_hot_spring/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '히다강이 한눈에 내려다보이는 강변 뷰와 실내풀을 갖춘 3개 동의 시설로, 9종의 대욕탕과 노천탕을 자유롭게 순회할 수 있으며 역 앞 셔틀로 접근성도 뛰어납니다.',
          '1931년 목조 본관이 문화재로 지정된 전통 료칸으로, 산중 전망의 노천탕과 각종 다실이 어우러져 클래식한 일본식 온천의 진수를 느끼게 해 줍니다.',
          '전 객실이 다다미 스타일로 꾸며진 중형 료칸으로, 정원 전망의 노천탕과 개별 테라스가 마련되어 있어 한적하고 프라이빗한 분위기에서 온천을 즐길 수 있습니다.'
        ],
        ja: [
          '飛騨川を一望できる川沿いのビューと屋内プールを備えた3棟の施設で、9種類の大浴場と露天風呂を自由に巡ることができ、駅前シャトルバスでアクセスも良好です。',
          '1931年に木造本館が文化財に指定された伝統旅館で、山の景色を望む露天風呂と各種茶室が調和し、クラシックな日本式温泉の真髄を感じさせます。',
          '全客室が畳スタイルで装飾された中型旅館で、庭園の景色を望む露天風呂と個別テラスがあり、静かでプライベートな雰囲気で温泉を楽しめます。',
        ],
        en: [
          'A riverside view with large outdoor baths and indoor pools in three buildings, allowing free access to 9 types of large baths and open-air baths, with excellent accessibility via a shuttle bus from the station.',
          'A traditional ryokan with a wooden main building designated as a cultural property in 1931, featuring an open-air bath with mountain views and various tea rooms, offering the essence of classic Japanese onsen.',
          'A mid-size ryokan with all rooms in tatami style, featuring an open-air bath with garden views and private terraces, providing a quiet and private atmosphere for enjoying the onsen.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['히다강 산책', '공공탕 입욕', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 족욕탕 순례', '3일차: 히다강 트레킹']
      },
      ja: {
        dayTrip: ['飛騨川散策', '公共浴場入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 足湯巡り', '3日目: 飛騨川トレッキング']
      },
      en: {
        dayTrip: ['Hida River walk', 'Public bath entry', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Footbath tour', 'Day 3: Hida River trekking']
      }
    },
    activities: {
      ko: ['공공탕 순례', '족욕 체험', '히다강 강변 산책'],
      ja: ['公共浴場巡り', '足湯体験', '飛騨川沿いの散策'],
      en: ['Public bath tour', 'Foot bath experience', 'Hida River riverside walk']
    },
    seasonHighlights: {
      ko: {
        spring: '강변 벚꽃과 산책',
        summer: '여름 축제와 불꽃놀이',
        autumn: '단풍과 온천 김',
        winter: '설경 속 노천탕'
      },
      ja: {
        spring: '川沿いの桜と散策',
        summer: '夏祭りと花火',
        autumn: '紅葉と温泉の湯気',
        winter: '雪景色の露天風呂'
      },
      en: {
        spring: 'Riverside cherry blossoms and walk',
        summer: 'Summer festival and fireworks',
        autumn: 'Autumn leaves and onsen steam',
        winter: 'Snowy open-air bath'
      }
    },
    photoSpots: {
      ko: [
        '히다강과 온천 거리 야경',
        '공공탕과 단풍 풍경',
        '설경 속 족욕탕'
      ],
      ja: [
        '飛騨川と温泉街の夜景',
        '公共浴場と紅葉の風景',
        '雪景色の足湯'
      ],
      en: [
        'Hida River and onsen town night view',
        'Public bath with autumn leaves',
        'Footbath in snowy scenery'
      ]
    }
  },

  // ── Kyushu & West Japan ────────────────────────────────────────
  {
    id: 'beppu',
    name: { ko: '벳푸', ja: '別府', en: 'Beppu' },
    prefecture: { ko: '오이타', ja: '大分', en: 'Oita' },
    coords: [33.2846, 131.4970],
    tags: ['family', 'couple', 'solo', 'friend'],
    thumb: '/hero/beppu01.jpg',
    images: [
      '/img/beppu01.jpg',
      '/img/beppu02.jpg',
      '/img/beppu03.jpg'
    ],
    environment: 'nature',
    experience: 'activity',
    tagline: {
      ko: '온천 증기와 함께 숨쉬는 온천 도시',
      ja: '温泉の蒸気とともに生きる温泉都市',
      en: 'A hot spring city breathing with onsen steam'
    },
    description: {
      ko: '일본 최대 온천 용출량을 자랑하는 도시로, 증기욕·모래찜질 등 다양한 온천 체험을 즐길 수 있습니다.',
      ja: '日本最大の温泉湧出量を誇る都市で、蒸し風呂・砂湯など多様な温泉体験を楽しめます。',
      en: 'A city with Japan’s largest hot spring output, offering diverse experiences like steam baths and sand baths.'
    },
    waterType: {
      ko: '염화물천, 탄산수소염천, 유황천, 산성천, 단순천',
      ja: '塩化物泉、炭酸水素塩泉、硫黄泉、酸性泉、単純泉',
      en: 'Chloride spring, bicarbonate spring, sulphur spring, acidic spring, simple spring'
    },
    effects: {
      ko: ['신경통', '근육통', '관절통', '피부미용', '피로회복', '냉증'],
      ja: ['神経痛', '筋肉痛', '関節痛', '美肌', '疲労回復', '冷え性'],
      en: ['Neuralgia', 'Muscle pain', 'Joint pain', 'Skin care', 'Fatigue recovery', 'Chilliness']
    },
    access: {
      ko: [
        '비행기: 하네다 → 오이타 (1시간 30분) → 버스 50분',
        '신칸센: 하카타 → 고쿠라 → 벳푸 (2시간 30분)'
      ],
      ja: [
        '飛行機: 羽田 → 大分 (1時間30分) → バス50分',
        '新幹線: 博多 → 小倉 → 別府 (2時間30分)'
      ],
      en: [
        'Flight: Haneda → Oita (1h30m) → bus 50m',
        'Shinkansen: Hakata → Kokura → Beppu (2h30m)'
      ]
    },
    passes: {
      ko: ['벳푸 지옥순례 패스', '온천 테마파크 할인권'],
      ja: ['別府地獄めぐりパス', '温泉テーマパーク割引券'],
      en: ['Beppu Hell Tour Pass', 'Onsen theme park discount ticket'],
      links: ['https://www.beppu-jigoku.com/', 'https://www.city.beppu.oita.jp/']
    },
    stays: {
      ko: [
        '벳푸완 로얄 호텔 - 오션뷰 온천',
        '아마네 리조트 세이카이 - 전 객실 노천탕',
        '스기노이 호텔 - 온천 수영장과 유원지형 시설'
      ],
      ja: [
        '別府湾ロイヤルホテル - オーシャンビュー温泉',
        '湯宿清海 - 全客室露天風呂付き',
        '杉乃井ホテル - 温泉プールと遊園地型施設'
      ],
      en: [
        'Beppuwan Royal Hotel - ocean view onsen',
        'Amane Resort Seikai - all rooms with outdoor bath',
        'Suginoi Hotel - onsen pool and amusement park facilities'
      ],
      images: [
        '/img/Beppuwan1.jpg',
        '/img/Beppuwan2.jpg',
        '/img/amane1.webp',
        '/img/amane2.webp',
        '/img/suginoi1.jpg',
        '/img/suginoi2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_oita_prefecture/hsp_beppu_hot_spring_village/?numberOfUnits=1&numberOfAdults_1=2'],
      hiddenDescriptions: {
        ko: [
          '오이타만을 앞에 둔 오션뷰 온천과 사우나, 실내외 풀을 갖춘 대형 리조트로, 가족 단위 여행객에게 적합한 워터파크형 어트랙션까지 다채로운 시설을 제공합니다.',
          '전 객실이 바다를 바라보는 오션뷰 노천탕을 갖추고 있으며, 최상층의 전망탕에서는 일출과 석양을 동시에 감상할 수 있는 럭셔리 리조트입니다.',
          '파노라마 노천탕 ‘탄유탕’을 비롯해 워터파크형 아쿠아가든, 실내외 스파 시설이 결합된 종합 리조트로, 온천과 레저를 동시에 즐길 수 있는 일본 최대 규모의 온천 테마파크입니다.'
        ],
        ja: [
          '大分湾を望むオーシャンビュー温泉とサウナ、屋内外プールを備えた大型リゾートで、家族連れに適したウォーターパーク型アトラクションも多彩な施設を提供します。',
          '全客室が海を望むオーシャンビュー露天風呂を備え、最上階の展望風呂では日の出と夕日を同時に楽しめるラグジュアリーリゾートです。',
          'パノラマ露天風呂「炭湯」をはじめ、ウォーターパーク型アクアガーデン、屋内外スパ施設が融合した総合リゾートで、温泉とレジャーを同時に楽しめる日本最大規模の温泉テーマパークです。',
        ],
        en: [
          'A large resort with ocean view onsen, sauna, and indoor/outdoor pools overlooking Oita Bay, offering a variety of attractions suitable for family travelers.',
          'A luxury resort with all rooms featuring ocean view open-air baths, and a top-floor observation bath where you can enjoy both sunrise and sunset views.',
          'A comprehensive resort combining the panoramic open-air bath "Tanyu," water park-style aqua garden, and indoor/outdoor spa facilities, making it Japan’s largest onsen theme park where you can enjoy both onsen and leisure activities.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['지옥순례 투어', '모래찜질 체험', '히가시마치 상점가 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 지옥순례·모래찜질', '3일차: 바다 지옥 주변 산책']
      },
      ja: {
        dayTrip: ['地獄めぐりツアー', '砂湯体験', '東町商店街ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 地獄めぐり・砂湯体験', '3日目: 海地獄周辺散策']
      },
      en: {
        dayTrip: ['Hell tour', 'Sand bath experience', 'Higashimachi shopping street shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Hell tour and sand bath', 'Day 3: Walk around Sea Hell']
      }
    },
    activities: {
      ko: ['지옥순례', '모래찜질', '증기욕 체험', '족욕 체험'],
      ja: ['地獄めぐり', '砂湯', '蒸し風呂体験', '足湯体験'],
      en: ['Hell tour', 'Sand bath', 'Steam bath experience', 'Foot bath experience']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 온천 증기 어우러진 풍경',
        summer: '지옥 증기와 불꽃놀이',
        autumn: '단풍과 증기욕 체험',
        winter: '증기 속 설경'
      },
      ja: {
        spring: '桜と温泉の蒸気が織りなす風景',
        summer: '地獄の蒸気と花火',
        autumn: '紅葉と蒸し風呂体験',
        winter: '蒸気に包まれた雪景色'
      },
      en: {
        spring: 'Scenery of cherry blossoms with onsen steam',
        summer: 'Hell steam and fireworks',
        autumn: 'Autumn leaves and steam bath',
        winter: 'Snowy scenery with steam'
      }
    },
    photoSpots: {
      ko: [
        '지옥순례 바다 지옥',
        '증기 솟는 온천 거리',
        '벳푸만 전망대'
      ],
      ja: [
        '地獄めぐりの海地獄',
        '蒸気が立ち上る温泉街',
        '別府湾展望台'
      ],
      en: [
        'Sea Hell on the Hell Tour',
        'Onsen town with rising steam',
        'Beppu Bay observation deck'
      ]
    }
  },
  {
    id: 'yufuin',
    name: { ko: '유후인', ja: '由布院', en: 'Yufuin' },
    prefecture: { ko: '오이타', ja: '大分', en: 'Oita' },
    coords: [33.2577, 131.3120],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/yufuin01.jpg',
    images: [
      '/img/yufuin01.jpg',
      '/img/yufuin02.jpg',
      '/img/yufuin03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '자연과 예술이 어우러진 고원 리조트',
      ja: '自然と芸術が融合する高原リゾート',
      en: 'A highland resort blending nature and art'
    },
    description: {
      ko: '유후다케 산을 배경으로 예술관, 카페, 갤러리가 늘어선 온천 마을입니다. 유황 냄새 은은한 단순천이 피로회복과 피부미용에 효과적입니다.',
      ja: '由布岳を背景に美術館やカフェ、ギャラリーが並ぶ温泉街です。硫黄の香りがほのかに漂う単純泉は疲労回復と美肌に効果的です。',
      en: 'An onsen town with art museums, cafés, and galleries against Mt. Yufu. The mildly sulphurous simple spring aids fatigue recovery and skin care.'
    },
    waterType: {
      ko: '단순천, 유황천',
      ja: '単純泉、硫黄泉',
      en: 'Simple spring, sulphur spring'
    },
    effects: {
      ko: ['신경통', '관절통', '피로회복', '피부미용', '냉증'],
      ja: ['神経痛', '関節痛', '疲労回復', '美肌', '冷え性'],
      en: ['Neuralgia', 'Joint pain', 'Fatigue recovery', 'Skin care', 'Chilliness']
    },
    access: {
      ko: [
        '비행기: 하네다 → 오이타 (1시간 30분) → 버스 1시간',
        '열차: 하카타 → 유후인노모리 (2시간 10분)'
      ],
      ja: [
        '飛行機: 羽田 → 大分 (1時間30分) → バス1時間',
        '列車: 博多 → ゆふいんの森 (2時間10分)'
      ],
      en: [
        'Flight: Haneda → Oita (1h30m) → bus 1h',
        'Train: Hakata → Yufuin no Mori (2h10m)'
      ]
    },
    passes: {
      ko: ['유후인노모리 패스', '유후인 공공탕 입욕권'],
      ja: ['ゆふいんの森パス', '由布院公共浴場入浴券'],
      en: ['Yufuin no Mori pass', 'Yufuin public bath ticket'],
      links: ['https://www.yufuin.gr.jp/', 'https://www.jrkyushu.co.jp/']
    },
    stays: {
      ko: [
        '유후인 산소 무라타 - 전 객실 전용 노천탕',
        '타마노유 - 전통과 현대가 어우러진 료칸',
        '유후테라스 - 합리적 가격의 모던 료칸'
      ],
      ja: [
        '由布院山荘無量塔 - 全客室専用露天風呂付き',
        '玉の湯 - 伝統と現代の調和旅館',
        '由布テラス - 手頃価格のモダン旅館'
      ],
      en: [
        'Yufuin Sanso Murata - all rooms with private outdoor bath',
        'Tamanoyu - ryokan blending tradition and modernity',
        'Yufu Terrace - budget-friendly modern ryokan'
      ],
      images: [
        '/img/sanso1.jpg',
        '/img/sanso2.jpg',
        '/img/tamanoyu1.jpg',
        '/img/tamanoyu2.jpg',
        '/img/yufuteras1.webp',
        '/img/yufuteras2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_oita_prefecture/hsp_yufuin_hot_spring/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '숲속 코티지에 위치한 부티크 리조트로, 각 객실에 반노천탕이 딸려 있으며 미술관과 카페가 어우러진 고급스러운 휴식 공간을 제공합니다.',
          '전통 일본식 목조건물에 자리한 료칸으로, 대형 노천탕과 다실풍 로비에서 느긋하게 다도를 즐길 수 있으며 계절마다 변하는 정원 풍경이 일품입니다.',
          '모던 디자인의 가성비 료칸으로, 공용 노천탕과 실내탕이 깔끔하게 배치되어 있으며 주변 논 풍경을 조망하며 편안한 스테이를 제공합니다.'
        ],
        ja: [
          '森のコテージに位置するブティックリゾートで、各客室に半露天風呂が付いており、美術館とカフェが融合した上質な休息空間を提供します。',
          '伝統的な日本式木造建築に位置する旅館で、大型露天風呂と茶室風のロビーでゆったりと茶道を楽しめ、季節ごとに変わる庭園の景色が魅力です。',
          'モダンデザインのコストパフォーマンスの良い旅館で、共用露天風呂と室内風呂が清潔に配置され、周囲の田園風景を眺めながら快適なステイを提供します。',
        ],
        en: [
          'A boutique resort located in a forest cottage, with each room featuring a semi-open-air bath, offering a luxurious relaxation space combined with an art museum and café.',
          'A ryokan situated in a traditional Japanese wooden building, featuring a large open-air bath and a tea room-style lobby where you can leisurely enjoy tea ceremonies, with seasonal garden views that are exquisite.',
          'A budget-friendly modern ryokan with a clean layout of shared open-air and indoor baths, providing a comfortable stay while overlooking the surrounding rice field scenery.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['유후다케 산 산책', '공공탕 입욕', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·노천탕', '2일차: 미술관·카페 투어', '3일차: 산책 후 귀가']
      },
      ja: {
        dayTrip: ['由布岳散策', '公共浴場入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・露天風呂', '2日目: 美術館・カフェ巡り', '3日目: 散策後帰宅']
      },
      en: {
        dayTrip: ['Mt. Yufu walk', 'Public bath', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and outdoor bath', 'Day 2: Museum and café tour', 'Day 3: Walk and return']
      }
    },
    activities: {
      ko: ['노천탕 순례', '미술관 투어', '유후다케 산책'],
      ja: ['露天風呂巡り', '美術館巡り', '由布岳散策'],
      en: ['Outdoor bath tour', 'Art museum tour', 'Mt. Yufu walk']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 산기슭 트레킹',
        summer: '산림욕과 반딧불',
        autumn: '단풍과 온천',
        winter: '온천 김과 설경'
      },
      ja: {
        spring: '桜と山裾トレッキング',
        summer: '森林浴と蛍',
        autumn: '紅葉と温泉',
        winter: '温泉の湯気と雪景色'
      },
      en: {
        spring: 'Cherry blossoms and mountain trekking',
        summer: 'Forest bathing and fireflies',
        autumn: 'Autumn leaves and onsen',
        winter: 'Onsen steam and snowy scenery'
      }
    },
    photoSpots: {
      ko: [
        '유후다케와 온천 거리',
        '온천 김 피어오르는 새벽 풍경',
        '단풍철의 산과 거리'
      ],
      ja: [
        '由布岳と温泉街',
        '温泉の湯気が立ち上る朝の風景',
        '紅葉の山と街並み'
      ],
      en: [
        'Mt. Yufu and onsen town',
        'Morning scene with rising onsen steam',
        'Autumn mountain and town view'
      ]
    }
  },
  {
    id: 'arima',
    name: { ko: '아리마', ja: '有馬', en: 'Arima' },
    prefecture: { ko: '효고', ja: '兵庫', en: 'Hyogo' },
    coords: [34.7961, 135.2588],
    tags: ['family', 'couple', 'solo', 'friend'],
    thumb: '/hero/arima01.jpg',
    images: [
      '/img/arima01.jpg',
      '/img/arima02.jpg',
      '/img/arima03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '천년 역사의 일본 최고(最古) 온천',
      ja: '千年の歴史を誇る日本最古の温泉',
      en: 'Japan’s oldest hot spring with a thousand years of history'
    },
    description: {
      ko: '고베 인근 산 속에 자리 잡은 아리마 온천은 금천과 은천 두 가지 온천수가 유명하며, 피부미용과 피로회복에 좋습니다.',
      ja: '神戸近くの山中に位置する有馬温泉は、金泉と銀泉の二種類の湯で美肌や疲労回復に効果があります。',
      en: 'Located in the mountains near Kobe, Arima Onsen is famous for its Kinsen (gold spring) and Ginsen (silver spring), effective for skin care and fatigue recovery.'
    },
    waterType: {
      ko: '염화물강염천 (금천), 탄산수소염천·라듐천 (은천)',
      ja: '塩化物強塩泉（金泉）、炭酸水素塩泉・ラジウム泉（銀泉）',
      en: 'Strong chloride (Kinsen), bicarbonate & radium (Ginsen)'
    },
    effects: {
      ko: ['신경통', '관절통', '피로회복', '피부미용', '냉증'],
      ja: ['神経痛', '関節痛', '疲労回復', '美肌', '冷え性'],
      en: ['Neuralgia', 'Joint pain', 'Fatigue recovery', 'Skin care', 'Chilliness']
    },
    access: {
      ko: [
        '전철: 오사카 → 고베 → 아리마 (1시간)',
        '버스: 오사카/신오사카 → 아리마 (1시간)'
      ],
      ja: [
        '電車: 大阪 → 神戸 → 有馬 (1時間)',
        'バス: 大阪・新大阪 → 有馬 (1時間)'
      ],
      en: [
        'Train: Osaka → Kobe → Arima (1h)',
        'Bus: Osaka/Shin-Osaka → Arima (1h)'
      ]
    },
    passes: {
      ko: ['아리마 온천 1일 패스', '로프웨이 연계 패스'],
      ja: ['有馬温泉1日パス', 'ロープウェイ連携パス'],
      en: ['Arima Onsen 1-day pass', 'Ropeway combo pass'],
      links: ['https://visit.arima-onsen.com/']
    },
    stays: {
      ko: [
        '아리마 그랜드 호텔 - 대형 노천탕과 전망탕',
        '타케토리테이 마루야마 - 프라이빗 온천 인기'
      ],
      ja: [
        '有馬グランドホテル - 大露天風呂と展望風呂',
        '竹取亭丸山 - プライベート温泉が人気'
      ],
      en: [
        'Arima Grand Hotel - large outdoor and view baths',
        'Taketoritei Maruyama - popular private onsen'
      ],
      images: [
        '/img/Arima1.jpg',
        '/img/Arima2.webp',
        '/img/Taketoritei1.webp',
        '/img/Taketoritei2.webp',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_hyogo_prefecture/hsp_arima_hot_spring/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '대형 노천탕과 전망탕을 갖춘 대규모 리조트로, 금천·은천 테마 욕탕 외에도 다양한 사우나 시설을 구비해 모든 연령층이 즐길 수 있습니다.',
          '프라이빗 노천탕을 갖춘 객실이 인기인 고급 료칸으로, 전통과 현대가 조화된 인테리어와 최고급 가이세키 요리로 호평받습니다.',
        ],
        ja: [
          '大露天風呂と展望風呂を備えた大型リゾートで、金泉・銀泉テーマの浴槽の他、様々なサウナ施設を完備し、全世代が楽しめます。',
          'プライベート露天風呂付きの客室が人気の高級旅館で、伝統と現代が調和したインテリアと最高級の懐石料理で高評価を得ています。',
        ],
        en: [
          'A large resort with a large outdoor bath and observation bath, featuring Kinsen and Ginsen themed baths, as well as various sauna facilities suitable for all ages.',
          'A luxury ryokan popular for its private open-air bath rooms, praised for its interior blending tradition and modernity, and top-notch kaiseki cuisine.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['금천·은천 입욕', '온천 거리 산책', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·노천탕', '2일차: 로프웨이·사찰 방문', '3일차: 산책 후 귀가']
      },
      ja: {
        dayTrip: ['金泉・銀泉入浴', '温泉街散策', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・露天風呂', '2日目: ロープウェイ・寺院訪問', '3日目: 散策後帰宅']
      },
      en: {
        dayTrip: ['Kinsen/Ginsen bath', 'Onsen town walk', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and outdoor bath', 'Day 2: Ropeway and temple visit', 'Day 3: Walk and return']
      }
    },
    activities: {
      ko: ['금천·은천 입욕', '온천 거리 산책', '로프웨이 탑승'],
      ja: ['金泉・銀泉入浴', '温泉街散策', 'ロープウェイ乗車'],
      en: ['Kinsen/Ginsen bath', 'Onsen town walk', 'Ropeway ride']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 로프웨이 경치',
        summer: '온천 거리 여름 축제',
        autumn: '단풍과 온천',
        winter: '온천 김과 설경'
      },
      ja: {
        spring: '桜とロープウェイの景色',
        summer: '温泉街夏祭り',
        autumn: '紅葉と温泉',
        winter: '温泉の湯気と雪景色'
      },
      en: {
        spring: 'Cherry blossoms and ropeway view',
        summer: 'Onsen town summer festival',
        autumn: 'Autumn leaves and onsen',
        winter: 'Onsen steam and snowy scenery'
      }
    },
    photoSpots: {
      ko: [
        '온천 거리 전경',
        '로프웨이에서 본 단풍',
        '설경 속 금천탕'
      ],
      ja: [
        '温泉街の全景',
        'ロープウェイからの紅葉',
        '雪景色の金泉湯'
      ],
      en: [
        'Onsen town view',
        'Autumn leaves from the ropeway',
        'Kinsen bath in snowy scenery'
      ]
    }
  },
  {
    id: 'shirahama',
    name: { ko: '시라하마', ja: '白浜', en: 'Shirahama' },
    prefecture: { ko: '와카야마', ja: '和歌山', en: 'Wakayama' },
    coords: [33.6890, 135.3360],
    tags: ['family', 'couple', 'friend'],
    thumb: '/hero/shirahama01.jpg',
    images: [
      '/img/shirahama01.jpg',
      '/img/shirahama02.jpg',
      '/img/shirahama03.jpg'
    ],
    environment: 'city',
    experience: 'healing',
    tagline: {
      ko: '백사장과 온천이 어우러진 해변 리조트',
      ja: '白砂と温泉が調和するビーチリゾート',
      en: 'A beach resort blending white sands and hot springs'
    },
    description: {
      ko: '하얀 모래사장과 맑은 바다, 해변 노천탕이 인기인 온천지입니다. 염화물천이 피로회복과 피부미용에 좋습니다.',
      ja: '白い砂浜と澄んだ海、海辺の露天風呂が人気の温泉地です。塩化物泉が疲労回復と美肌に効果的です。',
      en: 'Famous for its white sands, clear sea, and seaside outdoor baths. Chloride springs are great for fatigue recovery and skin care.'
    },
    waterType: {
      ko: '나트륨-염화물천',
      ja: 'ナトリウム-塩化物泉',
      en: 'Sodium-chloride spring'
    },
    effects: {
      ko: ['신경통', '근육통', '관절통', '피부미용', '피로회복'],
      ja: ['神経痛', '筋肉痛', '関節痛', '美肌', '疲労回復'],
      en: ['Neuralgia', 'Muscle pain', 'Joint pain', 'Skin care', 'Fatigue recovery']
    },
    access: {
      ko: [
        '열차: 신오사카 → 시라하마 (2시간 30분)',
        '비행기: 하네다 → 난키시라하마 (1시간)'
      ],
      ja: [
        '電車: 新大阪 → 白浜 (2時間30分)',
        '飛行機: 羽田 → 南紀白浜 (1時間)'
      ],
      en: [
        'Train: Shin-Osaka → Shirahama (2h30m)',
        'Flight: Haneda → Nanki-Shirahama (1h)'
      ]
    },
    passes: {
      ko: ['시라하마 프리패스 (교통 + 관광지 입장권)'],
      ja: ['白浜フリーパス（交通＋観光地入場券）'],
      en: ['Shirahama Free Pass (transport + attractions)'],
      links: ['https://www.nankai.co.jp/']
    },
    stays: {
      ko: [
        '시라하마 키 테라스 호텔 시모어 - 오션뷰 노천탕',
        '무사시 - 가족탕과 노천탕 인기',
        '시라하마칸 - 합리적 가격과 해변 접근성'
      ],
      ja: [
        '白浜キーテラスホテルシーモア - オーシャンビュー露天風呂',
        'むさし - 家族風呂と露天風呂が人気',
        '白浜館 - 手頃な価格とビーチアクセス'
      ],
      en: [
        'SHIRAHAMA KEY TERRACE HOTEL SEAMORE - ocean view outdoor bath',
        'Musashi - popular family and outdoor baths',
        'Shirahamakan - budget-friendly with beach access'
      ],
      images: [
        '/img/SHIRAHAMA KEY1.avif',
        '/img/SHIRAHAMA KEY2.jpg',
        '/img/musasi1.jpg',
        '/img/musasi2.jpg',
        '/img/SHIRAHAMAKAN1.jpg',
        '/img/SHIRAHAMAKAN2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_wakayama_prefecture/hsp_shirahama_hot_spring_wakayama/?numberOfUnits=1&numberOfAdults_1=2'],
      hiddenDescriptions: {
        ko: [
          '해안 절벽 위에 자리한 오션뷰 리조트로, 전 객실과 노천탕에서 태평양의 일출과 석양을 감상할 수 있는 럭셔리 호텔입니다.',
          '18층 높이의 스카이 대욕장에서 바다 전경을 내려다볼 수 있으며, 가족탕과 가이세키 뷔페를 함께 즐길 수 있는 대형 리조트입니다.',
          '전통적 가이세키와 해변 산책로 접근성이 뛰어난 합리적 요금의 료칸으로, 공용 노천탕과 족욕 스팟을 자유롭게 이용할 수 있습니다.'
        ],
        ja: [
          '海岸の崖の上に位置するオーシャンビューリゾートで、全客室と露天風呂から太平洋の朝日と夕日を楽しめるラグジュアリーホテルです。',
          '18階のスカイ大浴場から海の景色を一望でき、家族風呂と会席ビュッフェを楽しめる大型リゾートです。',
          '伝統的な会席料理とビーチ散策路へのアクセスが良いリーズナブルな料金の旅館で、共用露天風呂と足湯スポットを自由に利用できます。',
        ],
        en: [
          'An ocean view resort perched on coastal cliffs, offering luxury with sunrise and sunset views of the Pacific from all rooms and outdoor baths.',
          'A large resort with a sky bath on the 18th floor overlooking the sea, featuring family baths and kaiseki buffet dining.',
          'A budget-friendly ryokan with traditional kaiseki and easy access to beach walkways, offering shared outdoor baths and foot bath spots for guests to enjoy freely.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['해변 산책', '해변 노천탕 입욕', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·노천탕', '2일차: 어드벤처월드·해변 즐기기', '3일차: 기념품 쇼핑 후 귀가']
      },
      ja: {
        dayTrip: ['ビーチ散策', '海辺の露天風呂入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・露天風呂', '2日目: アドベンチャーワールド・ビーチ遊び', '3日目: お土産ショッピング後帰宅']
      },
      en: {
        dayTrip: ['Beach walk', 'Seaside outdoor bath', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and outdoor bath', 'Day 2: Adventure World and beach fun', 'Day 3: Souvenir shopping and return']
      }
    },
    activities: {
      ko: ['해변 산책', '노천탕 순례', '어드벤처월드 방문'],
      ja: ['ビーチ散策', '露天風呂巡り', 'アドベンチャーワールド訪問'],
      en: ['Beach walk', 'Outdoor bath tour', 'Adventure World visit']
    },
    seasonHighlights: {
      ko: {
        spring: '해변 산책과 벚꽃',
        summer: '해수욕과 불꽃놀이',
        autumn: '온천과 단풍',
        winter: '온천 김과 겨울 바다'
      },
      ja: {
        spring: 'ビーチ散策と桜',
        summer: '海水浴と花火',
        autumn: '温泉と紅葉',
        winter: '温泉の湯気と冬の海'
      },
      en: {
        spring: 'Beach walk and cherry blossoms',
        summer: 'Swimming and fireworks',
        autumn: 'Onsen and autumn leaves',
        winter: 'Onsen steam and winter sea'
      }
    },
    photoSpots: {
      ko: [
        '시라라하마 백사장',
        '해변 노천탕과 일몰',
        '어드벤처월드 파노라마'
      ],
      ja: [
        '白良浜の白砂',
        '海辺の露天風呂と夕日',
        'アドベンチャーワールドのパノラマ'
      ],
      en: [
        'Shirarahama white sand beach',
        'Seaside outdoor bath at sunset',
        'Adventure World panorama'
      ]
    }
  },
  {
    id: 'noboribetsu',
    name: { ko: '노보리베츠', ja: '登別', en: 'Noboribetsu' },
    prefecture: { ko: '홋카이도', ja: '北海道', en: 'Hokkaido' },
    coords: [42.4123, 141.1066],
    tags: ['family', 'couple', 'solo', 'friend'],
    thumb: '/hero/noboribetsu01.jpg',
    images: [
      '/img/noboribetsu01.jpg',
      '/img/noboribetsu02.jpg',
      '/img/noboribetsu03.jpg'
    ],
    environment: 'nature',
    experience: 'activity',
    tagline: {
      ko: '지옥계곡에서 솟구치는 9가지 온천수의 보고',
      ja: '地獄谷から湧き出る9種の湯の宝庫',
      en: 'A treasure trove of 9 spring types from Hell Valley'
    },
    description: {
      ko: '지옥계곡에서 다양한 온천수가 솟아나며, 황산염천, 산성천, 유황천 등 9종류의 온천을 체험할 수 있는 홋카이도 대표 온천지입니다.',
      ja: '地獄谷から様々な温泉が湧き出し、硫酸塩泉・酸性泉・硫黄泉など9種類の湯を体験できる北海道を代表する温泉地です。',
      en: 'From Hell Valley springs 9 types of hot waters including sulphate, acidic, and sulphur springs, making Noboribetsu Hokkaido’s top onsen town.'
    },
    waterType: {
      ko: '유황천, 산성천, 황산염천, 염화물천, 탄산수소염천 등',
      ja: '硫黄泉、酸性泉、硫酸塩泉、塩化物泉、炭酸水素塩泉など',
      en: 'Sulphur, acidic, sulphate, chloride, bicarbonate springs etc.'
    },
    effects: {
      ko: ['신경통', '관절통', '피로회복', '피부병', '냉증', '상처 치유'],
      ja: ['神経痛', '関節痛', '疲労回復', '皮膚病', '冷え性', '傷の治癒'],
      en: ['Neuralgia', 'Joint pain', 'Fatigue recovery', 'Skin disease', 'Chilliness', 'Wound healing']
    },
    access: {
      ko: [
        '열차: 신치토세공항 → 노보리베츠 (1시간)',
        '버스: 삿포로 → 노보리베츠 (1시간 30분)'
      ],
      ja: [
        '電車: 新千歳空港 → 登別 (1時間)',
        'バス: 札幌 → 登別 (1時間30分)'
      ],
      en: [
        'Train: New Chitose Airport → Noboribetsu (1h)',
        'Bus: Sapporo → Noboribetsu (1h30m)'
      ]
    },
    passes: {
      ko: ['노보리베츠 지옥계곡 투어 패스'],
      ja: ['登別地獄谷ツアーパス'],
      en: ['Noboribetsu Hell Valley Tour Pass'],
      links: ['https://www.noboribetsu-spa.jp/']
    },
    stays: {
      ko: [
        '다이이치 타키모토칸 - 대형 노천탕과 지옥계곡 전망',
        '마호로바 - 다양한 온천욕과 가족탕',
        '그랜드 호텔 - 합리적 가격과 대중탕'
      ],
      ja: [
        '第一滝本館 - 大露天風呂と地獄谷ビュー',
        'まほろば - 多彩な温泉浴と家族風呂',
        'グランドホテル - 手頃価格と大浴場'
      ],
      en: [
        'Dai-ichi Takimotokan - large outdoor bath with Hell Valley view',
        'Mahoroba - variety of baths and family baths',
        'Grand Hotel - budget-friendly with public bath'
      ],
      images: [
        '/img/daiichi1.jpg',
        '/img/daiichi2.jpg',
        '/img/Mahoroba1.webp',
        '/img/Mahoroba2.avif',
        '/img/Noboribetsu Grand Hotel1.jpg',
        '/img/Noboribetsu Grand Hotel2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_hokkaido/hsp_noboribetsu_hot_spring/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '35개 이상의 원천탕이 모인 ‘온천 테마파크’ 같은 대형 료칸으로, 지옥계곡을 조망하는 노천탕과 다양한 온천 문화를 체험할 수 있습니다.',
          '가족탕부터 대욕탕까지 다양한 온천 시설을 갖춘 리조트로, 휴게 공간과 산책로가 잘 정비되어 있어 온천욕 후 여유로운 시간을 보내기에 좋습니다.',
          '합리적 가격의 시티 호텔 스타일 료칸으로, 넓은 대욕장과 편리한 료칸식 객실을 제공하며 지옥계곡 투어 출발지로도 최적의 위치입니다.'
        ],
        ja: [
          '35以上の源泉風呂が集まる「温泉テーマパーク」のような大型旅館で、地獄谷を望む露天風呂と多彩な温泉文化を体験できます。',
          '家族風呂から大浴場まで多彩な温泉施設を備えたリゾートで、休憩スペースと散策路が整備されており、温泉浴後にゆったりとした時間を過ごせます。',
          'リーズナブルな価格のシティホテルスタイルの旅館で、広い大浴場と便利な和室を提供し、地獄谷ツアーの出発地としても最適な立地です。',
        ],
        en: [
          'A large ryokan like an "onsen theme park" with over 35 source baths, offering outdoor baths with Hell Valley views and diverse onsen culture experiences.',
          'A resort with a variety of onsen facilities from family baths to large public baths, well-equipped with rest areas and walking paths for a leisurely time after bathing.',
          'A budget-friendly city hotel-style ryokan with spacious public baths and convenient Japanese-style rooms, ideally located as a departure point for Hell Valley tours.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['지옥계곡 산책', '대중탕 온천욕', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 지옥계곡 투어', '3일차: 숲 산책 후 귀가']
      },
      ja: {
        dayTrip: ['地獄谷散策', '大浴場入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 地獄谷ツアー', '3日目: 森林散策後帰宅']
      },
      en: {
        dayTrip: ['Hell Valley walk', 'Public bath onsen', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Hell Valley tour', 'Day 3: Forest walk and return']
      }
    },
    activities: {
      ko: ['지옥계곡 산책', '온천욕', '족욕 체험'],
      ja: ['地獄谷散策', '温泉浴', '足湯体験'],
      en: ['Hell Valley walk', 'Onsen bathing', 'Foot bath experience']
    },
    seasonHighlights: {
      ko: {
        spring: '신록과 온천 김',
        summer: '지옥계곡 야경과 불꽃놀이',
        autumn: '단풍과 온천',
        winter: '설경과 온천 김'
      },
      ja: {
        spring: '新緑と温泉の湯気',
        summer: '地獄谷の夜景と花火',
        autumn: '紅葉と温泉',
        winter: '雪景色と温泉の湯気'
      },
      en: {
        spring: 'Fresh green and onsen steam',
        summer: 'Hell Valley night view and fireworks',
        autumn: 'Autumn leaves and onsen',
        winter: 'Snowy scenery and onsen steam'
      }
    },
    photoSpots: {
      ko: [
        '지옥계곡과 온천 김',
        '노보리베츠 온천 거리',
        '설경 속 온천탕'
      ],
      ja: [
        '地獄谷と温泉の湯気',
        '登別温泉街',
        '雪景色の温泉風呂'
      ],
      en: [
        'Hell Valley and onsen steam',
        'Noboribetsu onsen town',
        'Onsen bath in snowy scenery'
      ]
    }
  },

  // ── Tohoku & Hokuriku ──────────────────────────────────────────
  {
    id: 'zao',
    name: { ko: '자오', ja: '蔵王', en: 'Zao' },
    prefecture: { ko: '미야기', ja: '宮城', en: 'Miyagi' },
    coords: [38.1678, 140.4462],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/zao01.jpg',
    images: [
      '/img/zao01.jpg',
      '/img/zao02.jpg',
      '/img/zao03.jpg'
    ],
    environment: 'nature',
    experience: 'activity',
    tagline: {
      ko: '설화와 산성천의 절경 온천',
      ja: '樹氷と酸性泉の絶景温泉',
      en: 'A scenic onsen of frost-covered trees and acidic springs'
    },
    description: {
      ko: '자오 산맥의 대자연 속에 자리한 산성 유황천 온천지로, 겨울 설화와 스키 리조트로 유명하며 피부병과 피로회복에 좋습니다.',
      ja: '蔵王連峰の大自然に囲まれた酸性硫黄泉の温泉地で、冬の樹氷とスキーリゾートで有名です。皮膚病や疲労回復に効果があります。',
      en: 'An acidic sulphur spring onsen in the great nature of Zao mountains, famous for winter frost-covered trees and ski resorts, good for skin disease and fatigue recovery.'
    },
    waterType: {
      ko: '산성유황천',
      ja: '酸性硫黄泉',
      en: 'Acidic sulphur spring'
    },
    effects: {
      ko: ['피부병', '부인병', '냉증', '피로회복', '신경통', '관절통'],
      ja: ['皮膚病', '婦人病', '冷え性', '疲労回復', '神経痛', '関節痛'],
      en: ['Skin disease', 'Gynecological issues', 'Chilliness', 'Fatigue recovery', 'Neuralgia', 'Joint pain']
    },
    access: {
      ko: [
        '신칸센: 도쿄 → 야마가타 (2시간 30분) → 버스 40분'
      ],
      ja: [
        '新幹線: 東京 → 山形 (2時間30分) → バス40分'
      ],
      en: [
        'Shinkansen: Tokyo → Yamagata (2h30m) → bus 40m'
      ]
    },
    passes: {
      ko: ['자오 온천·로프웨이 연계 패스'],
      ja: ['蔵王温泉・ロープウェイ連携パス'],
      en: ['Zao Onsen + Ropeway combo pass'],
      links: ['https://www.zao-spa.or.jp/']
    },
    stays: {
      ko: [
        '자오 국제 호텔 - 스키장 인접, 대형 노천탕',
        '타카미야 료칸 - 전통 온천탕과 개인탕',
      ],
      ja: [
        '蔵王国際ホテル - スキー場隣接、大露天風呂',
        '高見屋旅館 - 伝統温泉と個人風呂',
      ],
      en: [
        'Zao Kokusai Hotel - next to ski resort, large outdoor bath',
        'Takamiyaryokan - traditional onsen and private baths',
      ],
      images: [
        '/img/zao gokusai hotel1.jpg',
        '/img/zao gokusai hotel2.webp',
        '/img/Takamiya1.jpg',
        '/img/Takamiya2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_yamagata_prefecture/hsp_zao_hot_spring/?searchText=link'],
      hiddenDescriptions: {
        ko: [
          '스키 리조트와 직결된 대형 리조트 호텔로, 자가 원천 노천탕과 가족탕을 갖추고 사계절 내내 산악 경관을 즐길 수 있습니다.',
          '전통 일본식 목조건물의 정취를 간직한 료칸으로, 개인 노천탕 객실과 정성 가득한 가이세키 요리를 제공해 온천 휴식을 완성합니다.',
        ],
        ja: [
          'スキーリゾートと直結した大型リゾートホテルで、専用源泉の露天風呂と家族風呂を備え、四季折々の山岳景観を楽しめます。',
          '伝統的な日本式木造建築の趣を残す旅館で、個室露天風呂付きの客室と心を込めた懐石料理を提供し、温泉休息を完成させます。',
        ],
        en: [
          'A large resort hotel directly connected to the ski resort, featuring private source outdoor baths and family baths, allowing enjoyment of mountain scenery throughout the year.',
          'A ryokan preserving the charm of traditional Japanese wooden architecture, offering rooms with private outdoor baths and carefully prepared kaiseki cuisine for a complete onsen retreat.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['로프웨이 설화 관람', '노천탕 입욕', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 스키·로프웨이', '3일차: 산책 후 귀가']
      },
      ja: {
        dayTrip: ['ロープウェイ樹氷観覧', '露天風呂入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: スキー・ロープウェイ', '3日目: 散策後帰宅']
      },
      en: {
        dayTrip: ['Ropeway frost tree viewing', 'Outdoor bath', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Skiing and ropeway', 'Day 3: Walk and return']
      }
    },
    activities: {
      ko: ['로프웨이 설화 관람', '스키', '노천탕 순례'],
      ja: ['ロープウェイ樹氷観覧', 'スキー', '露天風呂巡り'],
      en: ['Ropeway frost tree viewing', 'Skiing', 'Outdoor bath tour']
    },
    seasonHighlights: {
      ko: {
        spring: '봄꽃과 산 트레킹',
        summer: '시원한 계곡 산책',
        autumn: '단풍과 온천',
        winter: '설화와 온천 김'
      },
      ja: {
        spring: '春の花と山トレッキング',
        summer: '涼しい渓谷散策',
        autumn: '紅葉と温泉',
        winter: '樹氷と温泉の湯気'
      },
      en: {
        spring: 'Spring flowers and mountain trekking',
        summer: 'Cool valley walks',
        autumn: 'Autumn leaves and onsen',
        winter: 'Frost-covered trees and onsen steam'
      }
    },
    photoSpots: {
      ko: [
        '로프웨이에서 본 설화',
        '노천탕과 자오 산맥',
        '스키장과 단풍'
      ],
      ja: [
        'ロープウェイからの樹氷',
        '露天風呂と蔵王連峰',
        'スキー場と紅葉'
      ],
      en: [
        'Frost trees from the ropeway',
        'Outdoor bath with Zao mountains',
        'Ski slopes and autumn leaves'
      ]
    }
  },
  {
    id: 'shibu',
    name: { ko: '시부', ja: '渋', en: 'Shibu' },
    prefecture: { ko: '나가노', ja: '長野', en: 'Nagano' },
    coords: [36.7318, 138.4335],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/shibu01.jpg',
    images: [
      '/img/shibu01.jpg',
      '/img/shibu02.jpg',
      '/img/shibu03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '옛 정취 가득한 9탕 순례 온천마을',
      ja: '昔ながらの風情漂う九湯巡りの温泉街',
      en: 'A nostalgic onsen town for 9-bath pilgrimage'
    },
    description: {
      ko: '에도 시대부터 이어온 목조 온천 료칸과 9곳 공공탕이 있는 전통 온천지로, 골목마다 풍기는 옛 정취가 매력적입니다.',
      ja: '江戸時代から続く木造温泉旅館と9つの公共湯がある伝統温泉街で、路地に漂う昔の風情が魅力です。',
      en: 'A traditional onsen town since the Edo period, featuring wooden inns and 9 public baths with nostalgic charm in its alleys.'
    },
    waterType: {
      ko: '단순천, 염화물천, 유황천',
      ja: '単純泉、塩化物泉、硫黄泉',
      en: 'Simple spring, chloride spring, sulphur spring'
    },
    effects: {
      ko: ['신경통', '관절통', '피로회복', '피부병', '냉증'],
      ja: ['神経痛', '関節痛', '疲労回復', '皮膚病', '冷え性'],
      en: ['Neuralgia', 'Joint pain', 'Fatigue recovery', 'Skin disease', 'Chilliness']
    },
    access: {
      ko: [
        '신칸센: 도쿄 → 나가노 (1시간 30분) → 나가노 전철/버스 50분'
      ],
      ja: [
        '新幹線: 東京 → 長野 (1時間30分) → 長野電鉄・バス50分'
      ],
      en: [
        'Shinkansen: Tokyo → Nagano (1h30m) → Nagano Dentetsu/bus 50m'
      ]
    },
    passes: {
      ko: ['시부 9탕 순례 입욕권'],
      ja: ['渋九湯巡り入浴券'],
      en: ['Shibu 9-bath pilgrimage ticket'],
      links: ['https://www.shibuonsen.net/']
    },
    stays: {
      ko: [
        '시부 호텔 - 9탕 순례 포함 숙박',
        '유다나카 온센 시마야 - 합리적 가격과 대중탕'
      ],
      ja: [
        '渋ホテル - 九湯巡り付き宿泊',
        '湯田中温泉島屋 - 手頃価格と大浴場'
      ],
      en: [
        'Shibu Hotel - stay includes 9-bath pilgrimage',
        'Yudanaka Onsen Shimaya - budget-friendly with public bath'
      ],
      images: [
        '/img/Shibu Hotel1.jpg',
        '/img/Shibu Hotel2.webp',
        '/img/Yudanaka1.jpg',
        '/img/Yudanaka2.webp',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_nagano_prefecture/hsp_yudanaka_shibu_hot_spring_village/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '‘9탕 순례’ 입욕권이 포함된 패키지를 제공하며, 모던한 비즈니스 스타일 객실과 공용 대욕장을 합리적 요금에 이용할 수 있습니다.',
          '역에서 가까운 접근성과 깔끔한 객실이 강점이며, 대욕장과 노천탕을 갖추고 있어 혼자 또는 가족 단위 여행객에게 적합합니다.',
        ],
        ja: [
          '「九湯巡り」入浴券付きのパッケージを提供し、モダンなビジネススタイルの客室と共用大浴場をリーズナブルな料金で利用できます。',
          '駅からのアクセスが良く、清潔な客室が強みで、大浴場と露天風呂を備え、一人旅や家族連れに適しています。',
        ],
        en: [
          'Offering packages that include the "9-bath pilgrimage" ticket, with modern business-style rooms and a public bath at budget-friendly rates.',
          'Close to the station with clean rooms, featuring a large public bath and outdoor bath, suitable for solo or family travelers.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['9탕 순례 공공탕 입욕', '온천 거리 산책', '기념품 쇼핑'],
        twoNights: ['1일차: 료칸 체크인·온천', '2일차: 원숭이 공원·온천', '3일차: 골목 산책 후 귀가']
      },
      ja: {
        dayTrip: ['九湯巡り公共湯入浴', '温泉街散策', 'お土産ショッピング'],
        twoNights: ['1日目: 旅館チェックイン・温泉', '2日目: 猿公苑・温泉', '3日目: 路地散策後帰宅']
      },
      en: {
        dayTrip: ['9-bath pilgrimage public baths', 'Onsen town walk', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Monkey park and onsen', 'Day 3: Alley stroll and return']
      }
    },
    activities: {
      ko: ['9탕 순례', '원숭이 공원 방문', '족욕 체험'],
      ja: ['九湯巡り', '猿公苑訪問', '足湯体験'],
      en: ['9-bath pilgrimage', 'Monkey park visit', 'Foot bath experience']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 온천 거리',
        summer: '여름축제와 골목 산책',
        autumn: '단풍과 공공탕 순례',
        winter: '눈 내린 온천 거리'
      },
      ja: {
        spring: '桜と温泉街',
        summer: '夏祭りと路地散策',
        autumn: '紅葉と公共湯巡り',
        winter: '雪の温泉街'
      },
      en: {
        spring: 'Cherry blossoms and onsen town',
        summer: 'Summer festival and alley walk',
        autumn: 'Autumn leaves and public bath tour',
        winter: 'Snowy onsen town'
      }
    },
    photoSpots: {
      ko: [
        '온천 거리와 9탕 표지판',
        '눈 덮인 온천 거리',
        '골목길과 전통 료칸'
      ],
      ja: [
        '温泉街と九湯の標識',
        '雪の温泉街',
        '路地と伝統旅館'
      ],
      en: [
        'Onsen town with 9-bath sign',
        'Snowy onsen town',
        'Alley and traditional inns'
      ]
    }
  },
  {
    id: 'kinosaki',
    name: { ko: '기노사키', ja: '城崎', en: 'Kinosaki' },
    prefecture: { ko: '효고', ja: '兵庫', en: 'Hyogo' },
    coords: [35.6264, 134.8150],
    tags: ['family', 'couple', 'solo', 'friend'],
    thumb: '/hero/kinosaki01.jpg',
    images: [
      '/img/kinosaki01.jpg',
      '/img/kinosaki02.jpg',
      '/img/kinosaki03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '유카타 차림 온천 순례의 명소',
      ja: '浴衣姿で湯めぐりが楽しめる名所',
      en: 'A famous onsen town for yukata-clad bath tours'
    },
    description: {
      ko: '7곳의 공공탕과 강변 산책로가 유명한 전통 온천지로, 유카타를 입고 온천 순례를 즐길 수 있습니다.',
      ja: '7つの外湯と川沿いの散歩道が有名な伝統温泉街で、浴衣姿で湯めぐりが楽しめます。',
      en: 'A traditional onsen town famous for its 7 public baths and riverside paths, where visitors enjoy bath tours in yukata.'
    },
    waterType: {
      ko: '염화물천',
      ja: '塩化物泉',
      en: 'Chloride spring'
    },
    effects: {
      ko: ['신경통', '관절통', '근육통', '피로회복', '냉증'],
      ja: ['神経痛', '関節痛', '筋肉痛', '疲労回復', '冷え性'],
      en: ['Neuralgia', 'Joint pain', 'Muscle pain', 'Fatigue recovery', 'Chilliness']
    },
    access: {
      ko: [
        '특급: 오사카 → 기노사키 온천 (2시간 30분)',
        '특급: 교토 → 기노사키 온천 (2시간 30분)'
      ],
      ja: [
        '特急: 大阪 → 城崎温泉 (2時間30分)',
        '特急: 京都 → 城崎温泉 (2時間30分)'
      ],
      en: [
        'Ltd. express: Osaka → Kinosaki Onsen (2h30m)',
        'Ltd. express: Kyoto → Kinosaki Onsen (2h30m)'
      ]
    },
    passes: {
      ko: [
        '7탕 온천 순례 프리패스',
        '7탕 대중탕 혼잡도 확인 가능 (아래 링크 참고)'
      ],
      ja: [
        '七湯外湯めぐりフリーパス',
        '7湯 大浴場の混雑度を確認可能(下記のリンクを参照)'
      ],
      en: [
        '7-bath onsen tour free pass',
        'You can also check the congestion of the 7th bath and the public bath (see the link below)'
      ],
      links: [
        'https://kinosaki-spa.gr.jp/',
        'https://visitkinosaki.com/about-kinosaki/the-7-mystic-onsen/#congestion'
      ]
    },
    stays: {
      ko: [
        '니시무라야 본관 - 150년 전통과 일본 정원이 아름다운 최고급 료칸',
        '니시무라야 호텔 쇼게츠테이 - 넓은 정원과 대형 온천탕이 매력적인 현대식 료칸',
        '츠타야 료칸 - 온천 거리 중심, 합리적 가격과 공공탕 순례권 제공'
      ],
      ja: [
        '西村屋本館 — 150年の伝統と美しい日本庭園が魅力の最高級旅館',
        '西村屋ホテル招月庭 — 広い庭園と大浴場が自慢の現代的旅館',
        'つたや旅館 — 温泉街中心、手頃価格で外湯巡り券付き'
      ],
      en: [
        'Nishimuraya Honkan - 150 years of tradition, luxury ryokan with beautiful Japanese garden',
        'Nishimuraya Hotel Shogetsutei - modern ryokan with large garden and big baths',
        'Tsutaya Ryokan - central location, budget-friendly with public bath pass'
      ],
      images: [
        '/img/Nishimuraya1.jpeg',
        '/img/Nishimuraya2.jpeg',
        '/img/Shogetsutei1.jpg',
        '/img/Shogetsutei2.jpg',
        '/img/Tsutaya1.webp',
        '/img/Tsutaya2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_hyogo_prefecture/hsp_kinosaki_hot_spring/?numberOfUnits=1&numberOfAdults_1=2'],
      hiddenDescriptions: {
        ko: [
          '기노사키 온천의 상징적 전통 료칸으로, 유카타 차림의 온천 순례를 위한 전용 가이드 서비스와 세심한 환대가 특징입니다.',
          '니시무라야 본관의 자매관으로, 정원 뷰 객실과 현대적 편의 시설을 결합해 전통과 안락함을 동시에 제공합니다.',
          '산속 강변에 위치한 소규모 료칸으로, 프라이빗 노천탕과 수려한 자연 풍경 속에서 온전한 힐링을 경험할 수 있습니다.'
        ],
        ja: [
          '城崎温泉の象徴的な伝統旅館で、浴衣姿の湯めぐり専用ガイドサービスと細やかなおもてなしが特徴です。',
          '西村屋本館の姉妹館で、庭園ビューの客室と現代的な設備を組み合わせ、伝統と快適さを同時に提供します。',
          '山中の川辺に位置する小規模旅館で、プライベート露天風呂と美しい自然景観の中で完全な癒しを体験できます。',
        ],
        en: [
          'A symbolic traditional ryokan of Kinosaki Onsen, featuring a dedicated guide service for yukata-clad bath tours and attentive hospitality.',
          'A sister hotel of Nishimuraya Honkan, combining garden-view rooms with modern amenities for a blend of tradition and comfort.',
          'A small ryokan located by a mountain river, offering private outdoor baths and a serene natural setting for complete relaxation.',
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['7탕 온천 순례', '강변 산책', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 7탕 순례와 유카타 산책', '3일차: 강변 산책 후 귀가']
      },
      ja: {
        dayTrip: ['七湯外湯巡り', '川沿い散策', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 七湯巡りと浴衣散策', '3日目: 川沿い散策後帰宅']
      },
      en: {
        dayTrip: ['7-bath onsen tour', 'Riverside walk', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: 7-bath tour and yukata stroll', 'Day 3: Riverside walk and return']
      }
    },
    activities: {
      ko: ['7탕 온천 순례', '강변 산책', '족욕 체험'],
      ja: ['七湯外湯巡り', '川沿い散策', '足湯体験'],
      en: ['7-bath onsen tour', 'Riverside walk', 'Foot bath experience']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 강변 산책',
        summer: '여름 축제와 불꽃놀이',
        autumn: '단풍과 온천',
        winter: '온천 김과 설경'
      },
      ja: {
        spring: '桜と川沿い散策',
        summer: '夏祭りと花火',
        autumn: '紅葉と温泉',
        winter: '温泉の湯気と雪景色'
      },
      en: {
        spring: 'Cherry blossoms and riverside walk',
        summer: 'Summer festival and fireworks',
        autumn: 'Autumn leaves and onsen',
        winter: 'Onsen steam and snowy scenery'
      }
    },
    photoSpots: {
      ko: [
        '강변과 온천 거리',
        '7탕 표지판 앞',
        '눈 덮인 온천 거리'
      ],
      ja: [
        '川沿いと温泉街',
        '七湯の標識前',
        '雪の温泉街'
      ],
      en: [
        'Riverside and onsen town',
        '7-bath sign',
        'Snowy onsen town'
      ]
    }
  },
  {
    id: 'sukayu',
    name: { ko: '스카유', ja: '酸ヶ湯', en: 'Sukayu' },
    prefecture: { ko: '아오모리', ja: '青森', en: 'Aomori' },
    coords: [40.6506, 140.9337],
    tags: ['solo', 'family'],
    thumb: '/hero/sukayu01.jpg',
    images: [
      '/img/sukayu01.jpg',
      '/img/sukayu02.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '설국의 산속, 천인탕으로 유명한 산성 유황천',
      ja: '雪国の山中、千人風呂で有名な酸性硫黄泉',
      en: 'A mountain acidic sulphur spring famed for its thousand-person bath'
    },
    description: {
      ko: '히로사키 산 속에 자리한 산성 유황천 온천지로, 목조 천인탕과 설국의 비경이 유명합니다. 피부병과 피로회복에 좋습니다.',
      ja: '弘前の山中にある酸性硫黄泉の温泉地で、木造の千人風呂と雪国の秘境で有名です。皮膚病や疲労回復に効果的です。',
      en: 'An acidic sulphur spring in Hirosaki’s mountains, known for its wooden thousand-person bath and snowy wilderness scenery. Good for skin disease and fatigue recovery.'
    },
    waterType: {
      ko: '산성유황천',
      ja: '酸性硫黄泉',
      en: 'Acidic sulphur spring'
    },
    effects: {
      ko: ['피부병', '냉증', '부인병', '피로회복', '신경통', '관절통'],
      ja: ['皮膚病', '冷え性', '婦人病', '疲労回復', '神経痛', '関節痛'],
      en: ['Skin disease', 'Chilliness', 'Gynecological issues', 'Fatigue recovery', 'Neuralgia', 'Joint pain']
    },
    access: {
      ko: [
        '열차: 도쿄 → 신아오모리 (3시간) → 버스 1시간'
      ],
      ja: [
        '新幹線: 東京 → 新青森 (3時間) → バス1時間'
      ],
      en: [
        'Shinkansen: Tokyo → Shin-Aomori (3h) → bus 1h'
      ]
    },
    passes: {
      ko: ['스카유 온천 입욕권', '아오모리 로컬 버스 패스'],
      ja: ['酸ヶ湯温泉入浴券', '青森ローカルバスパス'],
      en: ['Sukayu Onsen bath ticket', 'Aomori local bus pass'],
      links: ['https://www.sukayu.jp/']
    },
    stays: {
      ko: [
        '스카유 온천 료칸 - 천인탕과 전통 목조탕'
      ],
      ja: [
        '酸ヶ湯温泉旅館 - 千人風呂と伝統木造風呂'
      ],
      en: [
        'Sukayu Onsen Ryokan - thousand-person bath and traditional wooden bath'
      ],
      images: [
        '/img/Sukayu Onsen1.jpg',
        '/img/Sukayu Onsen2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_aomori_prefecture/hsp_sukayu_hot_spring/?numberOfUnits=1&numberOfAdults_1=2'],
      hiddenDescriptions: {
        ko: [
          '300년 전통 히바탕(목조건물 대욕장)과 설경 노천탕이 유명하며, 목재 향 가득한 공간에서 고요한 온천욕을 제공합니다.'
        ],
        ja: [
          '300年の伝統を誇るヒバ風呂（木造大浴場）と雪景色の露天風呂が有名で、木の香りに包まれた静かな温泉浴を提供します。'
        ],
        en: [
          'Famous for its 300-year-old cypress bath (wooden large bath) and outdoor bath with snowy scenery, offering a tranquil onsen experience in a wooden-scented space.'
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['천인탕 입욕', '설국 산책', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 산속 산책·온천', '3일차: 귀가']
      },
      ja: {
        dayTrip: ['千人風呂入浴', '雪国散策', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 山中散策・温泉', '3日目: 帰宅']
      },
      en: {
        dayTrip: ['Thousand-person bath', 'Snow country walk', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Mountain walk and onsen', 'Day 3: Return']
      }
    },
    activities: {
      ko: ['천인탕 입욕', '산속 산책', '설경 감상'],
      ja: ['千人風呂入浴', '山中散策', '雪景色鑑賞'],
      en: ['Thousand-person bath', 'Mountain walk', 'Snowy scenery viewing']
    },
    seasonHighlights: {
      ko: {
        spring: '신록과 온천',
        summer: '시원한 산속 피서',
        autumn: '단풍과 온천',
        winter: '설경과 천인탕'
      },
      ja: {
        spring: '新緑と温泉',
        summer: '涼しい山中避暑',
        autumn: '紅葉と温泉',
        winter: '雪景色と千人風呂'
      },
      en: {
        spring: 'Fresh green and onsen',
        summer: 'Cool mountain retreat',
        autumn: 'Autumn leaves and onsen',
        winter: 'Snowy scenery and thousand-person bath'
      }
    },
    photoSpots: {
      ko: [
        '천인탕 외관',
        '설국 속 온천 료칸',
        '산속 온천길'
      ],
      ja: [
        '千人風呂外観',
        '雪国の温泉旅館',
        '山中の温泉道'
      ],
      en: [
        'Thousand-person bath exterior',
        'Onsen ryokan in snow country',
        'Mountain onsen path'
      ]
    }
  },

  // ── Chugoku & Shikoku ─────────────────────────────────────────
  {
    id: 'dogo',
    name: { ko: '도고', ja: '道後', en: 'Dogo' },
    prefecture: { ko: '에히메', ja: '愛媛', en: 'Ehime' },
    coords: [33.8523, 132.7868],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/dogo01.jpg',
    images: [
      '/img/dogo01.jpg',
      '/img/dogo02.jpg',
      '/img/dogo03.jpg'
    ],
    environment: 'city',
    experience: 'activity',
    tagline: {
      ko: '일본 최고(最古)의 역사적 공공 온천',
      ja: '日本最古の歴史ある公共温泉',
      en: 'Japan’s oldest historic public onsen'
    },
    description: {
      ko: '3천 년 역사를 지닌 일본 최고(最古)의 온천으로, 도고 온천 본관은 메이지 시대 건축미와 함께 전통 온천의 상징으로 손꼽힙니다.',
      ja: '3000年の歴史を持つ日本最古の温泉で、道後温泉本館は明治時代の建築美と共に伝統温泉の象徴です。',
      en: 'With 3000 years of history, Dogo Onsen is Japan’s oldest onsen. The main building symbolizes traditional onsen culture with Meiji-era architectural beauty.'
    },
    waterType: {
      ko: '알칼리성 단순천',
      ja: 'アルカリ性単純泉',
      en: 'Alkaline simple spring'
    },
    effects: {
      ko: ['신경통', '근육통', '관절통', '피로회복', '피부미용'],
      ja: ['神経痛', '筋肉痛', '関節痛', '疲労回復', '美肌'],
      en: ['Neuralgia', 'Muscle pain', 'Joint pain', 'Fatigue recovery', 'Skin care']
    },
    access: {
      ko: [
        '비행기: 하네다 → 마츠야마 (1시간 30분) → 전철 20분',
        '열차: 오카야마 → 마츠야마 (2시간 40분)'
      ],
      ja: [
        '飛行機: 羽田 → 松山 (1時間30分) → 電車20分',
        '電車: 岡山 → 松山 (2時間40分)'
      ],
      en: [
        'Flight: Haneda → Matsuyama (1h30m) → train 20m',
        'Train: Okayama → Matsuyama (2h40m)'
      ]
    },
    passes: {
      ko: ['도고 온천 본관 입욕권', '마츠야마 시티 패스'],
      ja: ['道後温泉本館入浴券', '松山市シティパス'],
      en: ['Dogo Onsen main bath ticket', 'Matsuyama city pass'],
      links: ['https://dogo.jp/']
    },
    stays: {
      ko: [
        '야마토야 혼텐 - 개인 온천탕과 현대식 료칸',
        '도고 프린스 호텔 - 합리적 가격과 편리한 위치'
      ],
      ja: [
        '大和屋本店 - 個室温泉と現代的旅館',
        '道後プリンスホテル - 手頃価格と便利な立地'
      ],
      en: [
        'Yamatoya Honten - private onsen and modern ryokan',
        'Dogo Prince Hotel - budget-friendly and convenient location'
      ],
      images: [
        '/img/Yamatoya1.jpg',
        '/img/Yamatoya2.jpg',
        '/img/Dogo Prince1.jpg',
        '/img/Dogo Prince2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_ehime_prefecture/hsp_dogo_hot_spring/?numberOfAdults_1=2&numberOfUnits=1'],
      hiddenDescriptions: {
        ko: [
          '도고 온천 중심부에 자리한 클래식 료칸으로, 일본풍 객실과 대욕장·노천탕에서 옛 정취를 느끼며 전통 가이세키를 즐길 수 있습니다.',
          '모던한 리조트 스타일의 호텔로, 온천수 풀과 전망탕, 서양식 객실을 갖추어 전통과 현대가 조화된 스테이를 제공합니다.'
        ],
        ja: [
          '道後温泉中心部に位置するクラシックな旅館で、日本風の客室と大浴場・露天風呂で昔の情緒を感じながら、伝統的な懐石料理を楽しめます。',
          'モダンなリゾートスタイルのホテルで、温泉水プールと展望風呂、西洋式客室を備え、伝統と現代が調和したステイを提供します。'
        ],
        en: [
          'A classic ryokan located in the heart of Dogo Onsen, featuring traditional Japanese-style rooms and large baths with outdoor baths, allowing guests to enjoy traditional kaiseki cuisine while feeling the old charm.',
          'A modern resort-style hotel with an onsen water pool and observation bath, offering Western-style rooms for a harmonious stay blending tradition and modernity.'
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['도고 온천 본관 입욕', '온천 거리 산책', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 도고 공원·본관·상점가', '3일차: 산책 후 귀가']
      },
      ja: {
        dayTrip: ['道後温泉本館入浴', '温泉街散策', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 道後公園・本館・商店街', '3日目: 散策後帰宅']
      },
      en: {
        dayTrip: ['Dogo Onsen main bath', 'Onsen town walk', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Dogo park, main bath, shopping street', 'Day 3: Walk and return']
      }
    },
    activities: {
      ko: ['도고 온천 본관 입욕', '온천 거리 산책', '도고 공원 방문'],
      ja: ['道後温泉本館入浴', '温泉街散策', '道後公園訪問'],
      en: ['Dogo Onsen main bath', 'Onsen town walk', 'Dogo park visit']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 온천 거리',
        summer: '여름 축제와 본관 라이트업',
        autumn: '단풍과 온천',
        winter: '온천 김과 설경'
      },
      ja: {
        spring: '桜と温泉街',
        summer: '夏祭りと本館ライトアップ',
        autumn: '紅葉と温泉',
        winter: '温泉の湯気と雪景色'
      },
      en: {
        spring: 'Cherry blossoms and onsen town',
        summer: 'Summer festival and main bath illumination',
        autumn: 'Autumn leaves and onsen',
        winter: 'Onsen steam and snowy scenery'
      }
    },
    photoSpots: {
      ko: [
        '도고 온천 본관',
        '온천 거리와 상점가',
        '도고 공원 전망'
      ],
      ja: [
        '道後温泉本館',
        '温泉街と商店街',
        '道後公園展望'
      ],
      en: [
        'Dogo Onsen main building',
        'Onsen town and shopping street',
        'Dogo park view'
      ]
    }
  },

  // ── Kanto & Others ────────────────────────────────────────────
  {
    id: 'shima',
    name: { ko: '시마', ja: '四万', en: 'Shima' },
    prefecture: { ko: '군마', ja: '群馬', en: 'Gunma' },
    coords: [36.7069, 138.7717],
    tags: ['family', 'couple'],
    thumb: '/hero/shima01.jpg',
    images: [
      '/img/shima01.jpg',
      '/img/shima02.jpg',
      '/img/shima03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '“4만가지 병을 치유한다” 전설의 온천',
      ja: '「四万の病を治す」伝説の温泉',
      en: 'Legendary onsen said to cure 40,000 ailments'
    },
    description: {
      ko: '맑은 계곡과 산 속에 자리한 전통 온천지로, 부드러운 단순천과 청량한 공기가 진정한 힐링을 선사합니다.',
      ja: '清流と山中に佇む伝統温泉街で、柔らかな単純泉と清々しい空気が本物の癒しを提供します。',
      en: 'A traditional onsen town in clear mountain streams, offering true healing with soft simple springs and refreshing air.'
    },
    waterType: {
      ko: '알칼리성 단순천',
      ja: 'アルカリ性単純泉',
      en: 'Alkaline simple spring'
    },
    effects: {
      ko: ['신경통', '관절통', '피로회복', '피부미용', '위장병'],
      ja: ['神経痛', '関節痛', '疲労回復', '美肌', '胃腸病'],
      en: ['Neuralgia', 'Joint pain', 'Fatigue recovery', 'Skin care', 'Digestive issues']
    },
    access: {
      ko: [
        '특급: 도쿄 → 나카노조 (2시간) → 버스 40분'
      ],
      ja: [
        '特急: 東京 → 中之条 (2時間) → バス40分'
      ],
      en: [
        'Ltd. express: Tokyo → Nakanojo (2h) → bus 40m'
      ]
    },
    passes: {
      ko: ['시마 온천 공공탕 입욕권'],
      ja: ['四万温泉公共浴場入浴券'],
      en: ['Shima Onsen public bath ticket'],
      links: ['https://shimaonsen.com/']
    },
    stays: {
      ko: [
        '세키젠칸 - 300년 전통 목조 료칸',
        '시마 그랜드 호텔 - 계곡뷰 온천탕',
      ],
      ja: [
        '積善館 - 300年の伝統木造旅館',
        '四万グランドホテル - 渓谷ビューの温泉風呂',
      ],
      en: [
        'Sekizenkan - 300-year-old traditional wooden inn',
        'Shima Grand Hotel - valley view onsen bath',
      ],
      images: [
        '/img/shima01.jpg',
        '/img/sekizenkan1.avif',
        '/img/shima grand hotel1.jpg',
        '/img/shima grand hotel2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_gunma_prefecture/hsp_shima_hot_spring/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '센과 치히로 배경으로 알려진 목조건물 료칸으로, 붉은 다리와 계곡 옆 노천탕에서 일본 전통 미학을 체험할 수 있습니다.',
          '계곡 뷰가 일품인 합리적 가격의 대형 료칸으로, 가족 단위 고객을 위한 프라이빗 온천탕과 다양한 객실 옵션을 제공합니다.'
        ],
        ja: [
          '千と千尋の背景として知られる木造建物の旅館で、赤い橋と渓谷沿いの露天風呂で日本の伝統美を体験できます。',
          '渓谷ビューが自慢の手頃価格の大型旅館で、家族連れのお客様向けにプライベート温泉と多様な客室オプションを提供します。'
        ],
        en: [
          'A wooden building ryokan known as the background of Spirited Away, where you can experience traditional Japanese aesthetics with a red bridge and riverside outdoor baths.',
          'A budget-friendly large ryokan with a valley view, offering private onsen baths and various room options for family guests.'
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['계곡 산책', '공공탕 입욕', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 계곡 트레킹·온천', '3일차: 산책 후 귀가']
      },
      ja: {
        dayTrip: ['渓谷散策', '公共湯入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 渓谷トレッキング・温泉', '3日目: 散策後帰宅']
      },
      en: {
        dayTrip: ['Valley walk', 'Public bath', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Valley trekking and onsen', 'Day 3: Walk and return']
      }
    },
    activities: {
      ko: ['계곡 산책', '공공탕 순례', '족욕 체험'],
      ja: ['渓谷散策', '公共湯巡り', '足湯体験'],
      en: ['Valley walk', 'Public bath tour', 'Foot bath experience']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 계곡 산책',
        summer: '계곡 피서',
        autumn: '단풍과 온천',
        winter: '온천 김과 설경'
      },
      ja: {
        spring: '桜と渓谷散策',
        summer: '渓谷避暑',
        autumn: '紅葉と温泉',
        winter: '温泉の湯気と雪景色'
      },
      en: {
        spring: 'Cherry blossoms and valley walk',
        summer: 'Valley retreat',
        autumn: 'Autumn leaves and onsen',
        winter: 'Onsen steam and snowy scenery'
      }
    },
    photoSpots: {
      ko: [
        '세키젠칸 목조 건물',
        '계곡과 온천 김',
        '눈 덮인 온천 거리'
      ],
      ja: [
        '積善館の木造建物',
        '渓谷と温泉の湯気',
        '雪の温泉街'
      ],
      en: [
        'Sekizenkan wooden building',
        'Valley and onsen steam',
        'Snowy onsen town'
      ]
    }
  },
  {
    id: 'ikaho',
    name: { ko: '이카호', ja: '伊香保', en: 'Ikaho' },
    prefecture: { ko: '군마', ja: '群馬', en: 'Gunma' },
    coords: [36.4894, 138.9006],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/ikaho01.jpg',
    images: [
      '/img/ikaho01.jpg',
      '/img/ikaho02.jpg',
      '/img/ikaho03.jpg'
    ],
    environment: 'nature',
    experience: 'healing',
    tagline: {
      ko: '365계단 온천 거리와 철분 풍부한 황금천',
      ja: '365段の石段街と鉄分豊富な黄金の湯',
      en: '365-step onsen street and iron-rich golden spring'
    },
    description: {
      ko: '365계단이 이어지는 온천 거리와 철분을 함유한 황금천으로 유명하며, 심신의 피로를 풀고 산책하기 좋은 전통 온천지입니다.',
      ja: '365段の石段が続く温泉街と鉄分を含む黄金の湯で有名で、心身の疲れを癒し散策に最適な伝統温泉地です。',
      en: 'Famous for its 365-step onsen street and iron-rich golden spring, Ikaho is a traditional onsen town ideal for strolls and relaxation.'
    },
    waterType: {
      ko: '철분 함유 황금천, 무색 무취 은천',
      ja: '鉄分含有の黄金の湯、無色無臭の白銀の湯',
      en: 'Iron-rich golden spring, colorless silver spring'
    },
    effects: {
      ko: ['신경통', '근육통', '관절통', '냉증', '피로회복'],
      ja: ['神経痛', '筋肉痛', '関節痛', '冷え性', '疲労回復'],
      en: ['Neuralgia', 'Muscle pain', 'Joint pain', 'Chilliness', 'Fatigue recovery']
    },
    access: {
      ko: [
        '특급: 도쿄 → 신마에바시 (2시간) → 버스 30분'
      ],
      ja: [
        '特急: 東京 → 新前橋 (2時間) → バス30分'
      ],
      en: [
        'Ltd. express: Tokyo → Shin-Maebashi (2h) → bus 30m'
      ]
    },
    passes: {
      ko: ['이카호 온천 공공탕 패스'],
      ja: ['伊香保温泉公共浴場パス'],
      en: ['Ikaho Onsen public bath pass'],
      links: ['https://www.ikaho-kankou.com/']
    },
    stays: {
      ko: [
        '호텔 마쓰모토로 - 황금천과 은천 모두 즐길 수 있는 전통 료칸',
        '호텔 코구레 - 이카호 최대 온천수량, 넓은 노천탕과 고급 시설',
        '후쿠이치 - 400년 역사, 계단 거리 앞 황금천 온천 료칸'
      ],
      ja: [
        'ホテル松本楼 — 黄金の湯と白銀の湯の両方が楽しめる伝統旅館',
        'ホテル木暮 — 伊香保最大の湯量、大露天風呂と高級施設',
        '福一 — 400年の歴史、石段街前の黄金の湯旅館'
      ],
      en: [
        'Hotel Matsumotoro - traditional ryokan offering both golden and silver springs',
        'Hotel Kogure - largest hot spring source in Ikaho, luxury facilities with large open-air baths',
        'Fukuiichi - 400 years of history, golden spring ryokan at stone steps street'
      ],
      images: [
        '/img/Hotel Kogure1.webp',
        '/img/Hotel Kogure2.webp',
        '/img/fukuichi1.jpg',
        '/img/fukuichi2.jpg',
        '/img/Matsumotoro1.jpeg',
        '/img/Matsumotoro2.webp',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_gunma_prefecture/hsp_ikaho_hot_spring/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '400년 전통을 자랑하는 이카호 지역 최대 온천수량 호텔로, 대욕장·노천탕·사우나 등 시설이 잘 갖춰져 있어 단체 여행에 최적입니다.',
          '전통 목조건물의 감성을 살린 중형 료칸으로, 황금탕·은탕을 객실별 전용 노천탕으로 즐길 수 있고 섬세한 가이세키 서비스를 제공합니다.',
          '모던한 리조트 스타일의 온천 호텔로, 로비부터 객실까지 통유리로 계단 거리 전경을 감상할 수 있으며, 인피니티 풀형 노천탕이 특징입니다.'
        ],
        ja: [
          '400年の伝統を誇る伊香保地域最大の湯量を誇るホテルで、大浴場・露天風呂・サウナなどの施設が充実しており、団体旅行に最適です。',
          '伝統的な木造建物の感性を生かした中型旅館で、黄金の湯・白銀の湯を客室専用露天風呂で楽しめ、繊細な懐石サービスを提供します。',
          'モダンなリゾートスタイルの温泉ホテルで、ロビーから客室まで全面ガラス張りで石段街の景色を楽しめ、インフィニティプール型の露天風呂が特徴です。'
        ],
        en: [
          'A hotel boasting 400 years of tradition with the largest hot spring source in Ikaho, featuring large baths, open-air baths, and saunas, ideal for group travel.',
          'A medium-sized ryokan preserving the charm of traditional wooden buildings, offering golden and silver springs in private open-air baths for each room, along with delicate kaiseki service.',
          'A modern resort-style onsen hotel with floor-to-ceiling glass views of the stone steps street from the lobby to the rooms, featuring an infinity pool-style open-air bath.'
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['계단 거리 산책', '공공탕 입욕', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 계단 거리와 사찰 탐방', '3일차: 산책 후 귀가']
      },
      ja: {
        dayTrip: ['石段街散策', '公共浴場入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 石段街と寺院巡り', '3日目: 散策後帰宅']
      },
      en: {
        dayTrip: ['Stone steps street walk', 'Public bath', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Stone steps and temple visit', 'Day 3: Walk and return']
      }
    },
    activities: {
      ko: ['계단 거리 산책', '공공탕 순례', '족욕 체험'],
      ja: ['石段街散策', '公共湯巡り', '足湯体験'],
      en: ['Stone steps street walk', 'Public bath tour', 'Foot bath experience']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 계단 거리',
        summer: '계단 거리 축제',
        autumn: '단풍과 온천',
        winter: '온천 김과 설경'
      },
      ja: {
        spring: '桜と石段街',
        summer: '石段街祭り',
        autumn: '紅葉と温泉',
        winter: '温泉の湯気と雪景色'
      },
      en: {
        spring: 'Cherry blossoms and stone steps street',
        summer: 'Stone steps festival',
        autumn: 'Autumn leaves and onsen',
        winter: 'Onsen steam and snowy scenery'
      }
    },
    photoSpots: {
      ko: [
        '계단 거리 전경',
        '온천 거리와 단풍',
        '눈 덮인 계단 거리'
      ],
      ja: [
        '石段街の全景',
        '温泉街と紅葉',
        '雪の石段街'
      ],
      en: [
        'Stone steps street view',
        'Onsen town with autumn leaves',
        'Snowy stone steps street'
      ]
    }
  },
  {
    id: 'atami',
    name: { ko: '아타미', ja: '熱海', en: 'Atami' },
    prefecture: { ko: '시즈오카', ja: '静岡', en: 'Shizuoka' },
    coords: [35.0964, 139.0771],
    tags: ['family', 'couple', 'solo'],
    thumb: '/hero/atami01.jpg',
    images: [
      '/img/atami01.jpg',
      '/img/atami02.jpg',
      '/img/atami03.jpg'
    ],
    environment: 'city',
    experience: 'healing',
    tagline: {
      ko: '바다와 온천이 어우러진 전통 휴양지',
      ja: '海と温泉が調和する伝統的なリゾート',
      en: 'A traditional resort blending sea and onsen'
    },
    description: {
      ko: '도쿄에서 1시간 거리, 바다를 바라보며 온천을 즐길 수 있는 전통 휴양 온천지입니다. 해산물과 온천, 바다 경치가 어우러져 인기가 많습니다.',
      ja: '東京から1時間、海を眺めながら温泉を楽しめる伝統的なリゾート温泉地です。海の幸と温泉、海の景色が調和しています。',
      en: 'A traditional onsen resort just 1 hour from Tokyo, where you can enjoy hot springs with ocean views, fresh seafood, and seaside scenery.'
    },
    waterType: {
      ko: '염화물천',
      ja: '塩化物泉',
      en: 'Chloride spring'
    },
    effects: {
      ko: ['신경통', '근육통', '관절통', '피로회복', '냉증'],
      ja: ['神経痛', '筋肉痛', '関節痛', '疲労回復', '冷え性'],
      en: ['Neuralgia', 'Muscle pain', 'Joint pain', 'Fatigue recovery', 'Chilliness']
    },
    access: {
      ko: [
        '신칸센: 도쿄 → 아타미 (50분)',
        '열차: 신주쿠 → 아타미 (1시간 30분)'
      ],
      ja: [
        '新幹線: 東京 → 熱海 (50分)',
        '電車: 新宿 → 熱海 (1時間30分)'
      ],
      en: [
        'Shinkansen: Tokyo → Atami (50m)',
        'Train: Shinjuku → Atami (1h30m)'
      ]
    },
    passes: {
      ko: ['아타미 온천 공공탕 입욕권', '이즈 하코네 패스'],
      ja: ['熱海温泉公共浴場入浴券', '伊豆箱根パス'],
      en: ['Atami Onsen public bath ticket', 'Izu Hakone pass'],
      links: ['https://www.ataminews.gr.jp/']
    },
    stays: {
      ko: [
        '아타미 뉴 후지야 호텔 - 오션뷰 온천탕',
        '호텔 미카와야 - 개인 노천탕 제공 료칸',
      ],
      ja: [
        '熱海ニューフジヤホテル - オーシャンビュー温泉風呂',
        'ホテル三河屋 - 個室露天風呂付き旅館',
      ],
      en: [
        'Atami New Fujiya Hotel - ocean view onsen bath',
        'Hotel Mikawaya - ryokan with private open-air bath',
      ],
      images: [
        '/img/New Fujiya1.jpg',
        '/img/New Fujiya2.jpg',
        '/img/Mikawaya1.jpg',
        '/img/Mikawaya2.jpg',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_shizuoka_prefecture/hsp_atami_hot_spring_shizuoka/?numberOfAdults_1=2&numberOfUnits=1&sortKey=recommended'],
      hiddenDescriptions: {
        ko: [
          '오션뷰 대욕장과 최상층 노천탕을 갖춘 고급 온천 리조트로, 관내 정원 산책로와 전통 가이세키를 함께 즐길 수 있습니다.',
          '아타미 온천 중심에 위치한 클래식 료칸으로, 목조 인테리어의 대욕장·노천탕과 객실 내 프라이빗 족욕 시설을 갖추고 있습니다.'
        ],
        ja: [
          'オーシャンビューの大浴場と最上階の露天風呂を備えた高級温泉リゾートで、館内の庭園散策路と伝統的な懐石料理を楽しめます。',
          '熱海温泉中心部に位置するクラシックな旅館で、木造インテリアの大浴場・露天風呂と客室内のプライベート足湯施設を備えています。'
        ],
        en: [
          'A luxury onsen resort with an ocean view large bath and rooftop open-air bath, featuring a garden walking path and traditional kaiseki cuisine.',
          'A classic ryokan located in the heart of Atami Onsen, with a wooden interior large bath, open-air bath, and private foot bath facilities in the rooms.'
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['바닷가 산책', '공공탕 입욕', '기념품 쇼핑'],
        twoNights: ['1일차: 숙소 체크인·온천', '2일차: 아타미 성·해변 산책', '3일차: 상점가 쇼핑 후 귀가']
      },
      ja: {
        dayTrip: ['海辺散策', '公共浴場入浴', 'お土産ショッピング'],
        twoNights: ['1日目: 宿チェックイン・温泉', '2日目: 熱海城・ビーチ散策', '3日目: 商店街ショッピング後帰宅']
      },
      en: {
        dayTrip: ['Seaside walk', 'Public bath', 'Souvenir shopping'],
        twoNights: ['Day 1: Check-in and onsen', 'Day 2: Atami Castle and beach walk', 'Day 3: Shopping street and return']
      }
    },
    activities: {
      ko: ['해변 산책', '공공탕 순례', '족욕 체험'],
      ja: ['海辺散策', '公共湯巡り', '足湯体験'],
      en: ['Seaside walk', 'Public bath tour', 'Foot bath experience']
    },
    seasonHighlights: {
      ko: {
        spring: '벚꽃과 바닷가',
        summer: '해수욕과 불꽃놀이',
        autumn: '단풍과 온천',
        winter: '온천 김과 겨울 바다'
      },
      ja: {
        spring: '桜と海辺',
        summer: '海水浴と花火',
        autumn: '紅葉と温泉',
        winter: '温泉の湯気と冬の海'
      },
      en: {
        spring: 'Cherry blossoms and seaside',
        summer: 'Swimming and fireworks',
        autumn: 'Autumn leaves and onsen',
        winter: 'Onsen steam and winter sea'
      }
    },
    photoSpots: {
      ko: [
        '아타미 해변과 온천 거리',
        '아타미 성 전망',
        '불꽃놀이와 해변'
      ],
      ja: [
        '熱海の海辺と温泉街',
        '熱海城の展望',
        '花火と海辺'
      ],
      en: [
        'Atami seaside and onsen town',
        'View from Atami Castle',
        'Fireworks and seaside'
      ]
    }
  },
  {
    id: 'solaniwa',
    name: { ko: '소라니와', ja: '空庭', en: 'Solaniwa' },
    prefecture: { ko: '오사카', ja: '大阪', en: 'Osaka' },
    coords: [34.6661, 135.4505],
    tags: ['family', 'couple', 'friend'],
    thumb: '/hero/solaniwa01.jpg',
    images: [
      '/img/solaniwa01.jpg',
      '/img/solaniwa02.jpg',
      '/img/solaniwa03.webp',
      '/img/solaniwa04.webp'
    ],
    environment: 'city',
    experience: 'activity',
    tagline: {
      ko: '도심 속 천공의 온천 테마파크',
      ja: '都会の空に広がる温泉テーマパーク',
      en: 'A sky-high onsen theme park in the city'
    },
    description: {
      ko: '지상 60m 루프톱 온천과 테마형 노천탕, 유카타 체험과 다채로운 부대시설을 즐길 수 있는 대형 온천 테마파크입니다.',
      ja: '地上60mの屋上温泉、テーマ別の露天風呂、浴衣体験や多彩な施設が楽しめる大型温泉テーマパークです。',
      en: 'A large onsen theme park featuring a rooftop bath 60m above ground, themed outdoor baths, yukata rentals, and various facilities.'
    },
    waterType: {
      ko: '약알칼리성 단순천',
      ja: '弱アルカリ性単純泉',
      en: 'Mild alkaline simple spring'
    },
    effects: {
      ko: ['피로회복', '피부미용', '냉증', '근육통'],
      ja: ['疲労回復', '美肌', '冷え性', '筋肉痛'],
      en: ['Fatigue recovery', 'Skin care', 'Chilliness', 'Muscle pain']
    },
    access: {
      ko: [
        '전철: 오사카역 → 벤텐초역 (15분) → 도보 3분'
      ],
      ja: [
        '電車: 大阪駅 → 弁天町駅 (15分) → 徒歩3分'
      ],
      en: [
        'Train: Osaka Station → Bentencho Station (15m) → walk 3m'
      ]
    },
    passes: {
      ko: ['소라니와 온천 입장권'],
      ja: ['空庭温泉入場券'],
      en: ['Solaniwa Onsen admission ticket'],
      links: ['https://www.solaniwa.com/']
    },
    stays: {
      ko: [
        'ART HOTEL Osaka Bay Tower - 도보 3분, 고층 오션뷰와 연계 할인 제공',
        'The Singulari Hotel & Skyspa at USJ - USJ 인근, 스카이스파와 온천 연계 인기',
      ],
      ja: [
        'ART HOTEL Osaka Bay Tower - 徒歩3分、高層オーシャンビューとの連携割引を提供',
        'The Singulari Hotel & Skyspa at USJ - USJ近隣、スカイスパと温泉連携人気',
      ],
      en: [
        'ART HOTEL Osaka Bay Tower - 3-minute walk, discount offered in connection with high-rise ocean views',
        'The Singulari Hotel & Skyspa at USJ - Popularity of Sky Spa and Hot Springs near USJ',
      ],
      images: [
        '/img/ART HOTEL1.jpg',
        '/img/ART HOTEL2.jpg',
        '/img/Singulari1.webp',
        '/img/Singulari2.webp',
        '/img/Singulari3.avif',
      ],
      links: ['https://travel.rakuten.com/kor/ko-kr/hotel_list/cnt_japan/sub_osaka/hsp_solaniwa_hot_spring/?numberOfAdults_1=2&numberOfUnits=1'],
      hiddenDescriptions: {
        ko: [
          '오사카 베이 지역의 현대적 디자인 호텔로, 객실마다 아트워크가 배치되어 있으며 스파·피트니스 시설과 도심 전망 노천탕을 제공합니다.',
          '유니버설 스튜디오 재팬 바로 앞에 위치한 럭셔리 호텔로, 최상층 스카이스파와 테마파크 전경이 펼쳐지는 이그제큐티브 객실이 매력적입니다.'
        ],
        ja: [
          '大阪ベイエリアのモダンデザインホテルで、客室ごとにアートワークが配置され、スパ・フィットネス施設と都会の景色を望む露天風呂を提供します。',
          'ユニバーサルスタジオジャパンのすぐ前に位置するラグジュアリーホテルで、最上階のスカイスパとテーマパークの景色が広がるエグゼクティブルームが魅力的です。'
        ],
        en: [
          'A modern design hotel in the Osaka Bay area, featuring artwork in each room, spa and fitness facilities, and an outdoor bath with city views.',
          'A luxury hotel located right in front of Universal Studios Japan, featuring a sky spa on the top floor and executive rooms with views of the theme park.'
        ],
      },
    },
    itinerary: {
      ko: {
        dayTrip: ['루프톱 온천 입욕', '유카타 체험', '쇼핑·음식']
      },
      ja: {
        dayTrip: ['屋上温泉入浴', '浴衣体験', 'ショッピング・グルメ']
      },
      en: {
        dayTrip: ['Rooftop onsen bath', 'Yukata experience', 'Shopping and dining']
      }
    },
    activities: {
      ko: ['루프톱 온천', '유카타 체험', '암반욕·마사지'],
      ja: ['屋上温泉', '浴衣体験', '岩盤浴・マッサージ'],
      en: ['Rooftop onsen', 'Yukata experience', 'Stone sauna and massage']
    },
    seasonHighlights: {
      ko: {
        spring: '봄꽃 테마 장식과 온천',
        summer: '여름 불꽃 테마 이벤트',
        autumn: '단풍 장식과 온천',
        winter: '루프톱 설경 연출'
      },
      ja: {
        spring: '春の花飾りと温泉',
        summer: '夏の花火テーマイベント',
        autumn: '紅葉の装飾と温泉',
        winter: '屋上の雪景色演出'
      },
      en: {
        spring: 'Spring flower decorations and onsen',
        summer: 'Summer fireworks themed events',
        autumn: 'Autumn leaves decorations and onsen',
        winter: 'Rooftop snowy scenery'
      }
    },
    photoSpots: {
      ko: [
        '루프톱 온천 전경',
        '유카타 체험 구역',
        '테마형 노천탕'
      ],
      ja: [
        '屋上温泉の全景',
        '浴衣体験エリア',
        'テーマ露天風呂'
      ],
      en: [
        'Rooftop onsen view',
        'Yukata experience area',
        'Themed outdoor bath'
      ]
    }
  }
];
