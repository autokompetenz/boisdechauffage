import { useEffect, useState } from 'react';
import { X, Play } from 'lucide-react';
import { PromoSettings } from '../types/shop';

function getEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v');
      if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&rel=0`;
    }
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.replace('/', '');
      if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&rel=0`;
    }
    if (u.hostname.includes('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}?autoplay=1&muted=1`;
    }
  } catch {
    return null;
  }
  return null;
}

function isMp4(url: string): boolean {
  return /\.mp4(\?|#|$)/i.test(url);
}

const SEEN_KEY = 'bs_promo_video_seen_v1';

export function PromoVideoSection({ promo }: { promo?: PromoSettings }) {
  const [open, setOpen] = useState(false);

  const enabled = !!(promo?.enabled && promo.videoUrl);

  useEffect(() => {
    if (!enabled) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY) === '1') return;
    } catch {
      // ignore
    }
    setOpen(true);
  }, [enabled]);

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* ignore */ }
  };

  const reopen = () => setOpen(true);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!enabled) return null;

  const embed = getEmbedUrl(promo!.videoUrl);
  const mp4 = isMp4(promo!.videoUrl);

  return (
    <>
      {/* Petit déclencheur discret */}
      <div className="border-y border-[#E4E4E7] bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <p className="text-sm text-[#52525B]">
            <span className="font-semibold text-[#18181B]">{promo!.title || 'Unser Holz in Aktion'}</span>
          </p>
          <button
            type="button"
            onClick={reopen}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#D4D4D8] bg-white px-4 py-2 text-sm font-semibold text-[#18181B] hover:bg-[#F8F7F4]"
          >
            <Play className="h-4 w-4 text-[#1E3A2F]" aria-hidden="true" />
            Video ansehen
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={promo!.title || 'Video'}>
          <button type="button" className="absolute inset-0 bg-slate-900/70" aria-label="Schließen" onClick={close} />
          <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl">
            <div className="flex items-center justify-between gap-3 bg-slate-950/90 px-4 py-3 text-white">
              <p className="truncate text-sm font-semibold">{promo!.title || 'Video'}</p>
              <button type="button" onClick={close} className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-white/10" aria-label="Schließen la vidéo">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              {embed ? (
                <iframe
                  src={embed}
                  title={promo!.title || 'Video'}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : mp4 ? (
                <video className="h-full w-full" controls autoPlay muted playsInline preload="metadata" poster={promo!.posterUrl || undefined}>
                  <source src={promo!.videoUrl} type="video/mp4" />
                  Ihr Browser unterstützt die Videowiedergabe nicht.
                </video>
              ) : (
                <video className="h-full w-full" controls autoPlay muted playsInline preload="metadata" poster={promo!.posterUrl || undefined} src={promo!.videoUrl} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
