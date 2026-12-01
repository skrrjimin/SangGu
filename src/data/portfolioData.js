export const SANGGU_PROFILE = {
  name: "SANGGU",
  title: "SANGGU PORTFOLIO",
  period: "2026",
  handle: "@oriori_kk",
  sns: {
    twitter: "https://x.com/oriori_kkk",
    instagram: "https://www.instagram.com/oriori_kk/",
    email: "myamu6608@naver.com"
  },
  metaNavItems: ["WEBTOON", "WORKS", "COLLECTION", "2026", "@oriori_kk"]
};

export const WEBTOON_PROJECTS = [
  {
    id: "project-1",
    title: "놀러와요 휴양의섬!",
    author: "글/그림 상구",
    metaLine: "글/그림 상구 | 2026",
    status: "연재중",
    genre: "일상 / 판타지",
    synopsis: "마약범 주머니나 털던 사기꾼, 핸드폰도 경찰도 없는 기묘한 휴양섬에 불시착한다.",
    tags: ["#일상개그", "#판타지", "#막장"],
    coverImage: "/images/project1/cover.jpg",
    episodes: [
      {
        id: 1,
        epNumber: 1,
        title: "1화",
        uploadDate: "26.11.23",
        thumbnail: "/images/project1/ep1/001.jpg",
        cuts: Array.from({ length: 118 }, (_, i) => ({
          type: "panel",
          imageUrl: `/images/project1/ep1/${String(i + 1).padStart(3, "0")}.jpg`
        }))
      },
      {
        id: 2,
        epNumber: 2,
        title: "2화",
        uploadDate: "26.11.23",
        thumbnail: "/images/project1/ep2/001.jpg",
        cuts: Array.from({ length: 121 }, (_, i) => ({
          type: "panel",
          imageUrl: `/images/project1/ep2/${String(i + 1).padStart(3, "0")}.jpg`
        }))
      },
      {
        id: 3,
        epNumber: 3,
        title: "3화",
        uploadDate: "26.11.23",
        thumbnail: "/images/project1/ep3/001.jpg",
        cuts: Array.from({ length: 94 }, (_, i) => ({
          type: "panel",
          imageUrl: `/images/project1/ep3/${String(i + 1).padStart(3, "0")}.jpg`
        }))
      },
      {
        id: 4,
        epNumber: 4,
        title: "4화",
        uploadDate: "26.11.23",
        thumbnail: "/images/project1/ep4/001.jpg",
        cuts: Array.from({ length: 111 }, (_, i) => ({
          type: "panel",
          imageUrl: `/images/project1/ep4/${String(i + 1).padStart(3, "0")}.jpg`
        }))
      }
    ]
  },
  {
    id: "project-2",
    title: "무인입시",
    author: "글/그림 상구",
    metaLine: "글/그림 상구 | 2024",
    status: "연재중",
    genre: "현대사극",
    synopsis: "무인이 천대받는 현대, 문인 사회에서 무인으로 입시에 도전하는 고등학생 손창진의 이야기!",
    tags: ["#현대판타지", "#개그", "#액션"],
    coverImage: "/images/project2/cover.jpg",
    episodes: [
      {
        id: 1,
        epNumber: 1,
        title: "1화 (수정중)",
        uploadDate: "26.10.13",
        thumbnail: "/images/project2/ep1/001.jpg",
        cuts: Array.from({ length: 60 }, (_, i) => ({
          type: "panel",
          imageUrl: `/images/project2/ep1/${String(i + 1).padStart(3, "0")}.jpg`
        }))
      }
    ]
  }
];

// ==========================================
// 🎨 일러스트 & 라인아트 갤러리 (WORKS) 데이터
// ==========================================
// 카테고리 탭 목록 (원하는 이름으로 자유롭게 수정/추가 가능)
export const WORK_CATEGORIES = [
  { id: "all", label: "ALL" },
  { id: "illust", label: "ILLUSTRATION" },
  { id: "lineart", label: "LINE ART" }
];

// 작품 목록 (최신순: 2026 → 2025 → 2024 → 2022)
// 👉 그림 추가/수정 방법:
// 1) public/images/works/illust/ 또는 public/images/works/lineart/ 폴더에 그림을 넣습니다.
// 2) 아래 목록에 파일 경로, 연도(year), 제목을 적어주면 자동으로 연도별로 정렬됩니다.
export const ARTWORKS = [
  // --- 2026 (13) ---
  {
    id: "illust-2026-1",
    category: "illust",
    title: "ILLUSTRATION 01",
    year: "2026",
    imageUrl: "/images/works/illust/2026-.png",
    memo: ""
  },
  {
    id: "lineart-2026-1",
    category: "lineart",
    title: "LINE ART 01",
    year: "2026",
    imageUrl: "/images/works/lineart/JUMP!.png",
    memo: ""
  },
  {
    id: "lineart-2026-2",
    category: "lineart",
    title: "LINE ART 02",
    year: "2026",
    imageUrl: "/images/works/lineart/KakaoTalk_20260513_200833953.png",
    memo: ""
  },
  {
    id: "lineart-2026-3",
    category: "lineart",
    title: "LINE ART 03",
    year: "2026",
    imageUrl: "/images/works/lineart/The Altar of Phasma.png",
    memo: ""
  },
  {
    id: "lineart-2026-4",
    category: "lineart",
    title: "LINE ART 04",
    year: "2026",
    imageUrl: "/images/works/lineart/陈宇 천위.png",
    memo: ""
  },
  {
    id: "lineart-2026-5",
    category: "lineart",
    title: "LINE ART 05",
    year: "2026",
    imageUrl: "/images/works/lineart/뿡.png",
    memo: ""
  },
  {
    id: "lineart-2026-6",
    category: "lineart",
    title: "LINE ART 06",
    year: "2026",
    imageUrl: "/images/works/lineart/영국.png",
    memo: ""
  },
  {
    id: "lineart-2026-7",
    category: "lineart",
    title: "LINE ART 07",
    year: "2026",
    imageUrl: "/images/works/lineart/짜자잔.png",
    memo: ""
  },
  {
    id: "lineart-2026-8",
    category: "lineart",
    title: "LINE ART 08",
    year: "2026",
    imageUrl: "/images/works/lineart/천위_1차_N.png",
    memo: ""
  },
  {
    id: "lineart-2026-9",
    category: "lineart",
    title: "LINE ART 09",
    year: "2026",
    imageUrl: "/images/works/lineart/천위_일상처먹기.png",
    memo: ""
  },
  {
    id: "lineart-2026-10",
    category: "lineart",
    title: "LINE ART 10",
    year: "2026",
    imageUrl: "/images/works/lineart/칸자키2.png",
    memo: ""
  },
  {
    id: "lineart-2026-11",
    category: "lineart",
    title: "LINE ART 11",
    year: "2026",
    imageUrl: "/images/works/lineart/피터SD.png",
    memo: ""
  },
  {
    id: "lineart-2026-12",
    category: "lineart",
    title: "LINE ART 12",
    year: "2026",
    imageUrl: "/images/works/lineart/흠냐리.png",
    memo: ""
  },

  // --- 2025 (3) ---
  {
    id: "illust-2025-1",
    category: "illust",
    title: "ILLUSTRATION 02",
    year: "2025",
    imageUrl: "/images/works/illust/2025.png",
    memo: ""
  },
  {
    id: "lineart-2025-1",
    category: "lineart",
    title: "LINE ART 13",
    year: "2025",
    imageUrl: "/images/works/lineart/2025-.png",
    memo: ""
  },
  {
    id: "lineart-2025-2",
    category: "lineart",
    title: "LINE ART 14",
    year: "2025",
    imageUrl: "/images/works/lineart/2025.png",
    memo: ""
  },

  // --- 2024 (6) ---
  {
    id: "illust-2024-1",
    category: "illust",
    title: "ILLUSTRATION 03",
    year: "2024",
    imageUrl: "/images/works/illust/2024-.jpg",
    memo: ""
  },
  {
    id: "illust-2024-2",
    category: "illust",
    title: "ILLUSTRATION 04",
    year: "2024",
    imageUrl: "/images/works/illust/2024.jpg",
    memo: ""
  },
  {
    id: "illust-2024-3",
    category: "illust",
    title: "ILLUSTRATION 05",
    year: "2024",
    imageUrl: "/images/works/illust/2024.png",
    memo: ""
  },
  {
    id: "illust-2024-4",
    category: "illust",
    title: "ILLUSTRATION 06",
    year: "2024",
    imageUrl: "/images/works/illust/2024KakaoTalk_20260918_161000921_04.png",
    memo: ""
  },
  {
    id: "illust-2024-5",
    category: "illust",
    title: "ILLUSTRATION 07",
    year: "2024",
    imageUrl: "/images/works/illust/2024KakaoTalk_20260918_161000921_05.png",
    memo: ""
  },
  {
    id: "lineart-2024-1",
    category: "lineart",
    title: "LINE ART 15",
    year: "2024",
    imageUrl: "/images/works/lineart/2024.png",
    memo: ""
  },

  // --- 2022 (2) ---
  {
    id: "illust-2022-1",
    category: "illust",
    title: "ILLUSTRATION 08",
    year: "2022",
    imageUrl: "/images/works/illust/2022-.png",
    memo: ""
  },
  {
    id: "illust-2022-2",
    category: "illust",
    title: "ILLUSTRATION 09",
    year: "2022",
    imageUrl: "/images/works/illust/2022.png",
    memo: ""
  }
];
