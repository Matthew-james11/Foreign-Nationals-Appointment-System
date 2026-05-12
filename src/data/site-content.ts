import type { LocaleSiteContent, MenuCategory, MenuItem } from "@/lib/types";
import type { Locale } from "@/lib/constants";

const heroVideo =
  "https://cdn.coverr.co/videos/coverr-cheese-melting-over-hot-food-1560845156626?download=1080p";

export const heroMedia = {
  videoUrl: heroVideo,
  posterUrl:
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80",
};

export const siteContent: Record<Locale, LocaleSiteContent> = {
  en: {
    settings: {
      siteName: "Oh!MeaL Hongdae",
      metaTitle: "Oh!MeaL Hongdae | Sizzling comfort dining in Seoul",
      metaDescription:
        "A warm Hongdae restaurant for dates, gatherings, and comforting signature plates just minutes from Exit 4 and Exit 8.",
      ogDescription:
        "Book a table at Oh!MeaL Hongdae for sizzling cheese cutlet, steak, risotto, and a warm, design-led dining atmosphere.",
      reservationPolicy:
        "A small deposit secures your table and is applied to the final bill. Cancellations can be managed by email.",
    },
    hero: {
      eyebrow: "Daily comfort with a theatrical sizzle",
      headline: "A warm table waiting under the steam and sparkle of Hongdae.",
      body:
        "Oh!MeaL Hongdae pairs crackling cheese cutlet, generous comfort plates, and a wood-toned hideaway made for dates, reunions, and celebratory dinners.",
      primaryCta: { href: "/reservation", label: "Reserve now" },
      secondaryCta: { href: "/directions", label: "See directions" },
      ambientLabel: "Signature hero footage placeholder. Replace with real kitchen sizzle video before launch.",
    },
    highlights: [
      {
        title: "Minutes from Hongik Univ. Station",
        description:
          "Quick walking routes from Exit 8 and Exit 4, built for travelers browsing on the go.",
      },
      {
        title: "Gathering-ready seating",
        description:
          "Built-in occasion notes help the team prepare for proposals, group dinners, fandom meetups, and hosted meals.",
      },
      {
        title: "Global booking flow",
        description:
          "Five languages, international phone codes, deposit checkout, and automated confirmation emails.",
      },
    ],
    menuIntro: {
      title: "Signature plates with a little ceremony",
      description:
        "From molten cheese cutlet to creamy risotto, every dish is framed like a small celebration worth sharing.",
    },
    occasionIntro: {
      title: "Made for moments that deserve a better table",
      description:
        "Curated sections highlight hosted dinners, proposal nights, team meals, and fan gatherings with space planning in mind.",
    },
    nearbyIntro: {
      title: "A natural stop on your Hongdae day",
      description:
        "Position the meal between shopping, strolling, and date spots so Oh!MeaL becomes part of the full neighborhood story.",
    },
    directionsIntro: {
      title: "Two exits, one easy arrival",
      description:
        "Animated step guidance and external map links make it easy for visitors to reach the restaurant without a Korean number.",
    },
    reviews: [
      {
        platform: "Google Maps",
        rating: "4.7 / 5",
        quote: "Warm lighting, generous portions, and the cheese cutlet really steals the show.",
        reviewer: "Sofia M.",
      },
      {
        platform: "TripAdvisor",
        rating: "4.5 / 5",
        quote: "Ideal for travelers who want a cozy Hongdae dinner without guessing the menu.",
        reviewer: "Jason T.",
      },
      {
        platform: "Google Maps",
        rating: "4.8 / 5",
        quote: "The steak platter and risotto made our group dinner feel special but easy.",
        reviewer: "Hina K.",
      },
    ],
    menuCategories: [
      {
        slug: "signature-sizzle",
        title: "Signature Sizzle",
        description: "The dishes that arrive with sound, steam, and immediate camera appeal.",
        items: [
          {
            slug: "cheese-cutlet",
            name: "Sizzling Cheese Pork Cutlet",
            description:
              "Golden pork cutlet topped with bubbling cheese sauce and served on a hot iron plate.",
            image:
              "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80",
            category: "Signature Sizzle",
            basePriceUsd: 18,
            signatureNote: "The signature table-side sizzle moment.",
            ingredients: ["Pork", "Mozzarella", "Demi-glace", "Herb potatoes"],
            allergenNote: "Contains dairy and gluten.",
            bestFor: ["First-time visitors", "Date night", "Social content moments"],
          },
          {
            slug: "iron-plate-steak",
            name: "Hot Iron Steak Plate",
            description:
              "Tender beef steak with roasted vegetables and garlic butter sauce served on a sizzling skillet.",
            image:
              "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
            category: "Signature Sizzle",
            basePriceUsd: 27,
            signatureNote: "A crowd-pleasing centerpiece for hosted dinners.",
            ingredients: ["Beef", "Butter", "Seasonal vegetables", "Garlic"],
            allergenNote: "Contains dairy.",
            bestFor: ["Hosted meals", "Celebrations", "Group sharing"],
          },
        ],
      },
      {
        slug: "comfort-rice",
        title: "Comfort Rice",
        description: "Creamy and rich plates designed for slow, cozy dinners.",
        items: [
          {
            slug: "mushroom-risotto",
            name: "Truffle Mushroom Risotto",
            description:
              "Creamy Italian-style risotto finished with mushrooms, parmesan, and a truffle aroma.",
            image:
              "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1200&q=80",
            category: "Comfort Rice",
            basePriceUsd: 19,
            signatureNote: "Soft, aromatic, and deeply comforting.",
            ingredients: ["Arborio rice", "Mushroom", "Parmesan", "Truffle oil"],
            allergenNote: "Contains dairy.",
            bestFor: ["Solo comfort meals", "Couples", "Warm rainy days"],
          },
          {
            slug: "kimchi-cream-rice",
            name: "Kimchi Cream Baked Rice",
            description:
              "Savory baked rice with kimchi cream, mozzarella, and a balanced spicy finish.",
            image:
              "https://images.unsplash.com/photo-1516684669134-de6f7c473a2a?auto=format&fit=crop&w=1200&q=80",
            category: "Comfort Rice",
            basePriceUsd: 18,
            signatureNote: "A Korean-meets-comfort favorite for groups.",
            ingredients: ["Rice", "Kimchi", "Cream", "Mozzarella"],
            allergenNote: "Contains dairy.",
            bestFor: ["Local flavor seekers", "Friends", "Late lunch"],
          },
        ],
      },
      {
        slug: "pasta",
        title: "Pasta & Plates",
        description: "Balanced plates for guests who want elegance without heaviness.",
        items: [
          {
            slug: "rose-pasta",
            name: "Rose Cream Pasta",
            description:
              "A silky rose sauce pasta with smoked bacon, cherry tomatoes, and parmesan.",
            image:
              "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?auto=format&fit=crop&w=1200&q=80",
            category: "Pasta & Plates",
            basePriceUsd: 20,
            signatureNote: "The easy recommendation for mixed groups.",
            ingredients: ["Pasta", "Cream", "Tomato", "Bacon"],
            allergenNote: "Contains dairy and gluten.",
            bestFor: ["Group dinners", "Comfort food lovers", "Balanced orders"],
          },
          {
            slug: "garlic-seafood-pasta",
            name: "Garlic Seafood Oil Pasta",
            description:
              "Lighter garlic oil pasta with shrimp, squid, fresh herbs, and citrus lift.",
            image:
              "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=80",
            category: "Pasta & Plates",
            basePriceUsd: 22,
            signatureNote: "Bright and ideal beside heavier signature dishes.",
            ingredients: ["Pasta", "Shrimp", "Squid", "Garlic", "Herbs"],
            allergenNote: "Contains shellfish and gluten.",
            bestFor: ["Shared tables", "Seafood lovers", "Lunch dates"],
          },
        ],
      },
      {
        slug: "drinks-dessert",
        title: "Drinks & Finish",
        description: "A relaxed final course for conversations that stretch longer.",
        items: [
          {
            slug: "peach-ade",
            name: "White Peach Ade",
            description:
              "Sparkling white peach soda served icy cold to brighten rich mains.",
            image:
              "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=80",
            category: "Drinks & Finish",
            basePriceUsd: 7,
            signatureNote: "Fresh, floral, and photogenic.",
            ingredients: ["White peach", "Sparkling water", "Mint"],
            allergenNote: "No common allergens.",
            bestFor: ["Refreshing pairings", "Afternoon dates", "Shared orders"],
          },
          {
            slug: "burnt-cheesecake",
            name: "Burnt Cheesecake",
            description:
              "Creamy burnt cheesecake with vanilla cream, ideal for a celebratory close.",
            image:
              "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1200&q=80",
            category: "Drinks & Finish",
            basePriceUsd: 9,
            signatureNote: "Soft finish for proposal and celebration bookings.",
            ingredients: ["Cream cheese", "Egg", "Vanilla"],
            allergenNote: "Contains dairy, egg, and gluten traces.",
            bestFor: ["Proposal nights", "Dessert tables", "Celebrations"],
          },
        ],
      },
    ],
    occasions: [
      {
        slug: "group-dinner",
        title: "Hosted Group Dinner",
        description:
          "Use the notes field to request layout support, pacing between dishes, and a balanced sharing menu for visiting friends or business guests.",
        highlights: ["Flexible table grouping", "Signature sharing plates", "English-friendly reservation flow"],
      },
      {
        slug: "proposal-night",
        title: "Proposal or Anniversary Night",
        description:
          "Reserve a warm-toned corner, add dessert timing notes, and create a quieter rhythm for the table.",
        highlights: ["Dessert timing support", "Ambience-first seating", "Easy note field for surprises"],
      },
      {
        slug: "fan-meetup",
        title: "Fandom Meetup",
        description:
          "Plan a comfortable table for photo card exchanges, offline meetups, or birthday events near Hongdae shopping routes.",
        highlights: ["Hongdae-friendly location", "Easy access from station", "Shareable menu picks"],
      },
      {
        slug: "team-celebration",
        title: "Team Celebration",
        description:
          "From creator teams to casual company dinners, the mix of steak plates and pasta keeps large groups easy to serve.",
        highlights: ["Business-friendly notes", "Comfort menu spread", "Deposit protection for busy evenings"],
      },
    ],
    nearbySpots: [
      {
        slug: "ak-plaza",
        name: "AK Plaza Hongdae",
        walkTime: "6 min walk",
        description:
          "A practical shopping stop for fashion, pop-up browsing, and early meetup points before dinner.",
        pairingTip: "Perfect to visit before an early evening reservation.",
      },
      {
        slug: "gyeongui-line",
        name: "Gyeongui Line Forest Park",
        walkTime: "8 min walk",
        description:
          "A calm stroll corridor for dates, coffee walks, and post-meal photos around the neighborhood.",
        pairingTip: "Best paired with sunset reservations and dessert after the walk.",
      },
      {
        slug: "musinsa",
        name: "Musinsa Store Hongdae",
        walkTime: "7 min walk",
        description:
          "A high-energy fashion stop that makes Oh!MeaL a natural dinner break on a shopping-heavy itinerary.",
        pairingTip: "Ideal for travelers planning a full Hongdae shopping day.",
      },
    ],
    routeGuides: [
      {
        exit: "Hongik Univ. Station Exit 8",
        duration: "4 minutes",
        summary: "The most direct route for first-time visitors coming from the airport line or main station hall.",
        mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+8+to+Oh!MeaL+Hongdae",
        steps: [
          { title: "Exit onto the main boulevard", detail: "Turn right after coming up from Exit 8 and follow the main flow toward the Hongdae shopping street." },
          { title: "Pass the corner convenience store", detail: "Keep the convenience store on your right and continue straight until the second side street." },
          { title: "Turn into Wausan-ro 21-gil", detail: "Walk into the quieter side lane with wood-front restaurants and cafes." },
          { title: "Look for the warm wood facade", detail: "Oh!MeaL sits downstairs with a softly lit entry and signage near the stairwell." },
        ],
      },
      {
        exit: "Hongik Univ. Station Exit 4",
        duration: "5 minutes",
        summary: "A friendly route for guests already coming from AK Plaza or the west side of Hongdae.",
        mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+4+to+Oh!MeaL+Hongdae",
        steps: [
          { title: "Head toward the busy retail stretch", detail: "Walk out from Exit 4 and move toward the main retail zone leading into Hongdae." },
          { title: "Cross at the first large intersection", detail: "Use the crosswalk toward the side with fashion stores and continue straight." },
          { title: "Take the lane beside the dessert cafe", detail: "Enter the lane just before the dessert cafe cluster to avoid the crowded main street." },
          { title: "Arrive at Oh!MeaL", detail: "The entrance is on the lower level with a calm, intimate lobby feel." },
        ],
      },
    ],
    story: {
      intro:
        "Oh!MeaL Hongdae was imagined as the kind of place travelers remember not only for flavor, but for how gently the evening unfolded.",
      sections: [
        {
          title: "Warmth you can feel right away",
          description:
            "White walls, wood grain, soft amber light, and carefully spaced tables keep the room calm even during Hongdae’s busiest hours.",
        },
        {
          title: "Comfort food with a little drama",
          description:
            "The menu is built around sizzling finishes, creamy textures, and generous plates that make casual dinners feel celebratory.",
        },
        {
          title: "Designed for international guests",
          description:
            "Multilingual copy, easy routing, and deposit-based booking remove friction for travelers without local phone numbers.",
        },
      ],
      faqs: [
        {
          question: "Do I need a Korean phone number to reserve?",
          answer: "No. Email plus an international phone number is enough for booking.",
        },
        {
          question: "How does the deposit work?",
          answer: "The deposit secures the table and can be applied to your final bill depending on house policy.",
        },
        {
          question: "Can I request a celebration setup?",
          answer: "Yes. Use the occasion and notes fields to request proposal, birthday, or hosted dinner support.",
        },
      ],
    },
    seo: {
      home: {
        title: "Oh!MeaL Hongdae | Hongdae restaurant for dates and gatherings",
        description:
          "Reserve a warm Hongdae dinner with sizzling cheese cutlet, steak plates, and multilingual booking.",
        keywords: ["Hongdae restaurant", "Hongdae food", "Seoul date restaurant", "Hongdae dinner"],
      },
      menu: {
        title: "Menu | Oh!MeaL Hongdae signature dishes",
        description: "Explore steak, cheese cutlet, risotto, pasta, drinks, and dessert at Oh!MeaL Hongdae.",
        keywords: ["Hongdae menu", "cheese cutlet Seoul", "Hongdae steak", "risotto Hongdae"],
      },
      reservation: {
        title: "Reservation | Oh!MeaL Hongdae",
        description: "Check live availability, pay a small deposit, and confirm your Hongdae reservation online.",
        keywords: ["Hongdae reservation", "Seoul restaurant booking", "Hongdae dinner reservation"],
      },
      occasions: {
        title: "Gatherings | Oh!MeaL Hongdae",
        description: "Plan proposals, group dinners, meetups, and hosted evenings at Oh!MeaL Hongdae.",
        keywords: ["Hongdae proposal restaurant", "Hongdae group dinner", "Hongdae meetup dinner"],
      },
      nearby: {
        title: "Hongdae Picks | Oh!MeaL Hongdae",
        description: "Pair your meal with AK Plaza, Gyeongui Line Forest Park, and Musinsa on a Hongdae day out.",
        keywords: ["Hongdae itinerary", "AK Plaza Hongdae food", "Hongdae date course"],
      },
      directions: {
        title: "Directions | Oh!MeaL Hongdae",
        description: "Easy walking routes from Hongik Univ. Station Exit 8 and Exit 4 to Oh!MeaL Hongdae.",
        keywords: ["Oh!MeaL Hongdae directions", "Hongik University station restaurant", "Hongdae exit 8 food"],
      },
      story: {
        title: "Story & FAQ | Oh!MeaL Hongdae",
        description: "Read the brand story, booking answers, and travel-friendly dining information for Oh!MeaL Hongdae.",
        keywords: ["Oh!MeaL Hongdae FAQ", "Hongdae restaurant story", "Seoul traveler restaurant info"],
      },
    },
  },
  ko: {
    settings: {
      siteName: "오!밀 홍대",
      metaTitle: "오!밀 홍대 | 홍대의 따뜻한 철판 다이닝",
      metaDescription:
        "홍대입구역 4번, 8번 출구에서 가까운 데이트·모임 맞춤형 레스토랑 오!밀 홍대.",
      ogDescription:
        "치즈 돈카츠, 스테이크, 리소토와 함께 따뜻한 무드의 홍대 다이닝을 예약해보세요.",
      reservationPolicy:
        "소액 보증금으로 예약이 확정되며 식사 결제 시 차감됩니다. 취소 및 변경은 이메일로 안내됩니다.",
    },
    hero: {
      eyebrow: "일상 속 작은 축하를 만드는 지글거림",
      headline: "홍대의 바쁜 하루 끝에, 따뜻하게 맞이하는 한 끼.",
      body:
        "오!밀 홍대는 철판 치즈 돈카츠와 스테이크, 포근한 우드 톤 공간으로 데이트와 모임, 특별한 저녁을 더 편안하게 완성합니다.",
      primaryCta: { href: "/reservation", label: "지금 예약하기" },
      secondaryCta: { href: "/directions", label: "오시는 길 보기" },
      ambientLabel: "오픈 전 실제 시즐 영상으로 교체할 히어로 비디오 자리입니다.",
    },
    highlights: [
      {
        title: "홍대입구역에서 빠른 도보 동선",
        description: "4번, 8번 출구 기준 이동 경로를 모바일에 맞춰 직관적으로 안내합니다.",
      },
      {
        title: "모임에 최적화된 예약 메모",
        description: "청혼, 단체 식사, 오프라인 모임 등 상황별 준비 요청을 예약 단계에서 전달할 수 있습니다.",
      },
      {
        title: "외국인도 쉬운 글로벌 예약",
        description: "5개 언어, 국제 전화번호, 보증금 결제, 자동 확인 메일을 지원합니다.",
      },
    ],
    menuIntro: {
      title: "작은 감탄이 남는 시그니처 메뉴",
      description:
        "지글거리는 치즈 돈카츠부터 부드러운 리소토까지, 한 접시 한 접시를 작은 축하처럼 구성했습니다.",
    },
    occasionIntro: {
      title: "중요한 자리를 더 따뜻하게",
      description:
        "대접 식사, 청혼, 팬 모임, 팀 회식처럼 분위기가 중요한 순간을 위해 장면별로 안내합니다.",
    },
    nearbyIntro: {
      title: "홍대 하루 코스 안에 자연스럽게 스며드는 식사",
      description:
        "쇼핑과 산책, 데이트 동선 사이에 오!밀 홍대를 넣어 동네 경험 전체를 완성합니다.",
    },
    directionsIntro: {
      title: "두 개의 출구, 하나의 쉬운 도착",
      description:
        "애니메이션 스텝 안내와 외부 지도 링크로 처음 오는 손님도 부담 없이 찾을 수 있습니다.",
    },
    reviews: [
      {
        platform: "Google Maps",
        rating: "4.7 / 5",
        quote: "조명이 따뜻하고 치즈 돈카츠가 정말 시그니처답게 인상적이었어요.",
        reviewer: "Sofia M.",
      },
      {
        platform: "TripAdvisor",
        rating: "4.5 / 5",
        quote: "메뉴 고민 없이 편하게 즐기기 좋은 홍대 저녁 코스였습니다.",
        reviewer: "Jason T.",
      },
      {
        platform: "Google Maps",
        rating: "4.8 / 5",
        quote: "스테이크와 리소토 덕분에 단체 식사가 훨씬 분위기 있게 느껴졌습니다.",
        reviewer: "Hina K.",
      },
    ],
    menuCategories: [],
    occasions: [],
    nearbySpots: [],
    routeGuides: [],
    story: {
      intro: "오!밀 홍대는 맛뿐 아니라 저녁의 온도까지 기억에 남는 공간을 목표로 만들어졌습니다.",
      sections: [
        {
          title: "들어서는 순간 느껴지는 따뜻함",
          description:
            "화이트와 우드, 부드러운 조명, 적절한 테이블 간격이 홍대의 분주함 속에서도 차분한 무드를 만듭니다.",
        },
        {
          title: "드라마가 있는 컴포트 푸드",
          description:
            "철판 마무리, 크리미한 질감, 넉넉한 양으로 평범한 식사도 기분 좋은 이벤트처럼 완성합니다.",
        },
        {
          title: "외국인 손님까지 고려한 설계",
          description:
            "다국어 카피, 쉬운 길찾기, 보증금 예약으로 한국 번호가 없는 손님도 편하게 이용할 수 있습니다.",
        },
      ],
      faqs: [
        {
          question: "한국 휴대폰 번호가 없어도 예약할 수 있나요?",
          answer: "네. 이메일과 해외 전화번호만으로 예약할 수 있습니다.",
        },
        {
          question: "보증금은 어떻게 적용되나요?",
          answer: "보증금은 예약 확정용이며 매장 정책에 따라 최종 결제 시 차감됩니다.",
        },
        {
          question: "기념일 연출 요청이 가능한가요?",
          answer: "가능합니다. 예약 시 방문 목적과 요청 사항에 남겨주세요.",
        },
      ],
    },
    seo: {
      home: {
        title: "오!밀 홍대 | 홍대 데이트와 모임을 위한 레스토랑",
        description: "철판 치즈 돈카츠와 스테이크, 다국어 예약을 지원하는 홍대 레스토랑 오!밀 홍대.",
        keywords: ["홍대 맛집", "홍대 레스토랑", "홍대 데이트 맛집", "홍대 저녁"],
      },
      menu: {
        title: "메뉴 | 오!밀 홍대",
        description: "스테이크, 치즈 돈카츠, 리소토, 파스타, 디저트를 오!밀 홍대에서 만나보세요.",
        keywords: ["홍대 메뉴", "치즈 돈카츠", "홍대 스테이크", "홍대 리소토"],
      },
      reservation: {
        title: "예약 | 오!밀 홍대",
        description: "실시간 가능 시간 조회와 보증금 결제로 홍대 예약을 간편하게 확정하세요.",
        keywords: ["홍대 예약", "홍대 레스토랑 예약", "홍대 저녁 예약"],
      },
      occasions: {
        title: "모임 제안 | 오!밀 홍대",
        description: "청혼, 단체 식사, 팬 모임, 회식 등 특별한 자리를 위한 공간 안내.",
        keywords: ["홍대 청혼 식당", "홍대 단체 모임", "홍대 회식"],
      },
      nearby: {
        title: "홍대 코스 | 오!밀 홍대",
        description: "AK플라자, 경의선숲길, 무신사와 함께 즐기는 홍대 하루 코스.",
        keywords: ["홍대 데이트 코스", "AK플라자 맛집", "홍대 코스 추천"],
      },
      directions: {
        title: "오시는 길 | 오!밀 홍대",
        description: "홍대입구역 8번, 4번 출구에서 오!밀 홍대까지 빠르게 찾아오는 방법.",
        keywords: ["오밀 홍대 위치", "홍대입구역 맛집", "홍대 출구 동선"],
      },
      story: {
        title: "브랜드 스토리 | 오!밀 홍대",
        description: "오!밀 홍대의 공간 철학과 예약 안내, 자주 묻는 질문을 확인해보세요.",
        keywords: ["오밀 홍대 FAQ", "홍대 레스토랑 소개", "홍대 식당 정보"],
      },
    },
  },
  ja: {
    settings: {
      siteName: "Oh!MeaL 弘大",
      metaTitle: "Oh!MeaL 弘大 | あたたかな鉄板ダイニング",
      metaDescription:
        "弘大入口駅4番出口・8番出口から近い、デートや集まりにぴったりのレストラン。",
      ogDescription:
        "チーズカツ、ステーキ、リゾットを楽しめる、あたたかな雰囲気の弘大ダイニング。",
      reservationPolicy:
        "少額デポジットでお席を確保します。デポジットは会計時に充当されます。",
    },
    hero: {
      eyebrow: "何気ない一日を少し特別にするシズル感",
      headline: "湯気と灯りに包まれる、弘大のやさしい一皿。",
      body:
        "Oh!MeaL 弘大は、チーズカツやステーキのライブ感と、木の温もりを感じる空間で、デートや再会の夜を心地よく整えます。",
      primaryCta: { href: "/reservation", label: "予約する" },
      secondaryCta: { href: "/directions", label: "アクセスを見る" },
      ambientLabel: "公開前に実写のシズル動画へ差し替える想定です。",
    },
    highlights: [
      {
        title: "駅から迷いにくい導線",
        description: "4番出口と8番出口からの徒歩ルートをスマホ向けにわかりやすく案内します。",
      },
      {
        title: "シーン別の予約メモ",
        description: "プロポーズやオフ会、会食などの要望を予約時に伝えられます。",
      },
      {
        title: "旅行者にやさしい予約体験",
        description: "5言語対応、国番号入力、デポジット決済、確認メールをまとめて提供します。",
      },
    ],
    menuIntro: {
      title: "小さな高揚感を残すシグネチャー",
      description:
        "とろけるチーズカツからやさしいリゾットまで、一皿ごとにちいさなお祝いの気分を添えます。",
    },
    occasionIntro: {
      title: "大切な予定に合わせやすい構成",
      description:
        "おもてなしの食事、記念日、ファンミーティング、チーム会食など、雰囲気重視の夜に合わせた提案です。",
    },
    nearbyIntro: {
      title: "弘大散策の流れに自然になじむ一軒",
      description:
        "買い物や散歩の途中に立ち寄りやすく、街歩き全体の満足度を高めます。",
    },
    directionsIntro: {
      title: "出口が違ってもわかりやすく",
      description:
        "アニメーション付きの案内と外部地図リンクで、初めてでも安心して到着できます。",
    },
    reviews: [
      {
        platform: "Google Maps",
        rating: "4.7 / 5",
        quote: "照明がやさしく、チーズカツの演出が旅行中の夕食を特別にしてくれました。",
        reviewer: "Sofia M.",
      },
      {
        platform: "TripAdvisor",
        rating: "4.5 / 5",
        quote: "メニューが選びやすく、初めての弘大ディナーにもおすすめです。",
        reviewer: "Jason T.",
      },
      {
        platform: "Google Maps",
        rating: "4.8 / 5",
        quote: "ステーキとリゾットがあって、グループでも注文しやすかったです。",
        reviewer: "Hina K.",
      },
    ],
    menuCategories: [],
    occasions: [],
    nearbySpots: [],
    routeGuides: [],
    story: {
      intro: "Oh!MeaL 弘大は、味だけでなく、その夜の空気感まで記憶に残る店を目指して生まれました。",
      sections: [
        {
          title: "入った瞬間に伝わるぬくもり",
          description:
            "白と木目、やわらかな灯り、ほどよい席間が、にぎやかな弘大の中でも落ち着いた空気をつくります。",
        },
        {
          title: "少しドラマのあるコンフォートフード",
          description:
            "鉄板の音、クリーミーな口当たり、満足感のあるボリュームで、気軽な食事も印象深く仕上げます。",
        },
        {
          title: "海外ゲストを前提にした導線",
          description:
            "多言語コピー、わかりやすい道案内、デポジット予約で、韓国の電話番号がなくても予約しやすくしています。",
        },
      ],
      faqs: [
        {
          question: "韓国の電話番号がなくても予約できますか？",
          answer: "はい。メールアドレスと国際電話番号で予約できます。",
        },
        {
          question: "デポジットはどう扱われますか？",
          answer: "デポジットは席の確保に使われ、店舗ポリシーに沿って会計時に充当されます。",
        },
        {
          question: "記念日の演出相談はできますか？",
          answer: "はい。予約時に利用シーンとご要望欄へご記入ください。",
        },
      ],
    },
    seo: {
      home: {
        title: "Oh!MeaL 弘大 | デートと集まりにやさしい弘大レストラン",
        description: "チーズカツ、ステーキ、多言語予約に対応した弘大レストラン。",
        keywords: ["ホンデ グルメ", "弘大 レストラン", "弘大 デート ご飯", "ソウル ディナー"],
      },
      menu: {
        title: "メニュー | Oh!MeaL 弘大",
        description: "ステーキ、チーズカツ、リゾット、パスタ、デザートをチェック。",
        keywords: ["弘大 メニュー", "チーズカツ ソウル", "弘大 ステーキ", "弘大 リゾット"],
      },
      reservation: {
        title: "予約 | Oh!MeaL 弘大",
        description: "空席確認とデポジット決済で、弘大ディナーをオンライン予約。",
        keywords: ["弘大 予約", "ソウル レストラン 予約", "弘大 ディナー 予約"],
      },
      occasions: {
        title: "利用シーン | Oh!MeaL 弘大",
        description: "プロポーズ、会食、オフ会、チームディナーに向けたご案内。",
        keywords: ["弘大 プロポーズ レストラン", "弘大 会食", "弘大 オフ会"],
      },
      nearby: {
        title: "弘大さんぽ | Oh!MeaL 弘大",
        description: "AK PLAZA、京義線森の道、MUSINSA とあわせて楽しむ弘大コース。",
        keywords: ["弘大 デートコース", "AK PLAZA ご飯", "弘大 散策"],
      },
      directions: {
        title: "アクセス | Oh!MeaL 弘大",
        description: "弘大入口駅8番出口・4番出口からのわかりやすい徒歩ルート。",
        keywords: ["Oh!MeaL 弘大 行き方", "弘大入口駅 グルメ", "弘大 8番出口"],
      },
      story: {
        title: "ストーリー・FAQ | Oh!MeaL 弘大",
        description: "ブランドストーリー、予約案内、よくある質問をまとめています。",
        keywords: ["Oh!MeaL 弘大 FAQ", "弘大 レストラン 情報", "ソウル 旅行 レストラン"],
      },
    },
  },
  "zh-cn": {
    settings: {
      siteName: "Oh!MeaL 弘大",
      metaTitle: "Oh!MeaL 弘大 | 弘大温暖系铁板餐厅",
      metaDescription:
        "从弘大入口站 4 号出口和 8 号出口步行可达，适合约会、聚会和请客的温暖系餐厅。",
      ogDescription:
        "在 Oh!MeaL 弘大预约铁板芝士炸猪排、牛排、炖饭与治愈系空间体验。",
      reservationPolicy:
        "小额订金用于锁定座位，可按门店政策在结账时抵扣。取消与改期可通过邮件处理。",
    },
    hero: {
      eyebrow: "把平凡一天变成小小庆祝的滋滋声",
      headline: "在弘大的热气与木香里，等你坐下的那一桌。",
      body:
        "Oh!MeaL 弘大用铁板芝士炸猪排、牛排与温暖木质空间，为约会、重逢和请客场景准备一顿更有记忆点的晚餐。",
      primaryCta: { href: "/reservation", label: "立即预约" },
      secondaryCta: { href: "/directions", label: "查看路线" },
      ambientLabel: "上线前请替换为真实厨房铁板滋滋影像。",
    },
    highlights: [
      {
        title: "从弘大入口站出发也很好找",
        description: "针对 4 号出口和 8 号出口提供移动端友好的步行指引。",
      },
      {
        title: "聚会型预约字段更完整",
        description: "支持填写求婚、请客、线下聚会等场景备注，方便提前安排座位。",
      },
      {
        title: "真正面向外国游客的预约流程",
        description: "5 语切换、国际区号、订金支付、自动确认邮件一次配齐。",
      },
    ],
    menuIntro: {
      title: "每一道都像小小登场秀的招牌菜",
      description:
        "从会冒热气的芝士炸猪排到柔和的意式炖饭，每一口都带着一点被认真对待的感觉。",
    },
    occasionIntro: {
      title: "把重要的见面安排得更有温度",
      description:
        "围绕请客、求婚、同好聚会、团队聚餐等场景，突出空间和预约的适配能力。",
    },
    nearbyIntro: {
      title: "弘大一日游里最顺路的一顿饭",
      description:
        "把购物、散步、拍照和用餐串成一条轻松流畅的约会动线。",
    },
    directionsIntro: {
      title: "两个出口都能轻松抵达",
      description:
        "用动画步骤和外部地图链接，让边走边看手机的游客也能放心找到门店。",
    },
    reviews: [
      {
        platform: "Google Maps",
        rating: "4.7 / 5",
        quote: "灯光很温柔，芝士炸猪排很有记忆点，特别适合旅行中的一顿正式晚餐。",
        reviewer: "Sofia M.",
      },
      {
        platform: "TripAdvisor",
        rating: "4.5 / 5",
        quote: "菜单很友好，不会因为看不懂而犹豫，适合第一次来弘大吃饭。",
        reviewer: "Jason T.",
      },
      {
        platform: "Google Maps",
        rating: "4.8 / 5",
        quote: "牛排和炖饭很适合多人分着点，请客也不会显得随便。",
        reviewer: "Hina K.",
      },
    ],
    menuCategories: [],
    occasions: [],
    nearbySpots: [],
    routeGuides: [],
    story: {
      intro: "Oh!MeaL 弘大想做的，不只是让人记住味道，也让人记住那晚被温柔接待的感觉。",
      sections: [
        {
          title: "一进门就能感到治愈的空间",
          description:
            "白色墙面、木质纹理、柔和灯光和有呼吸感的桌距，让弘大的热闹在门后慢下来。",
        },
        {
          title: "带一点戏剧感的疗愈系餐点",
          description:
            "铁板上桌的声音、奶香浓郁的口感和大方的份量，让普通晚餐也有了小小仪式感。",
        },
        {
          title: "从一开始就把海外游客考虑进去",
          description:
            "多语言文案、简单路线和订金预约流程，让没有韩国手机号的游客也能放心订位。",
        },
      ],
      faqs: [
        {
          question: "没有韩国手机号也可以预约吗？",
          answer: "可以。填写邮箱和国际手机号即可完成预约。",
        },
        {
          question: "订金会怎么处理？",
          answer: "订金用于锁定座位，并可按门店政策在最终结账时抵扣。",
        },
        {
          question: "可以提前备注求婚或庆生布置吗？",
          answer: "可以，请在预约表单的场景和备注栏中写明。",
        },
      ],
    },
    seo: {
      home: {
        title: "Oh!MeaL 弘大 | 适合约会与聚会的弘大餐厅",
        description: "提供铁板芝士炸猪排、牛排和多语言预约体验的弘大温暖系餐厅。",
        keywords: ["弘大美食", "弘大餐厅", "弘大约会餐厅", "首尔晚餐推荐"],
      },
      menu: {
        title: "菜单 | Oh!MeaL 弘大",
        description: "查看牛排、芝士炸猪排、炖饭、意面、甜点与饮品。",
        keywords: ["弘大菜单", "芝士炸猪排", "弘大牛排", "弘大炖饭"],
      },
      reservation: {
        title: "预约 | Oh!MeaL 弘大",
        description: "查询实时可订时段并在线支付订金，轻松完成弘大订位。",
        keywords: ["弘大预约", "首尔餐厅预约", "弘大晚餐预订"],
      },
      occasions: {
        title: "聚会场景 | Oh!MeaL 弘大",
        description: "求婚、请客、线下聚会、团队聚餐等特别场景的用餐建议。",
        keywords: ["弘大求婚餐厅", "弘大请客", "弘大聚会"],
      },
      nearby: {
        title: "弘大周边游 | Oh!MeaL 弘大",
        description: "把 AK Plaza、经义线林荫道、Musinsa 与 Oh!MeaL 串成一条弘大路线。",
        keywords: ["弘大一日游", "AK Plaza 美食", "弘大约会路线"],
      },
      directions: {
        title: "路线导航 | Oh!MeaL 弘大",
        description: "从弘大入口站 8 号出口与 4 号出口前往 Oh!MeaL 弘大的步行指引。",
        keywords: ["OhMeal 弘大路线", "弘大入口站美食", "弘大 8号出口"],
      },
      story: {
        title: "品牌故事与 FAQ | Oh!MeaL 弘大",
        description: "了解品牌理念、预约说明和常见问题。",
        keywords: ["OhMeal 弘大 FAQ", "弘大餐厅介绍", "首尔游客餐厅"],
      },
    },
  },
  "zh-tw": {
    settings: {
      siteName: "Oh!MeaL 弘大",
      metaTitle: "Oh!MeaL 弘大 | 弘大溫暖系鐵板餐廳",
      metaDescription:
        "從弘大入口站 4 號出口與 8 號出口步行可達，適合約會、聚會與請客的溫暖系餐廳。",
      ogDescription:
        "在 Oh!MeaL 弘大預約鐵板起司炸豬排、牛排、燉飯與療癒系空間體驗。",
      reservationPolicy:
        "小額訂金用於保留座位，可依店內政策於結帳時折抵。取消與改期可透過電子郵件處理。",
    },
    hero: {
      eyebrow: "把日常變成小小慶祝的滋滋聲",
      headline: "在弘大的熱氣與木質香氣裡，留一桌給你。",
      body:
        "Oh!MeaL 弘大用鐵板起司炸豬排、牛排與溫暖木質空間，為約會、重逢與請客準備更有記憶點的晚餐。",
      primaryCta: { href: "/reservation", label: "立即預約" },
      secondaryCta: { href: "/directions", label: "查看路線" },
      ambientLabel: "正式上線前請替換為真實鐵板滋滋影片。",
    },
    highlights: [
      {
        title: "從弘大入口站出發也很好找",
        description: "針對 4 號出口與 8 號出口提供適合手機查看的步行導引。",
      },
      {
        title: "聚會型預約欄位更完整",
        description: "支援填寫求婚、請客、線下聚會等情境備註，方便提前安排。",
      },
      {
        title: "真正對海外旅客友善的預約流程",
        description: "5 語切換、國際區號、訂金付款與自動確認郵件一次到位。",
      },
    ],
    menuIntro: {
      title: "每一道都像小小登場秀的招牌菜",
      description:
        "從冒著熱氣的起司炸豬排到柔和的義式燉飯，每一口都帶著被用心對待的溫度。",
    },
    occasionIntro: {
      title: "把重要的相聚安排得更有溫度",
      description:
        "圍繞請客、求婚、同好聚會、團隊聚餐等情境，強調空間與預約體驗的適配性。",
    },
    nearbyIntro: {
      title: "弘大一日遊裡最順路的一餐",
      description:
        "把逛街、散步、拍照與吃飯串成一條自然順暢的約會動線。",
    },
    directionsIntro: {
      title: "兩個出口都能輕鬆抵達",
      description:
        "用動畫步驟與外部地圖連結，讓邊走邊看手機的旅客也能放心找到門店。",
    },
    reviews: [
      {
        platform: "Google Maps",
        rating: "4.7 / 5",
        quote: "燈光很溫柔，起司炸豬排非常有記憶點，適合旅程中的正式晚餐。",
        reviewer: "Sofia M.",
      },
      {
        platform: "TripAdvisor",
        rating: "4.5 / 5",
        quote: "菜單很好懂，不會因為語言問題而猶豫，很適合第一次來弘大用餐。",
        reviewer: "Jason T.",
      },
      {
        platform: "Google Maps",
        rating: "4.8 / 5",
        quote: "牛排和燉飯很適合多人一起點，請客也很有面子。",
        reviewer: "Hina K.",
      },
    ],
    menuCategories: [],
    occasions: [],
    nearbySpots: [],
    routeGuides: [],
    story: {
      intro: "Oh!MeaL 弘大想做的，不只是讓人記住味道，也讓人記住那晚被溫柔招待的感覺。",
      sections: [
        {
          title: "一進門就能感到療癒的空間",
          description:
            "白色牆面、木質紋理、柔和燈光與舒服桌距，讓弘大的熱鬧在門後慢下來。",
        },
        {
          title: "帶一點戲劇感的療癒系餐點",
          description:
            "鐵板上桌的聲音、奶香濃郁的口感與大方份量，讓平凡晚餐也有了小小儀式感。",
        },
        {
          title: "從一開始就把海外旅客放進設計裡",
          description:
            "多語文案、簡單路線與訂金預約流程，讓沒有韓國手機號碼的旅客也能安心訂位。",
        },
      ],
      faqs: [
        {
          question: "沒有韓國手機號碼也可以預約嗎？",
          answer: "可以。填寫電子郵件與國際手機號碼即可完成預約。",
        },
        {
          question: "訂金會怎麼處理？",
          answer: "訂金用於保留座位，並可依店內政策於最終結帳時折抵。",
        },
        {
          question: "可以提前備註求婚或慶生安排嗎？",
          answer: "可以，請在預約表單的情境與備註欄位中說明。",
        },
      ],
    },
    seo: {
      home: {
        title: "Oh!MeaL 弘大 | 適合約會與聚會的弘大餐廳",
        description: "提供鐵板起司炸豬排、牛排與多語預約體驗的弘大溫暖系餐廳。",
        keywords: ["弘大美食", "弘大餐廳", "弘大約會餐廳", "首爾晚餐推薦"],
      },
      menu: {
        title: "菜單 | Oh!MeaL 弘大",
        description: "查看牛排、起司炸豬排、燉飯、義大利麵、甜點與飲品。",
        keywords: ["弘大菜單", "起司炸豬排", "弘大牛排", "弘大燉飯"],
      },
      reservation: {
        title: "預約 | Oh!MeaL 弘大",
        description: "查詢即時可預約時段並在線支付訂金，輕鬆完成弘大訂位。",
        keywords: ["弘大預約", "首爾餐廳預約", "弘大晚餐預訂"],
      },
      occasions: {
        title: "聚會場景 | Oh!MeaL 弘大",
        description: "求婚、請客、線下聚會、團隊聚餐等特別情境的用餐提案。",
        keywords: ["弘大求婚餐廳", "弘大請客", "弘大聚會"],
      },
      nearby: {
        title: "弘大周邊遊 | Oh!MeaL 弘大",
        description: "把 AK Plaza、經義線林蔭道、Musinsa 與 Oh!MeaL 串成一條弘大路線。",
        keywords: ["弘大一日遊", "AK Plaza 美食", "弘大約會路線"],
      },
      directions: {
        title: "路線導航 | Oh!MeaL 弘大",
        description: "從弘大入口站 8 號出口與 4 號出口前往 Oh!MeaL 弘大的步行指引。",
        keywords: ["OhMeal 弘大路線", "弘大入口站美食", "弘大 8 號出口"],
      },
      story: {
        title: "品牌故事與 FAQ | Oh!MeaL 弘大",
        description: "了解品牌理念、預約說明與常見問題。",
        keywords: ["OhMeal 弘大 FAQ", "弘大餐廳介紹", "首爾旅客餐廳"],
      },
    },
  },
};

function inheritLocale(locale: Exclude<Locale, "en">): LocaleSiteContent {
  const base = siteContent.en;
  const current = siteContent[locale];
  const categoryBySlug = new Map(
    current.menuCategories.map((category) => [category.slug, category])
  );
  const menuItemBySlug = new Map(
    current.menuCategories
      .flatMap((category) => category.items)
      .map((item) => [item.slug, item])
  );

  return {
    ...current,
    menuCategories: base.menuCategories.map((category) => {
      const localizedCategory = categoryBySlug.get(category.slug);

      return {
        ...category,
        title: localizedCategory?.title ?? category.title,
        description: localizedCategory?.description ?? category.description,
        items: category.items.map((item) => ({
          ...item,
          ...menuItemBySlug.get(item.slug),
        })),
      };
    }),
    occasions:
      current.occasions.length > 0
        ? current.occasions
        : base.occasions,
    nearbySpots:
      current.nearbySpots.length > 0
        ? current.nearbySpots
        : base.nearbySpots,
    routeGuides:
      current.routeGuides.length > 0
        ? current.routeGuides
        : base.routeGuides,
  };
}

function requireArrayItem<T>(items: readonly T[], index: number, label: string): T {
  const item = items[index];
  if (!item) {
    throw new Error(`Missing ${label} at index ${index}.`);
  }
  return item;
}

function baseMenuCategory(index: number): MenuCategory {
  return requireArrayItem(siteContent.en.menuCategories, index, "English menu category");
}

function baseMenuItem(categoryIndex: number, itemIndex: number): MenuItem {
  return requireArrayItem(
    baseMenuCategory(categoryIndex).items,
    itemIndex,
    `English menu item for category ${categoryIndex}`
  );
}

siteContent.ko = {
  ...inheritLocale("ko"),
  menuCategories: [
    {
      ...baseMenuCategory(0),
      title: "시그니처 철판",
      description: "소리와 김, 그리고 시선이 한 번에 몰리는 대표 메뉴입니다.",
      items: [
        {
          ...baseMenuItem(0, 0),
          name: "철판 치즈 돈카츠",
          description: "바삭한 돈카츠 위에 끓어오르는 치즈 소스를 얹어 뜨거운 철판에 담아냅니다.",
          signatureNote: "테이블 위에서 완성되는 대표 시즐 모먼트.",
          ingredients: ["돼지고기", "모짜렐라", "데미글라스", "허브 감자"],
          allergenNote: "유제품과 글루텐이 포함됩니다.",
          bestFor: ["첫 방문", "데이트", "사진이 남는 저녁"],
        },
        {
          ...baseMenuItem(0, 1),
          name: "핫 아이언 스테이크 플레이트",
          description: "부드러운 스테이크와 구운 채소, 갈릭 버터 소스를 지글거리는 스킬렛에 담아냅니다.",
          signatureNote: "대접 식사의 중심이 되는 한 접시.",
          ingredients: ["소고기", "버터", "제철 채소", "마늘"],
          allergenNote: "유제품이 포함됩니다.",
          bestFor: ["대접 식사", "기념일", "단체 나눔"],
        },
      ],
    },
    {
      ...baseMenuCategory(1),
      title: "컴포트 라이스",
      description: "천천히 즐기고 싶은 부드럽고 진한 한 접시입니다.",
      items: [
        {
          ...baseMenuItem(1, 0),
          name: "트러플 머쉬룸 리소토",
          description: "버섯과 파르메산, 트러플 향으로 마무리한 크리미한 이탈리안 스타일 리소토.",
          signatureNote: "향이 부드럽게 퍼지는 포근한 메뉴.",
          ingredients: ["아르보리오 쌀", "버섯", "파르메산", "트러플 오일"],
          allergenNote: "유제품이 포함됩니다.",
          bestFor: ["혼밥", "커플", "비 오는 날"],
        },
        {
          ...baseMenuItem(1, 1),
          name: "김치 크림 도리아",
          description: "김치 크림과 모짜렐라를 더해 매콤함과 부드러움이 균형 잡힌 오븐 라이스.",
          signatureNote: "단체 손님에게도 반응 좋은 퓨전 메뉴.",
          ingredients: ["쌀", "김치", "크림", "모짜렐라"],
          allergenNote: "유제품이 포함됩니다.",
          bestFor: ["로컬 맛 탐험", "친구 모임", "늦은 점심"],
        },
      ],
    },
    {
      ...baseMenuCategory(2),
      title: "파스타 & 플레이트",
      description: "가볍게 세련된 균형을 원할 때 좋은 메뉴입니다.",
      items: [
        {
          ...baseMenuItem(2, 0),
          name: "로제 크림 파스타",
          description: "훈연 베이컨과 방울토마토, 파르메산이 어우러진 부드러운 로제 파스타.",
          signatureNote: "취향이 다른 일행도 편하게 고를 수 있는 메뉴.",
          ingredients: ["파스타", "크림", "토마토", "베이컨"],
          allergenNote: "유제품과 글루텐이 포함됩니다.",
          bestFor: ["단체 식사", "컴포트 푸드", "안정적인 선택"],
        },
        {
          ...baseMenuItem(2, 1),
          name: "갈릭 씨푸드 오일 파스타",
          description: "새우와 오징어, 허브, 은은한 시트러스 향이 어우러진 가벼운 오일 파스타.",
          signatureNote: "진한 메인과 함께 곁들이기 좋은 산뜻한 밸런스.",
          ingredients: ["파스타", "새우", "오징어", "마늘", "허브"],
          allergenNote: "갑각류와 글루텐이 포함됩니다.",
          bestFor: ["공유 테이블", "해산물 취향", "런치 데이트"],
        },
      ],
    },
    {
      ...baseMenuCategory(3),
      title: "드링크 & 피니시",
      description: "대화가 조금 더 길어지는 저녁을 위한 마무리입니다.",
      items: [
        {
          ...baseMenuItem(3, 0),
          name: "화이트 피치 에이드",
          description: "풍부한 메인 메뉴와 잘 어울리는 시원한 화이트 피치 스파클링 음료.",
          signatureNote: "은은하고 사진이 예쁜 리프레시 메뉴.",
          ingredients: ["화이트 피치", "탄산수", "민트"],
          allergenNote: "대표 알레르겐 없음.",
          bestFor: ["깔끔한 페어링", "오후 데이트", "함께 나누는 주문"],
        },
        {
          ...baseMenuItem(3, 1),
          name: "번트 치즈케이크",
          description: "바닐라 크림과 함께 즐기는 부드러운 번트 치즈케이크.",
          signatureNote: "기념일이나 청혼 예약에 어울리는 달콤한 마무리.",
          ingredients: ["크림치즈", "계란", "바닐라"],
          allergenNote: "유제품과 계란, 글루텐 흔적이 포함됩니다.",
          bestFor: ["청혼", "디저트 테이블", "축하 자리"],
        },
      ],
    },
  ],
  occasions: [
    {
      slug: "group-dinner",
      title: "대접 식사",
      description: "자리 배치나 코스 흐름, 나눠 먹기 좋은 메뉴 구성 등을 메모로 남기면 팀이 미리 준비할 수 있습니다.",
      highlights: ["유연한 테이블 연결", "시그니처 공유 메뉴", "영문 예약 지원"],
    },
    {
      slug: "proposal-night",
      title: "청혼 & 기념일",
      description: "조용한 좌석과 디저트 타이밍 요청을 통해 더 차분하고 섬세한 저녁을 만들 수 있습니다.",
      highlights: ["디저트 타이밍 지원", "무드 중심 좌석", "서프라이즈 요청 가능"],
    },
    {
      slug: "fan-meetup",
      title: "팬모임 & 생일 카페 대체 모임",
      description: "포토카드 교환이나 생일 모임처럼 홍대 동선과 잘 맞는 따뜻한 오프라인 모임 장소입니다.",
      highlights: ["홍대 중심 입지", "역에서 쉬운 이동", "공유형 메뉴"],
    },
    {
      slug: "team-celebration",
      title: "팀 회식",
      description: "크리에이터 팀이나 가벼운 회사 모임에도 스테이크와 파스타 구성이 안정적으로 어울립니다.",
      highlights: ["비즈니스 메모 대응", "편한 메뉴 밸런스", "피크 타임 보증금 보호"],
    },
  ],
  nearbySpots: [
    {
      slug: "ak-plaza",
      name: "AK플라자 홍대",
      walkTime: "도보 6분",
      description: "패션과 팝업을 둘러보기 좋고, 저녁 전 약속 장소로 잡기 편한 쇼핑 포인트입니다.",
      pairingTip: "이른 저녁 예약 전에 들르기 좋습니다.",
    },
    {
      slug: "gyeongui-line",
      name: "경의선숲길",
      walkTime: "도보 8분",
      description: "데이트 산책이나 식후 사진을 남기기 좋은 차분한 숲길 동선입니다.",
      pairingTip: "노을 시간 예약과 함께하면 분위기가 좋습니다.",
    },
    {
      slug: "musinsa",
      name: "무신사 스토어 홍대",
      walkTime: "도보 7분",
      description: "쇼핑 비중이 큰 홍대 일정 속에서 자연스럽게 저녁 식사로 이어지기 좋은 지점입니다.",
      pairingTip: "쇼핑 위주의 하루 코스에 특히 잘 어울립니다.",
    },
  ],
  routeGuides: [
    {
      exit: "홍대입구역 8번 출구",
      duration: "도보 4분",
      summary: "공항철도나 메인 홀에서 처음 오는 손님에게 가장 직관적인 동선입니다.",
      mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+8+to+Oh!MeaL+Hongdae",
      steps: [
        { title: "메인 대로로 나와 오른쪽으로 이동", detail: "8번 출구에서 올라와 홍대 메인 거리 방향으로 자연스럽게 이동합니다." },
        { title: "편의점 코너를 지나 직진", detail: "오른쪽에 있는 편의점을 지나 두 번째 골목까지 그대로 걸어갑니다." },
        { title: "와우산로 21길로 진입", detail: "카페와 레스토랑이 이어지는 비교적 차분한 골목으로 들어갑니다." },
        { title: "우드 톤 입구 확인", detail: "계단 아래 은은한 조명의 오!밀 홍대 입구를 찾으면 도착입니다." },
      ],
    },
    {
      exit: "홍대입구역 4번 출구",
      duration: "도보 5분",
      summary: "AK플라자나 홍대 서쪽 동선에서 오는 손님에게 편한 루트입니다.",
      mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+4+to+Oh!MeaL+Hongdae",
      steps: [
        { title: "리테일 거리 방향으로 이동", detail: "4번 출구에서 나온 뒤 홍대 상권이 시작되는 메인 방향으로 걸어갑니다." },
        { title: "큰 교차로를 건너기", detail: "패션 매장이 많은 쪽으로 횡단보도를 건넌 뒤 직진합니다." },
        { title: "디저트 카페 옆 골목 진입", detail: "붐비는 메인 길 대신 옆 골목으로 들어오면 더 편하게 접근할 수 있습니다." },
        { title: "오!밀 홍대 도착", detail: "지하층의 아늑한 입구 무드가 보이면 도착입니다." },
      ],
    },
  ],
};

siteContent.ja = {
  ...inheritLocale("ja"),
  menuCategories: siteContent.ko.menuCategories.map((category, index) => {
    const titles = ["シグネチャー鉄板", "コンフォートライス", "パスタ & プレート", "ドリンク & デザート"];
    const descriptions = [
      "音と湯気、視線を集める代表メニューです。",
      "ゆっくり味わいたい、やさしく濃厚な一皿です。",
      "軽やかさと満足感のバランスを楽しめる構成です。",
      "会話が少し長くなる夜のための締めくくりです。",
    ];
    const itemMap: Record<string, { name: string; description: string; signatureNote: string; ingredients: string[]; allergenNote: string; bestFor: string[] }> = {
      "cheese-cutlet": {
        name: "鉄板チーズカツ",
        description: "こんがり揚げたポークカツに熱々のチーズソースを重ね、鉄板で香りごと届けます。",
        signatureNote: "テーブルで完成する代表的なシズルシーン。",
        ingredients: ["豚肉", "モッツァレラ", "デミグラス", "ハーブポテト"],
        allergenNote: "乳製品と小麦を含みます。",
        bestFor: ["初めての来店", "デート", "写真に残したい夜"],
      },
      "iron-plate-steak": {
        name: "ホットアイアンステーキプレート",
        description: "やわらかな牛ステーキにロースト野菜とガーリックバターソースを添えた鉄板プレート。",
        signatureNote: "おもてなしや記念日の中心になる一皿。",
        ingredients: ["牛肉", "バター", "季節野菜", "にんにく"],
        allergenNote: "乳製品を含みます。",
        bestFor: ["会食", "記念日", "グループシェア"],
      },
      "mushroom-risotto": {
        name: "トリュフマッシュルームリゾット",
        description: "きのこ、パルメザン、トリュフの香りで仕上げたクリーミーなリゾット。",
        signatureNote: "香りがやさしく広がる、心地よい一皿。",
        ingredients: ["アルボリオ米", "きのこ", "パルメザン", "トリュフオイル"],
        allergenNote: "乳製品を含みます。",
        bestFor: ["一人のご褒美", "カップル", "雨の日の夕食"],
      },
      "kimchi-cream-rice": {
        name: "キムチクリーム焼きライス",
        description: "キムチのほどよい辛みとクリームのまろやかさを合わせた韓国風ベイクドライス。",
        signatureNote: "グループでも選びやすい韓国フュージョン。",
        ingredients: ["米", "キムチ", "クリーム", "モッツァレラ"],
        allergenNote: "乳製品を含みます。",
        bestFor: ["韓国らしさを楽しみたい方", "友人同士", "遅めのランチ"],
      },
      "rose-pasta": {
        name: "ロゼクリームパスタ",
        description: "スモークベーコン、チェリートマト、パルメザンを合わせたなめらかなロゼパスタ。",
        signatureNote: "好みが分かれるグループでも選びやすい一皿。",
        ingredients: ["パスタ", "クリーム", "トマト", "ベーコン"],
        allergenNote: "乳製品と小麦を含みます。",
        bestFor: ["グループディナー", "コンフォートフード好き", "迷った時の定番"],
      },
      "garlic-seafood-pasta": {
        name: "ガーリックシーフードオイルパスタ",
        description: "海老とイカ、ハーブ、シトラスの香りを軽やかなガーリックオイルでまとめました。",
        signatureNote: "濃厚なメインと合わせやすい、明るいバランス。",
        ingredients: ["パスタ", "海老", "イカ", "にんにく", "ハーブ"],
        allergenNote: "甲殻類と小麦を含みます。",
        bestFor: ["シェアテーブル", "シーフード好き", "ランチデート"],
      },
      "peach-ade": {
        name: "白桃エード",
        description: "濃厚なメイン料理に寄り添う、冷たい白桃スパークリングドリンク。",
        signatureNote: "爽やかで写真にも残しやすい一杯。",
        ingredients: ["白桃", "炭酸水", "ミント"],
        allergenNote: "主なアレルゲンはありません。",
        bestFor: ["さっぱりしたペアリング", "午後のデート", "シェア注文"],
      },
      "burnt-cheesecake": {
        name: "バスク風チーズケーキ",
        description: "バニラクリームと合わせて楽しむ、なめらかな焦がしチーズケーキ。",
        signatureNote: "記念日やプロポーズ予約に合う甘い締めくくり。",
        ingredients: ["クリームチーズ", "卵", "バニラ"],
        allergenNote: "乳製品、卵、小麦の微量混入の可能性があります。",
        bestFor: ["プロポーズ", "デザートテーブル", "お祝い"],
      },
    };
    return {
      ...category,
      title: titles[index] ?? category.title,
      description: descriptions[index] ?? category.description,
      items: category.items.map((item) => ({
        ...item,
        ...itemMap[item.slug],
      })),
    };
  }),
  occasions: [
    {
      slug: "group-dinner",
      title: "会食・おもてなしディナー",
      description: "席配置や料理の出す順番、シェアしやすいメニュー構成などをメモ欄で事前共有できます。",
      highlights: ["テーブル連結に対応", "シグネチャー料理の共有提案", "英語でも予約しやすい"],
    },
    {
      slug: "proposal-night",
      title: "プロポーズ・記念日",
      description: "落ち着いた席やデザートのタイミング指定で、静かに気持ちを伝えたい夜を支えます。",
      highlights: ["デザート演出の相談", "雰囲気重視の席", "サプライズ要望欄あり"],
    },
    {
      slug: "fan-meetup",
      title: "オフ会・ファンミーティング",
      description: "フォトカード交換や誕生日会など、弘大らしいオフライン集合にもなじむ空間です。",
      highlights: ["弘大中心の立地", "駅からわかりやすい", "シェアしやすいメニュー"],
    },
    {
      slug: "team-celebration",
      title: "チームディナー",
      description: "クリエイターチームやカジュアルな社内会食にも、ステーキとパスタの構成が使いやすいです。",
      highlights: ["ビジネス利用の備考対応", "外しにくいメニュー構成", "繁忙日のデポジット保護"],
    },
  ],
  nearbySpots: [
    {
      slug: "ak-plaza",
      name: "AK PLAZA 弘大",
      walkTime: "徒歩 6 分",
      description: "ファッションやポップアップを楽しめて、夕食前の待ち合わせにも便利なスポットです。",
      pairingTip: "早めのディナー予約前に立ち寄るのがおすすめです。",
    },
    {
      slug: "gyeongui-line",
      name: "京義線 森の道",
      walkTime: "徒歩 8 分",
      description: "デート散歩や食後の写真にぴったりな、落ち着いた緑道です。",
      pairingTip: "夕暮れの予約と組み合わせると雰囲気が高まります。",
    },
    {
      slug: "musinsa",
      name: "MUSINSA 弘大",
      walkTime: "徒歩 7 分",
      description: "ショッピング中心の弘大プランの中で、自然にディナーへつなげやすい立地です。",
      pairingTip: "買い物メインの日程にとても相性が良いです。",
    },
  ],
  routeGuides: [
    {
      exit: "弘大入口駅 8 番出口",
      duration: "徒歩 4 分",
      summary: "空港鉄道側や駅構内のメインホールから来る方に一番わかりやすいルートです。",
      mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+8+to+Oh!MeaL+Hongdae",
      steps: [
        { title: "大通りに出て右へ", detail: "8番出口を上がったら、弘大のメイン通り方向へそのまま進みます。" },
        { title: "コンビニの角を通過", detail: "右手のコンビニを過ぎて、2つ目の脇道までまっすぐ進みます。" },
        { title: "ワウサン路 21 ギルへ", detail: "カフェやレストランが並ぶ、少し落ち着いた路地へ入ります。" },
        { title: "木目の入口を確認", detail: "階段横のやわらかな照明が見えたら Oh!MeaL 弘大に到着です。" },
      ],
    },
    {
      exit: "弘大入口駅 4 番出口",
      duration: "徒歩 5 分",
      summary: "AK PLAZA や弘大西側から来る方に相性の良いルートです。",
      mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+4+to+Oh!MeaL+Hongdae",
      steps: [
        { title: "商業エリアへ向かう", detail: "4番出口を出て、ショップが集まるメイン方向へ歩きます。" },
        { title: "大きな交差点を渡る", detail: "ファッション店舗の多い側へ横断歩道を渡って直進します。" },
        { title: "デザートカフェ横の路地へ", detail: "人通りの多い大通りを避け、手前の路地から入ると歩きやすいです." },
        { title: "Oh!MeaL 弘大に到着", detail: "地下フロアの落ち着いた入口が見えたら到着です。" },
      ],
    },
  ],
};

siteContent["zh-cn"] = {
  ...inheritLocale("zh-cn"),
  menuCategories: siteContent.ko.menuCategories.map((category, index) => {
    const titles = ["铁板招牌", "暖心米饭", "意面与主盘", "饮品与甜点"];
    const descriptions = [
      "声音、热气和镜头感一起到位的代表菜。",
      "适合慢慢吃、慢慢聊的柔和浓郁系餐点。",
      "在轻盈与满足之间取得平衡的组合。",
      "给想把晚餐时间拉长一点的人准备的收尾。",
    ];
    const itemMap: Record<string, { name: string; description: string; signatureNote: string; ingredients: string[]; allergenNote: string; bestFor: string[] }> = {
      "cheese-cutlet": {
        name: "铁板芝士炸猪排",
        description: "金黄炸猪排淋上滚烫芝士酱，在热铁板上上桌，香气和声音都很抓人。",
        signatureNote: "最有代表性的桌边滋滋秀。",
        ingredients: ["猪排", "马苏里拉", "多蜜酱", "香草土豆"],
        allergenNote: "含乳制品与麸质。",
        bestFor: ["第一次来店", "约会", "想拍照记录"],
      },
      "iron-plate-steak": {
        name: "热铁板牛排拼盘",
        description: "嫩煎牛排搭配烤蔬菜和蒜香黄油酱，在热铁盘上保持最佳状态。",
        signatureNote: "请客或庆祝时很有场面的主菜。",
        ingredients: ["牛肉", "黄油", "时蔬", "蒜"],
        allergenNote: "含乳制品。",
        bestFor: ["请客", "纪念日", "多人分享"],
      },
      "mushroom-risotto": {
        name: "松露蘑菇意式炖饭",
        description: "奶香浓郁的意式炖饭，搭配蘑菇、帕玛森与轻盈松露香气。",
        signatureNote: "香气柔和、很有治愈感的一道。",
        ingredients: ["意大利米", "蘑菇", "帕玛森", "松露油"],
        allergenNote: "含乳制品。",
        bestFor: ["一个人吃顿好的", "情侣", "雨天晚餐"],
      },
      "kimchi-cream-rice": {
        name: "泡菜奶油焗饭",
        description: "把泡菜微辣和奶油柔和感结合在一起，口味层次很舒服。",
        signatureNote: "多人点餐时很容易收获好评的韩式融合菜。",
        ingredients: ["米饭", "泡菜", "奶油", "马苏里拉"],
        allergenNote: "含乳制品。",
        bestFor: ["想试韩式风味", "朋友聚餐", "晚午餐"],
      },
      "rose-pasta": {
        name: "玫瑰奶油意面",
        description: "烟熏培根、樱桃番茄和帕玛森带来顺口不腻的玫瑰酱意面。",
        signatureNote: "同行口味不同也很容易统一选择的一道。",
        ingredients: ["意面", "奶油", "番茄", "培根"],
        allergenNote: "含乳制品与麸质。",
        bestFor: ["多人晚餐", "偏爱疗愈系", "稳妥推荐"],
      },
      "garlic-seafood-pasta": {
        name: "蒜香海鲜油意面",
        description: "以蒜香橄榄油为底，搭配虾、鱿鱼与香草，口感更轻盈。",
        signatureNote: "很适合和厚重主菜做搭配。",
        ingredients: ["意面", "虾", "鱿鱼", "蒜", "香草"],
        allergenNote: "含甲壳类与麸质。",
        bestFor: ["共享点餐", "海鲜爱好者", "午间约会"],
      },
      "peach-ade": {
        name: "白桃气泡饮",
        description: "清爽的白桃风味与气泡感，可以很好地平衡浓郁主菜。",
        signatureNote: "清新、好拍、很适合夏天。",
        ingredients: ["白桃", "气泡水", "薄荷"],
        allergenNote: "无常见过敏原。",
        bestFor: ["清爽搭配", "下午约会", "多人共享"],
      },
      "burnt-cheesecake": {
        name: "焦香芝士蛋糕",
        description: "奶香细腻的焦香芝士蛋糕，配香草奶油收尾刚刚好。",
        signatureNote: "适合求婚或庆祝晚餐后的甜甜收尾。",
        ingredients: ["奶油奶酪", "鸡蛋", "香草"],
        allergenNote: "含乳制品、鸡蛋，可能含少量麸质。",
        bestFor: ["求婚", "甜点桌", "庆祝场景"],
      },
    };
    return {
      ...category,
      title: titles[index] ?? category.title,
      description: descriptions[index] ?? category.description,
      items: category.items.map((item) => ({
        ...item,
        ...itemMap[item.slug],
      })),
    };
  }),
  occasions: [
    {
      slug: "group-dinner",
      title: "请客聚餐",
      description: "可在备注中提前说明桌位安排、上菜节奏和适合分享的菜单偏好，方便门店预先准备。",
      highlights: ["可拼桌安排", "招牌共享菜更有面子", "支持英文沟通"],
    },
    {
      slug: "proposal-night",
      title: "求婚与 纪念日",
      description: "可备注希望更安静的位置、甜点上桌时机或惊喜安排，让氛围更自然。",
      highlights: ["甜点时机可备注", "更重视氛围的座位", "支持惊喜需求"],
    },
    {
      slug: "fan-meetup",
      title: "线下聚会与 同好见面",
      description: "适合交换小卡、过生日或约饭见面，是很贴合弘大氛围的暖场型餐厅。",
      highlights: ["弘大核心位置", "出站好找", "适合共享点餐"],
    },
    {
      slug: "team-celebration",
      title: "团队聚餐",
      description: "无论是创作者团队还是轻松团建，牛排和意面的组合都很适合多人选择。",
      highlights: ["支持商务备注", "菜品接受度高", "高峰时段用订金防爽约"],
    },
  ],
  nearbySpots: [
    {
      slug: "ak-plaza",
      name: "AK Plaza 弘大",
      walkTime: "步行 6 分钟",
      description: "适合逛时尚店、快闪和先集合，再慢慢走来吃晚饭。",
      pairingTip: "很适合接在傍晚预约之前。",
    },
    {
      slug: "gyeongui-line",
      name: "经义线林荫道",
      walkTime: "步行 8 分钟",
      description: "适合约会散步和饭后拍照，是弘大节奏里难得柔和的一段。",
      pairingTip: "和日落时段预约一起安排最有氛围。",
    },
    {
      slug: "musinsa",
      name: "Musinsa 弘大店",
      walkTime: "步行 7 分钟",
      description: "如果你这天行程以逛街为主，Oh!MeaL 很适合作为顺路晚餐。",
      pairingTip: "很适合完整的弘大购物日程。",
    },
  ],
  routeGuides: [
    {
      exit: "弘大入口站 8 号出口",
      duration: "步行 4 分钟",
      summary: "从机场线或主站厅过来的游客，走这条路线最直观。",
      mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+8+to+Oh!MeaL+Hongdae",
      steps: [
        { title: "上到地面后向右走", detail: "从 8 号出口出来后，沿着弘大主街方向往右侧步行。" },
        { title: "经过便利店后继续直走", detail: "让便利店保持在右手边，直走到第二个侧巷。" },
        { title: "转入 Wausan-ro 21-gil", detail: "进入咖啡店和餐厅较多、氛围更安静的那条支路。" },
        { title: "找到木质感入口", detail: "看到楼梯旁柔和灯光的门头，就到 Oh!MeaL 弘大了。" },
      ],
    },
    {
      exit: "弘大入口站 4 号出口",
      duration: "步行 5 分钟",
      summary: "如果你从 AK Plaza 或弘大西侧逛过来，这条路线更顺手。",
      mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+4+to+Oh!MeaL+Hongdae",
      steps: [
        { title: "朝热闹商圈方向走", detail: "从 4 号出口出来后，朝着人流较多的零售街区前进。" },
        { title: "在第一个大路口过马路", detail: "走向服饰店较多的一侧，继续直行。" },
        { title: "从甜品店旁的小路进入", detail: "可避开主街拥挤的人流，更快进入餐厅所在支路。" },
        { title: "抵达 Oh!MeaL 弘大", detail: "看到地下一层入口和柔和木质氛围即可到店。" },
      ],
    },
  ],
};

siteContent["zh-tw"] = {
  ...inheritLocale("zh-tw"),
  menuCategories: siteContent["zh-cn"].menuCategories.map((category) => ({
    ...category,
    title: category.title
      .replace("铁板", "鐵板")
      .replace("暖心", "暖心")
      .replace("饮品与甜点", "飲品與甜點")
      .replace("意面与主盘", "義大利麵與主盤"),
    description: category.description
      .replace("镜头感", "鏡頭感")
      .replace("适合", "適合")
      .replace("疗愈", "療癒")
      .replace("点餐", "點餐"),
    items: category.items.map((item) => ({
      ...item,
      name: item.name
        .replace("铁板", "鐵板")
        .replace("热铁板", "熱鐵板")
        .replace("意面", "義大利麵")
        .replace("气泡饮", "氣泡飲")
        .replace("焦香芝士蛋糕", "焦香起司蛋糕"),
      description: item.description
        .replace(/铁板/g, "鐵板")
        .replace(/芝士/g, "起司")
        .replace(/意面/g, "義大利麵")
        .replace(/气泡/g, "氣泡")
        .replace(/奶油/g, "奶香")
        .replace(/点餐/g, "點餐")
        .replace(/约会/g, "約會")
        .replace(/结账/g, "結帳"),
      signatureNote: item.signatureNote.replace(/铁板/g, "鐵板").replace(/芝士/g, "起司"),
      ingredients: item.ingredients.map((ingredient) =>
        ingredient
          .replace("马苏里拉", "莫札瑞拉")
          .replace("意大利米", "義大利米")
          .replace("奶油奶酪", "奶油起司")
      ),
      allergenNote: item.allergenNote
        .replace("乳制品", "乳製品")
        .replace("麸质", "麩質")
        .replace("甲壳类", "甲殼類")
        .replace("鸡蛋", "雞蛋"),
      bestFor: item.bestFor.map((label) =>
        label
          .replace("第一次来店", "第一次來店")
          .replace("约会", "約會")
          .replace("请客", "請客")
          .replace("纪念日", "紀念日")
          .replace("多人分享", "多人分享")
      ),
    })),
  })),
  occasions: [
    {
      slug: "group-dinner",
      title: "請客聚餐",
      description: "可先在備註中說明桌位安排、上菜節奏與適合分享的菜單方向，方便店內提前準備。",
      highlights: ["可彈性併桌", "招牌共享菜更有面子", "支援英文溝通"],
    },
    {
      slug: "proposal-night",
      title: "求婚與紀念日",
      description: "可備註想要更安靜的位置、甜點時機或驚喜安排，讓整體氣氛更自然。",
      highlights: ["甜點時機可備註", "更重視氣氛的座位", "支援驚喜需求"],
    },
    {
      slug: "fan-meetup",
      title: "線下聚會與同好見面",
      description: "適合交換小卡、過生日或約飯見面，是很貼近弘大氛圍的暖場型餐廳。",
      highlights: ["弘大核心位置", "出站好找", "適合共享點餐"],
    },
    {
      slug: "team-celebration",
      title: "團隊聚餐",
      description: "無論是創作者團隊還是輕鬆團建，牛排與義大利麵的組合都很適合多人選擇。",
      highlights: ["支援商務備註", "菜品接受度高", "高峰時段用訂金防爽約"],
    },
  ],
  nearbySpots: [
    {
      slug: "ak-plaza",
      name: "AK Plaza 弘大",
      walkTime: "步行 6 分鐘",
      description: "適合逛時尚店、快閃與先集合，再慢慢走來吃晚餐。",
      pairingTip: "很適合接在傍晚預約之前。",
    },
    {
      slug: "gyeongui-line",
      name: "經義線林蔭道",
      walkTime: "步行 8 分鐘",
      description: "適合約會散步與飯後拍照，是弘大節奏裡難得柔和的一段。",
      pairingTip: "和日落時段預約一起安排最有氣氛。",
    },
    {
      slug: "musinsa",
      name: "Musinsa 弘大店",
      walkTime: "步行 7 分鐘",
      description: "如果你這天行程以逛街為主，Oh!MeaL 很適合作為順路晚餐。",
      pairingTip: "很適合完整的弘大購物行程。",
    },
  ],
  routeGuides: [
    {
      exit: "弘大入口站 8 號出口",
      duration: "步行 4 分鐘",
      summary: "從機場線或主站廳過來的旅客，走這條路線最直觀。",
      mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+8+to+Oh!MeaL+Hongdae",
      steps: [
        { title: "上到地面後向右走", detail: "從 8 號出口出來後，沿著弘大主街方向往右側步行。" },
        { title: "經過便利商店後繼續直走", detail: "讓便利商店保持在右手邊，直走到第二個側巷。" },
        { title: "轉入 Wausan-ro 21-gil", detail: "進入咖啡店與餐廳較多、氣氛更安靜的支路。" },
        { title: "找到木質感入口", detail: "看到樓梯旁柔和燈光的門頭，就到 Oh!MeaL 弘大了。" },
      ],
    },
    {
      exit: "弘大入口站 4 號出口",
      duration: "步行 5 分鐘",
      summary: "如果你從 AK Plaza 或弘大西側逛過來，這條路線更順手。",
      mapUrl: "https://maps.google.com/?q=Hongik+Univ+Station+Exit+4+to+Oh!MeaL+Hongdae",
      steps: [
        { title: "朝熱鬧商圈方向走", detail: "從 4 號出口出來後，朝人流較多的零售街區前進。" },
        { title: "在第一個大路口過馬路", detail: "走向服飾店較多的一側，繼續直行。" },
        { title: "從甜點店旁的小路進入", detail: "可避開主街擁擠的人流，更快進入餐廳所在支路。" },
        { title: "抵達 Oh!MeaL 弘大", detail: "看到地下一層入口與柔和木質氛圍即可到店。" },
      ],
    },
  ],
};
