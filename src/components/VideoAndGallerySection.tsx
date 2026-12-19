import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Maximize2, Play, Upload, Video as VideoIcon, X } from 'lucide-react';
import type { QuickEditTarget, SiteConfig } from '../types/site';
import { useInViewReveal } from '../hooks/useScrollEffects';
import { useResolvedVideoUrl } from '../hooks/useResolvedVideoUrl';
import { parseVideoUrl } from '../utils/media';
import { formatFileSize } from '../utils/videoStorage';
import { EditableMediaOverlay, SafeImage } from './EditableElements';

interface VideoAndGallerySectionProps {
  config: SiteConfig;
  isEditMode: boolean;
  onQuickEdit: (target: QuickEditTarget) => void;
  onOpenEditorVideo: () => void;
  onOpenLightbox: (url: string, title: string, subtitle?: string) => void;
}

export const VideoAndGallerySection: React.FC<VideoAndGallerySectionProps> = ({
  config,
  isEditMode,
  onQuickEdit,
  onOpenEditorVideo,
  onOpenLightbox,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackError, setPlaybackError] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { ref, isVisible } = useInViewReveal<HTMLElement>(0.1);
  const parsed = parseVideoUrl(config.video.url);
  const resolved = useResolvedVideoUrl(config.video.url);

  const isBrokenUpload =
    parsed.kind === 'direct' && (resolved.isExpiredBlob || resolved.missingStoredVideo);

  useEffect(() => {
    setPlaybackError('');
    if (parsed.kind === 'empty') {
      setIsPlaying(false);
    }
  }, [config.video.url, parsed.kind]);

  useEffect(() => {
    if (!isPlaying || parsed.kind !== 'direct' || !resolved.playableUrl || !videoRef.current) {
      return;
    }
    const el = videoRef.current;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser may block unmuted autoplay; controls stay visible so user can tap Play directly.
      });
    }
  }, [isPlaying, parsed.kind, resolved.playableUrl]);

  return (
    <section
      id="video"
      ref={ref}
      className="py-16 md:py-24 bg-[#1F3F29] text-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 reveal-base ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#F4A58C] tracking-wide mb-2">
              {config.video.kicker}
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold text-white">
              {config.video.title}
            </h2>
            <p className="mt-2.5 text-sm text-[#D5E3D8] leading-relaxed">
              {config.video.description}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenEditorVideo}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-bold text-white border border-white/35 hover:bg-[#B81D2C] hover:border-[#B81D2C] rounded-sm transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <VideoIcon className="w-4 h-4" />
            <span>{parsed.kind === 'empty' ? 'Gắn video dự án' : 'Thay đổi video'}</span>
          </button>
        </div>

        {/* Cinema Stage */}
        <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-[#102116] border border-white/15">
          {isPlaying && parsed.kind !== 'empty' ? (
            <div className="relative w-full h-full bg-black">
              {parsed.kind === 'direct' ? (
                resolved.loading ? (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/85 px-6 text-center">
                    <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mb-3" />
                    <p className="text-sm font-medium">Đang tải video...</p>
                  </div>
                ) : isBrokenUpload || playbackError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#102116] text-white px-6 text-center">
                    <AlertCircle className="w-10 h-10 text-[#F4A58C] mb-3" />
                    <p className="font-display text-base md:text-lg font-bold">
                      {playbackError
                        ? 'Không thể phát định dạng video này'
                        : 'Video tải lên trước đó đã hết hạn phiên trình duyệt'}
                    </p>
                    <p className="mt-1.5 text-xs md:text-sm text-[#D5E3D8] max-w-md leading-relaxed">
                      {playbackError
                        ? playbackError
                        : 'Vui lòng tải lại tệp video (nay đã được lưu bền vững ngay trong trình duyệt) hoặc dán đường dẫn YouTube / MP4.'}
                    </p>
                    <button
                      type="button"
                      onClick={onOpenEditorVideo}
                      className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs md:text-sm font-bold bg-[#B81D2C] hover:bg-[#A00009] text-white rounded-sm transition-colors cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Tải lại video</span>
                    </button>
                  </div>
                ) : (
                  <video
                    ref={videoRef}
                    key={resolved.playableUrl}
                    src={resolved.playableUrl}
                    poster={config.video.posterUrl}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    onError={() =>
                      setPlaybackError(
                        'Trình duyệt không giải mã được video này. Hãy dùng tệp .MP4 (H.264) / .WebM hoặc dán link YouTube.'
                      )
                    }
                    className="w-full h-full object-contain bg-black"
                  />
                )
              ) : (
                <iframe
                  src={parsed.embedUrl}
                  title={config.video.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setPlaybackError('');
                }}
                aria-label="Đóng video"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#B81D2C] flex items-center justify-center cursor-pointer z-20"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <SafeImage
                src={config.video.posterUrl}
                alt={config.video.title}
                className="w-full h-full object-cover opacity-85"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#102116]/85 via-[#102116]/25 to-transparent"
              />
              <EditableMediaOverlay
                active={isEditMode}
                kind="video"
                label="Đổi video / ảnh bìa"
                onClick={onOpenEditorVideo}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                {isBrokenUpload ? (
                  <div className="max-w-md bg-[#102116]/85 backdrop-blur-xs border border-[#F4A58C]/40 rounded-sm px-5 py-4">
                    <div className="inline-flex items-center gap-2 text-[#F4A58C] text-xs font-bold mb-1.5">
                      <AlertCircle className="w-4 h-4" />
                      <span>Cần tải lại tệp video</span>
                    </div>
                    <p className="text-xs text-[#D5E3D8] leading-relaxed">
                      Video cũ được lưu tạm nên đã mất sau khi tải lại trang. Bấm nút bên dưới để
                      tải lại (phiên bản mới sẽ tự lưu bền vững).
                    </p>
                    <button
                      type="button"
                      onClick={onOpenEditorVideo}
                      className="mt-3.5 inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-[#B81D2C] hover:bg-[#A00009] text-white rounded-sm transition-colors cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Tải lại video ngay</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (parsed.kind === 'empty') {
                          onOpenEditorVideo();
                        } else {
                          setPlaybackError('');
                          setIsPlaying(true);
                        }
                      }}
                      aria-label="Phát video"
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#B81D2C] text-white hover:bg-[#A00009] hover:scale-105 flex items-center justify-center transition-all shadow-2xl cursor-pointer"
                    >
                      <Play className="w-6 h-6 md:w-7 md:h-7 fill-current ml-1" />
                    </button>
                    <p className="mt-4 text-xs md:text-sm font-semibold text-white/95">
                      {parsed.kind === 'empty'
                        ? 'Nhấn để dán link YouTube, Vimeo, MP4 hoặc tải video từ máy'
                        : resolved.fileMeta
                          ? `${resolved.fileMeta.name} · ${formatFileSize(resolved.fileMeta.size)}`
                          : config.video.durationLabel}
                    </p>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        {/* Quick Gallery Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {config.gallery.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onOpenLightbox(item.imageUrl, item.title, item.category)}
              className="relative aspect-[16/10] overflow-hidden rounded-sm border border-white/15 bg-[#102116] media-hover-zoom group cursor-pointer"
            >
              <SafeImage
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-10">
                <p className="text-[11px] text-[#F4A58C] font-semibold">{item.category}</p>
                <p className="text-xs font-bold text-white line-clamp-1">{item.title}</p>
              </div>
              <span className="absolute bottom-3 right-3 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <EditableMediaOverlay
                active={isEditMode}
                kind="image"
                label="Đổi ảnh"
                onClick={() =>
                  onQuickEdit({
                    type: 'image',
                    path: `gallery.${idx}.imageUrl`,
                    label: `Ảnh thư viện: ${item.title}`,
                    currentValue: item.imageUrl,
                  })
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
