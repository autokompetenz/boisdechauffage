import { PromoSettings } from '../types/shop';

function getEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v');
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.replace('/', '');
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (u.hostname.includes('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

function isMp4(url: string): boolean {
  return /\.mp4(\?|#|$)/i.test(url);
}

export function PromoVideoSection({ promo }: { promo?: PromoSettings }) {
  if (!promo?.enabled || !promo.videoUrl) return null;

  const embed = getEmbedUrl(promo.videoUrl);
  const mp4 = isMp4(promo.videoUrl);

  return (
    <section className="border-b border-slate-200 bg-slate-50" aria-label="Vidéo promotionnelle">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#164E38]">Vidéo</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {promo.title || 'Découvrez notre bois en vidéo'}
            </h2>
            {promo.text && <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{promo.text}</p>}
            {promo.ctaLabel && promo.ctaHref && (
              <a
                href={promo.ctaHref}
                className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#164E38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#113D2B]"
              >
                {promo.ctaLabel}
              </a>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-black shadow-sm">
              <div className="aspect-video w-full">
                {embed ? (
                  <iframe
                    src={embed}
                    title={promo.title || 'Vidéo promotionnelle'}
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : mp4 ? (
                  <video
                    className="h-full w-full"
                    controls
                    playsInline
                    preload="metadata"
                    poster={promo.posterUrl || undefined}
                  >
                    <source src={promo.videoUrl} type="video/mp4" />
                    Votre navigateur ne supporte pas la lecture vidéo.
                  </video>
                ) : (
                  <video
                    className="h-full w-full"
                    controls
                    playsInline
                    preload="metadata"
                    poster={promo.posterUrl || undefined}
                    src={promo.videoUrl}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
