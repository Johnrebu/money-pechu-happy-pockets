import React, { useEffect } from "react";
import { X, Youtube, Eye, Clock, ArrowRight, ExternalLink } from "lucide-react";

export interface VideoData {
  id: string;
  titleTa: string;
  titleEn: string;
  duration: string;
  views: string;
  channel: string;
  thumbnail: string;
  url: string;
  embedId?: string;
}

interface VideoPreviewModalProps {
  video: VideoData | null;
  onClose: () => void;
}

export function VideoPreviewModal({ video, onClose }: VideoPreviewModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && video) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Video Preview Modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#26352D]/40 backdrop-blur-sm animate-in fade-in-0 duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E5EDE7] bg-white shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#E5EDE7] bg-[#F8FAF8]">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <Youtube className="w-4 h-4" />
            </span>
            <div>
              <span className="text-[11px] font-bold text-[#16A34A] uppercase tracking-wider block font-sans">
                {video.channel}
              </span>
              <h3 className="font-tamil text-sm font-bold text-[#26352D] truncate max-w-md">
                {video.titleTa}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#64748B] hover:text-[#26352D] hover:bg-stone-100 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Container */}
        <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
          {video.embedId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.embedId}?autoplay=1`}
              title={video.titleTa}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={video.thumbnail}
                alt={video.titleTa}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-slate-950/40 flex flex-col items-center justify-center text-center p-6 text-white space-y-3">
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-xl hover:scale-110 transition-all cursor-pointer"
                >
                  <Youtube className="w-8 h-8 fill-current" />
                </a>
                <p className="font-tamil text-sm font-semibold max-w-md drop-shadow">
                  YouTube-ல் இந்த முழுமையான காணொளியை நேரடியாகக் காண கீழே உள்ள பொத்தானை அழுத்தவும்:
                </p>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold font-tamil shadow-md hover:scale-105 transition-all cursor-pointer"
                >
                  <span>YouTube-ல் காண (Watch Video)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Video Details & Meta */}
        <div className="p-5 sm:p-6 bg-white space-y-3">
          <div className="flex items-center gap-3 text-xs text-[#64748B] font-mono">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" /> {video.views}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {video.duration}
            </span>
            <span>•</span>
            <span className="text-[#16A34A] font-bold font-sans">
              ஆனந்த் சீனிவாசன் பிரத்யேக அலசல்
            </span>
          </div>

          <h2 className="font-tamil text-base sm:text-lg font-bold text-[#26352D] leading-snug">
            {video.titleTa}
          </h2>

          <p className="text-xs text-[#64748B] font-sans">
            {video.titleEn}
          </p>

          <div className="pt-3 border-t border-[#E5EDE7] flex items-center justify-between">
            <a
              href="https://www.youtube.com/@MoneyPechu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#16A34A] hover:underline font-tamil flex items-center gap-1"
            >
              <span>அனைத்து காணொளிகள் (Money Pechu Channel)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl border border-[#E5EDE7] bg-[#F8FAF8] text-xs font-bold text-[#26352D] hover:bg-stone-100 transition-colors cursor-pointer"
            >
              மூடுக (Close)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
