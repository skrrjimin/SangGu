import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from './Icons';

const CATEGORY_LABELS = {
  illust: 'ILLUSTRATION',
  lineart: 'LINE ART',
};

export default function ArtworkLightboxModal({
  artwork,
  artworks = [],
  onClose,
  onSelectArtwork,
}) {
  const [imageError, setImageError] = useState(false);

  const currentIdx = artworks.findIndex((item) => item.id === artwork?.id);
  const prevArtwork = currentIdx > 0 ? artworks[currentIdx - 1] : null;
  const nextArtwork =
    currentIdx >= 0 && currentIdx < artworks.length - 1
      ? artworks[currentIdx + 1]
      : null;

  useEffect(() => {
    setImageError(false);
  }, [artwork?.id]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && prevArtwork) {
        onSelectArtwork(prevArtwork);
      } else if (e.key === 'ArrowRight' && nextArtwork) {
        onSelectArtwork(nextArtwork);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onSelectArtwork, prevArtwork, nextArtwork]);

  if (!artwork) return null;

  const hasValidImage = Boolean(artwork.imageUrl) && !imageError;
  const categoryLabel =
    CATEGORY_LABELS[artwork.category] || artwork.category?.toUpperCase() || 'WORK';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
    >
      {/* Top Bar: Counter & Close Button */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl flex items-center justify-between text-white/90 mb-3 sm:mb-4"
      >
        <div className="flex items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full bg-[#0080FF] text-white text-[11px] font-bold tracking-wider">
            {categoryLabel}
          </span>
          {artworks.length > 0 && currentIdx >= 0 && (
            <span className="text-xs font-mono text-white/60">
              {currentIdx + 1} / {artworks.length}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          title="닫기 (ESC)"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main Viewer Stage with Prev / Next Buttons */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl flex items-center justify-center"
      >
        {/* Prev Button */}
        <button
          type="button"
          disabled={!prevArtwork}
          onClick={() => prevArtwork && onSelectArtwork(prevArtwork)}
          className={`hidden sm:flex items-center justify-center w-11 h-11 rounded-full mr-4 flex-shrink-0 transition-all ${
            prevArtwork
              ? 'bg-white/10 hover:bg-[#0080FF] text-white cursor-pointer'
              : 'bg-white/5 text-white/20 cursor-not-allowed'
          }`}
          title="이전 작품 (←)"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Image / Skeleton Preview Frame */}
        <div className="flex-1 flex items-center justify-center min-h-[300px] max-h-[72vh] overflow-hidden rounded-xl bg-black/40 border border-white/10 p-2">
          {hasValidImage ? (
            <img
              src={encodeURI(artwork.imageUrl)}
              alt={artwork.title}
              onError={() => setImageError(true)}
              className="max-h-[70vh] max-w-full w-auto h-auto object-contain select-none bg-white rounded-md"
            />
          ) : (
            <div className="w-full max-w-md aspect-[3/4] max-h-[65vh] flex flex-col items-center justify-center p-8 text-center text-white/80 bg-[#1F2937]/80">
              <span className="px-3 py-1 rounded-full bg-[#0080FF]/20 text-[#60A5FA] text-xs font-bold tracking-widest mb-3">
                {categoryLabel} · {artwork.aspect || '3/4'}
              </span>
              <p className="text-lg font-bold text-white mb-2">
                {artwork.title}
              </p>
              <p className="text-xs text-white/60 leading-relaxed max-w-xs">
                <code className="text-[#FACC15]">public/images/works/{artwork.category}/</code> 폴더에 그림을 넣고{' '}
                <code className="text-[#FACC15]">portfolioData.js</code>의{' '}
                <code className="text-[#FACC15]">imageUrl</code>에 경로를 입력하면 이곳에 원본 이미지가 표시됩니다.
              </p>
            </div>
          )}
        </div>

        {/* Next Button */}
        <button
          type="button"
          disabled={!nextArtwork}
          onClick={() => nextArtwork && onSelectArtwork(nextArtwork)}
          className={`hidden sm:flex items-center justify-center w-11 h-11 rounded-full ml-4 flex-shrink-0 transition-all ${
            nextArtwork
              ? 'bg-white/10 hover:bg-[#0080FF] text-white cursor-pointer'
              : 'bg-white/5 text-white/20 cursor-not-allowed'
          }`}
          title="다음 작품 (→)"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Bottom Info Bar + Mobile Prev/Next */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white px-1"
      >
        <div className="text-left">
          <div className="flex items-baseline gap-2.5">
            <h3 className="text-base sm:text-lg font-bold text-white">
              {artwork.title}
            </h3>
            {artwork.year && (
              <span className="text-xs font-mono text-white/50">
                {artwork.year}
              </span>
            )}
          </div>
          {artwork.memo && (
            <p className="text-xs sm:text-sm text-white/70 mt-0.5">
              {artwork.memo}
            </p>
          )}
        </div>

        {/* Mobile Prev/Next Controls */}
        <div className="flex sm:hidden items-center justify-between gap-2 pt-2 border-t border-white/10">
          <button
            type="button"
            disabled={!prevArtwork}
            onClick={() => prevArtwork && onSelectArtwork(prevArtwork)}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 ${
              prevArtwork
                ? 'bg-white/15 text-white active:bg-[#0080FF]'
                : 'bg-white/5 text-white/25 cursor-not-allowed'
            }`}
          >
            <ChevronLeft size={16} />
            <span>이전 작품</span>
          </button>
          <button
            type="button"
            disabled={!nextArtwork}
            onClick={() => nextArtwork && onSelectArtwork(nextArtwork)}
            className={`flex-1 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 ${
              nextArtwork
                ? 'bg-white/15 text-white active:bg-[#0080FF]'
                : 'bg-white/5 text-white/25 cursor-not-allowed'
            }`}
          >
            <span>다음 작품</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
