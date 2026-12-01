import React, { useMemo, useState } from 'react';
import { WORK_CATEGORIES } from '../data/portfolioData';

const CATEGORY_LABELS = {
  illust: 'ILLUSTRATION',
  lineart: 'LINE ART',
};

const ASPECT_CLASSES = {
  '3/4': 'aspect-[3/4]',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
};

export default function WorksGallerySection({ artworks = [], onSelectArtwork }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' (최신순: 2026 -> 2022) | 'asc' (오래된순: 2022 -> 2026)
  const [failedImages, setFailedImages] = useState({});

  // 카테고리 필터링 후 연도별 정렬 & 그룹화
  const { groupedByYear, orderedArtworks } = useMemo(() => {
    const filtered =
      selectedCategory === 'all'
        ? artworks
        : artworks.filter((item) => item.category === selectedCategory);

    const groupsMap = new Map();
    filtered.forEach((item) => {
      const yearKey = item.year || 'ETC';
      if (!groupsMap.has(yearKey)) {
        groupsMap.set(yearKey, []);
      }
      groupsMap.get(yearKey).push(item);
    });

    const sortedYears = Array.from(groupsMap.keys()).sort((a, b) => {
      const numA = parseInt(a, 10) || 0;
      const numB = parseInt(b, 10) || 0;
      return sortOrder === 'desc' ? numB - numA : numA - numB;
    });

    const groups = sortedYears.map((year) => ({
      year,
      items: groupsMap.get(year),
    }));

    const flattened = groups.flatMap((g) => g.items);

    return { groupedByYear: groups, orderedArtworks: flattened };
  }, [artworks, selectedCategory, sortOrder]);

  const getCategoryCount = (catId) => {
    if (catId === 'all') return artworks.length;
    return artworks.filter((item) => item.category === catId).length;
  };

  const handleImageError = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="works"
      className="w-full bg-[#F3F4F6] py-10 sm:py-14 px-5 sm:px-8 md:px-12 border-t border-b border-[#E5E7EB]"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header + Category Filter Pills + Year Sort Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-8">
          <div className="text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black font-display tracking-tight text-[#0080FF] uppercase">
              WORKS
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">
              ILLUSTRATION · LINE ART
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category Filter Pills */}
            {WORK_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider transition-all duration-150 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#0080FF] text-white shadow-sm'
                      : 'bg-white text-gray-600 border border-[#E5E7EB] hover:border-[#0080FF] hover:text-[#0080FF]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] font-semibold ${
                      isActive ? 'text-white/80' : 'text-gray-400'
                    }`}
                  >
                    {getCategoryCount(cat.id)}
                  </span>
                </button>
              );
            })}

            {/* Year Sort Toggle */}
            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))
              }
              className="px-3 py-1.5 rounded-full text-xs font-bold bg-white text-gray-700 border border-[#E5E7EB] hover:border-[#0080FF] hover:text-[#0080FF] transition-colors"
              title="연도 정렬 순서 변경"
            >
              {sortOrder === 'desc' ? '최신순 ↓' : '오래된순 ↑'}
            </button>
          </div>
        </div>

        {/* Year-Grouped Compact Masonry Gallery */}
        {groupedByYear.length > 0 ? (
          <div className="space-y-8 sm:space-y-10">
            {groupedByYear.map(({ year, items }) => (
              <div key={year}>
                {/* Year Divider Header */}
                <div className="flex items-center gap-2.5 mb-4">
                  <h3 className="text-lg sm:text-xl font-black font-display tracking-tight text-[#111827]">
                    {year}
                  </h3>
                  <span className="text-[11px] font-bold text-[#0080FF] bg-[#EBF5FF] px-2 py-0.5 rounded-full">
                    {items.length}
                  </span>
                  <div className="flex-1 h-px bg-[#D1D5DB]" />
                </div>

                {/* Compact Masonry Columns per Year */}
                <div className="columns-2 sm:columns-3 md:columns-4 gap-3 sm:gap-4">
                  {items.map((artwork) => {
                    const hasValidImage =
                      Boolean(artwork.imageUrl) && !failedImages[artwork.id];
                    const aspectClass =
                      ASPECT_CLASSES[artwork.aspect] || 'aspect-[3/4]';
                    const categoryLabel =
                      CATEGORY_LABELS[artwork.category] ||
                      artwork.category?.toUpperCase() ||
                      'WORK';

                    return (
                      <article
                        key={artwork.id}
                        onClick={() =>
                          onSelectArtwork(artwork, orderedArtworks)
                        }
                        className="break-inside-avoid mb-3.5 sm:mb-4 group cursor-pointer flex flex-col text-left"
                      >
                        {/* Image or Placeholder Box */}
                        <div className="relative w-full overflow-hidden rounded-md bg-white border border-[#E5E7EB] group-hover:border-[#0080FF]/60 group-hover:shadow-sm transition-all duration-200">
                          {hasValidImage ? (
                            <img
                              src={encodeURI(artwork.imageUrl)}
                              alt={artwork.title}
                              onError={() => handleImageError(artwork.id)}
                              className="w-full h-auto max-h-[280px] block object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                              loading="lazy"
                            />
                          ) : (
                            <div
                              className={`w-full ${aspectClass} bg-[#D1D5DB]/80 group-hover:bg-[#CBD5E1] transition-colors flex flex-col items-center justify-center p-3 text-center select-none`}
                            >
                              <span className="text-[9px] font-bold tracking-widest uppercase text-[#0080FF] bg-white/90 px-2 py-0.5 rounded-full mb-1.5">
                                {categoryLabel}
                              </span>
                              <span className="text-sm font-black text-gray-600/80 font-display tracking-tight">
                                {artwork.aspect || '3/4'}
                              </span>
                              <span className="text-[10px] text-gray-500 mt-0.5">
                                이미지 추가 영역
                              </span>
                            </div>
                          )}

                          {/* Subtle Hover Overlay */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-200 flex items-end justify-end p-2 pointer-events-none">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/75 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                              크게 보기
                            </span>
                          </div>
                        </div>

                        {/* Clean Compact Caption Below Card */}
                        <div className="mt-1.5 flex items-baseline justify-between gap-1.5 px-0.5">
                          <h4 className="text-[11px] sm:text-xs font-bold text-gray-900 group-hover:text-[#0080FF] transition-colors truncate">
                            {artwork.title}
                          </h4>
                          <span className="text-[10px] text-gray-400 font-medium flex-shrink-0">
                            {artwork.year}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 px-0.5 truncate">
                          {categoryLabel}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full py-16 text-center bg-white rounded-xl border border-dashed border-gray-300 text-sm text-gray-500">
            등록된 작품이 아직 없습니다.
          </div>
        )}
      </div>
    </section>
  );
}
