import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import heroManifest from '../generated/heroFrames.json';
import { buildGeneralEnquiryUrl } from '../data/business';

interface CachedFrame {
  img: HTMLImageElement;
  lastUsed: number;
}

const DESKTOP_FRAMES: string[] = heroManifest.desktop;
const MOBILE_FRAMES: string[] = heroManifest.mobile;

export function HeroSequence() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [initialReady, setInitialReady] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [hasFatalError, setHasFatalError] = useState<boolean>(false);
  const [sequenceProgress, setSequenceProgress] = useState<number>(0);

  const frames = isMobileViewport ? MOBILE_FRAMES : DESKTOP_FRAMES;
  const totalFrames = frames.length;

  // Mutable animation & LRU frame cache refs
  const cacheRef = useRef<Map<number, CachedFrame>>(new Map());
  const inFlightRef = useRef<Set<number>>(new Set());
  const failedRef = useRef<Set<number>>(new Set());
  const tickRef = useRef<number>(0);
  const targetFrameRef = useRef<number>(0);
  const renderedFrameRef = useRef<number>(-1);
  const smoothFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const isMountedRef = useRef<boolean>(true);

  useEffect(() => {
    const mqWidth = window.matchMedia('(max-width: 767px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncViewport = () => setIsMobileViewport(mqWidth.matches);
    const syncMotion = () => setPrefersReducedMotion(mqMotion.matches);

    syncViewport();
    syncMotion();

    mqWidth.addEventListener('change', syncViewport);
    mqMotion.addEventListener('change', syncMotion);
    return () => {
      mqWidth.removeEventListener('change', syncViewport);
      mqMotion.removeEventListener('change', syncMotion);
    };
  }, []);

  const drawFrameOnCanvas = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas || totalFrames === 0) return false;

      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return false;

      // Pick exact frame if cached, otherwise nearest already-decoded frame (never blank)
      let entry = cacheRef.current.get(frameIndex);
      let usedIndex = frameIndex;

      if (!entry || !entry.img.complete || entry.img.naturalWidth === 0) {
        let bestDist = Infinity;
        for (const [idx, cached] of cacheRef.current.entries()) {
          if (cached.img.complete && cached.img.naturalWidth > 0) {
            const dist = Math.abs(idx - frameIndex);
            if (dist < bestDist) {
              bestDist = dist;
              entry = cached;
              usedIndex = idx;
            }
          }
        }
      }

      if (!entry || !entry.img.complete || entry.img.naturalWidth === 0) {
        return false;
      }

      tickRef.current += 1;
      entry.lastUsed = tickRef.current;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = canvas.clientWidth;
      const cssHeight = canvas.clientHeight;
      if (cssWidth === 0 || cssHeight === 0) return false;

      const targetW = Math.round(cssWidth * dpr);
      const targetH = Math.round(cssHeight * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const iw = entry.img.naturalWidth;
      const ih = entry.img.naturalHeight;
      const viewportAspect = targetW / targetH;
      const imageAspect = iw / ih;

      // Warm dark bronze studio backdrop matching the frames' perimeter
      ctx.fillStyle = '#140F0B';
      ctx.fillRect(0, 0, targetW, targetH);

      // On wide screens (>= 1.52 aspect), fill edge-to-edge cleanly without cropping baked-in text.
      // On narrower screens & portrait mobile, preserve full 16:9 width so neither the bride nor "Latha BEAUTY MAKEOVER" clips.
      let drawW: number;
      let drawH: number;

      if (viewportAspect >= 1.52) {
        const scale = Math.max(targetW / iw, targetH / ih);
        drawW = iw * scale;
        drawH = ih * scale;
      } else {
        const scale = Math.min(targetW / iw, targetH / ih);
        drawW = iw * scale;
        drawH = ih * scale;
      }

      const drawX = (targetW - drawW) / 2;
      const drawY = (targetH - drawH) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(entry.img, drawX, drawY, drawW, drawH);

      // On portrait/narrow screens, gently feather top & bottom edges of the 16:9 frame into #140F0B
      if (viewportAspect < imageAspect - 0.15 && drawY > 4) {
        const feather = Math.max(28, drawH * 0.16);
        const topGrad = ctx.createLinearGradient(0, drawY - 1, 0, drawY + feather);
        topGrad.addColorStop(0, 'rgba(20, 15, 11, 1)');
        topGrad.addColorStop(0.4, 'rgba(20, 15, 11, 0.72)');
        topGrad.addColorStop(1, 'rgba(20, 15, 11, 0)');
        ctx.fillStyle = topGrad;
        ctx.fillRect(drawX, drawY - 1, drawW, feather + 1);

        const botGrad = ctx.createLinearGradient(0, drawY + drawH - feather, 0, drawY + drawH + 1);
        botGrad.addColorStop(0, 'rgba(20, 15, 11, 0)');
        botGrad.addColorStop(0.6, 'rgba(20, 15, 11, 0.72)');
        botGrad.addColorStop(1, 'rgba(20, 15, 11, 1)');
        ctx.fillStyle = botGrad;
        ctx.fillRect(drawX, drawY + drawH - feather, drawW, feather + 1);
      }

      renderedFrameRef.current = usedIndex;
      return true;
    },
    [totalFrames]
  );

  // Evict distant non-anchor frames so mobile/low-RAM devices stay smooth
  const evictDistantFrames = useCallback(
    (anchorCenter: number) => {
      const maxCached = isMobileViewport ? 64 : 110;
      if (cacheRef.current.size <= maxCached) return;

      const lastIndex = totalFrames - 1;
      const anchorStep = Math.max(8, Math.floor(totalFrames / 18));

      const candidates: Array<{ idx: number; dist: number; lastUsed: number }> = [];
      for (const [idx, item] of cacheRef.current.entries()) {
        if (idx === 0 || idx === lastIndex || idx % anchorStep === 0) continue;
        const dist = Math.abs(idx - anchorCenter);
        if (dist > (isMobileViewport ? 22 : 42)) {
          candidates.push({ idx, dist, lastUsed: item.lastUsed });
        }
      }

      candidates.sort((a, b) => b.dist - a.dist || a.lastUsed - b.lastUsed);

      for (const cand of candidates) {
        if (cacheRef.current.size <= maxCached) break;
        const item = cacheRef.current.get(cand.idx);
        if (item) {
          item.img.src = '';
          cacheRef.current.delete(cand.idx);
        }
      }
    },
    [isMobileViewport, totalFrames]
  );

  const loadFrame = useCallback(
    (index: number): Promise<void> => {
      if (index < 0 || index >= totalFrames) return Promise.resolve();
      if (cacheRef.current.has(index) || inFlightRef.current.has(index)) {
        return Promise.resolve();
      }

      inFlightRef.current.add(index);
      return new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';

        const finish = () => {
          inFlightRef.current.delete(index);
          resolve();
        };

        img.onload = () => {
          if (!isMountedRef.current) return finish();
          tickRef.current += 1;
          cacheRef.current.set(index, { img, lastUsed: tickRef.current });
          evictDistantFrames(targetFrameRef.current);
          if (Math.abs(index - targetFrameRef.current) <= 2) {
            drawFrameOnCanvas(targetFrameRef.current);
          }
          finish();
        };

        img.onerror = () => {
          failedRef.current.add(index);
          if (index === 0 && failedRef.current.size > 4) {
            setHasFatalError(true);
          }
          finish();
        };

        img.src = frames[index];
      });
    },
    [drawFrameOnCanvas, evictDistantFrames, frames, totalFrames]
  );

  // Preload initial sequence & anchor keyframes cleanly
  useEffect(() => {
    isMountedRef.current = true;
    cacheRef.current.clear();
    inFlightRef.current.clear();
    failedRef.current.clear();
    renderedFrameRef.current = -1;

    if (totalFrames === 0) {
      setHasFatalError(true);
      setInitialReady(true);
      return;
    }

    let cancelled = false;
    const initialBufferCount = Math.min(totalFrames, isMobileViewport ? 14 : 20);
    const anchorStep = Math.max(8, Math.floor(totalFrames / 18));

    const runInitialLoad = async () => {
      // Load frame 0 & final frame immediately so hero & reduced-motion states never wait
      await Promise.all([loadFrame(0), loadFrame(totalFrames - 1)]);
      if (cancelled) return;

      const startIdx = prefersReducedMotion ? totalFrames - 1 : 0;
      targetFrameRef.current = startIdx;
      smoothFrameRef.current = startIdx;
      drawFrameOnCanvas(startIdx);
      setInitialReady(true);

      // Load initial forward buffer in small concurrent batches
      const priorityQueue: number[] = [];
      for (let i = 1; i < initialBufferCount; i++) priorityQueue.push(i);
      for (let i = anchorStep; i < totalFrames - 1; i += anchorStep) {
        if (!priorityQueue.includes(i)) priorityQueue.push(i);
      }

      const concurrency = isMobileViewport ? 4 : 6;
      let cursor = 0;
      let done = 2;
      const totalInitial = priorityQueue.length + 2;

      const worker = async () => {
        while (!cancelled && cursor < priorityQueue.length) {
          const idx = priorityQueue[cursor++];
          await loadFrame(idx);
          done += 1;
          if (!cancelled) {
            setLoadProgress(Math.min(100, Math.round((done / totalInitial) * 100)));
          }
        }
      };

      await Promise.all(Array.from({ length: concurrency }, worker));
      if (!cancelled) setLoadProgress(100);

      // On desktop, gently warm remaining frames in idle background batches without blocking UI
      if (!isMobileViewport && !prefersReducedMotion && !cancelled) {
        const remaining: number[] = [];
        for (let i = 0; i < totalFrames; i++) {
          if (!cacheRef.current.has(i)) remaining.push(i);
        }
        let rCursor = 0;
        const bgWorker = async () => {
          while (!cancelled && rCursor < remaining.length) {
            const idx = remaining[rCursor++];
            await loadFrame(idx);
          }
        };
        await Promise.all(Array.from({ length: 4 }, bgWorker));
      }
    };

    runInitialLoad();

    return () => {
      cancelled = true;
      isMountedRef.current = false;
      for (const item of cacheRef.current.values()) {
        item.img.src = '';
      }
      cacheRef.current.clear();
    };
  }, [drawFrameOnCanvas, isMobileViewport, loadFrame, prefersReducedMotion, totalFrames]);

  // Preload tight window around scroll position on demand
  const prefetchAround = useCallback(
    (center: number) => {
      const radius = isMobileViewport ? 10 : 18;
      for (let offset = 0; offset <= radius; offset++) {
        const forward = center + offset;
        const backward = center - offset;
        if (forward < totalFrames) void loadFrame(forward);
        if (offset > 0 && backward >= 0) void loadFrame(backward);
      }
    },
    [isMobileViewport, loadFrame, totalFrames]
  );

  // Scroll listener -> smooth rAF frame scrubbing (bidirectional)
  useEffect(() => {
    if (totalFrames === 0 || prefersReducedMotion) return;

    const tickAnimation = () => {
      const diff = targetFrameRef.current - smoothFrameRef.current;
      if (Math.abs(diff) < 0.25) {
        smoothFrameRef.current = targetFrameRef.current;
        const exact = Math.round(smoothFrameRef.current);
        if (exact !== renderedFrameRef.current) {
          drawFrameOnCanvas(exact);
        }
        rafRef.current = null;
        return;
      }

      smoothFrameRef.current += diff * 0.28;
      const nextIdx = Math.max(0, Math.min(totalFrames - 1, Math.round(smoothFrameRef.current)));
      if (nextIdx !== renderedFrameRef.current) {
        drawFrameOnCanvas(nextIdx);
      }
      rafRef.current = window.requestAnimationFrame(tickAnimation);
    };

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollableDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollableDistance));

      setSequenceProgress(rawProgress);

      const nextTarget = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(rawProgress * (totalFrames - 1)))
      );
      targetFrameRef.current = nextTarget;
      prefetchAround(nextTarget);

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tickAnimation);
      }
    };

    const handleResize = () => {
      drawFrameOnCanvas(Math.round(smoothFrameRef.current));
      handleScroll();
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [drawFrameOnCanvas, prefersReducedMotion, prefetchAround, totalFrames]);

  const fallbackFrameUrl = prefersReducedMotion
    ? heroManifest.lastDesktopFrame ?? '/frames/desktop/ezgif-frame-240.webp'
    : heroManifest.firstDesktopFrame ?? '/frames/desktop/ezgif-frame-001.webp';

  const revealReached = prefersReducedMotion || sequenceProgress >= 0.85;

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Latha Beauty Makeover cinematic introduction"
      className={`relative w-full bg-[#140F0B] ${
        prefersReducedMotion ? 'h-[100dvh]' : 'h-[360vh] md:h-[440vh]'
      }`}
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#140F0B]">
        {/* Portrait/narrow viewport subtle studio eyebrow above cinema stage (no duplicate brand logo) */}
        <div className="hero-portrait-only pointer-events-none relative z-10 mb-4 flex-col items-center px-6 text-center">
          <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#EAD5B1]/85 sm:text-xs">
            Nandyala · Andhra Pradesh
          </span>
          <span className="mt-2 h-px w-12 bg-[#C6A16B]/50" aria-hidden="true" />
        </div>

        {/* Main Canvas or Static Fallback */}
        <div className="hero-stage-frame">
          {!hasFatalError ? (
            <canvas
              ref={canvasRef}
              className="block h-full w-full"
              aria-label="Cinematic bridal makeup transformation sequence for Latha Beauty Makeover"
            />
          ) : (
            <img
              src={fallbackFrameUrl}
              alt="Latha Beauty Makeover bridal beauty portrait"
              className="h-full w-full object-contain md:object-cover"
            />
          )}

          {/* Immediate first-frame visual layer until canvas paints frame 0 */}
          {!initialReady && !hasFatalError && (
            <img
              src={
                isMobileViewport
                  ? heroManifest.firstMobileFrame ?? fallbackFrameUrl
                  : heroManifest.firstDesktopFrame ?? fallbackFrameUrl
              }
              alt="Latha Beauty Makeover opening portrait"
              className="absolute inset-0 h-full w-full object-contain md:object-cover"
            />
          )}
        </div>

        {/* Portrait/narrow viewport contextual footer below cinema stage */}
        <div className="hero-portrait-only relative z-10 mt-6 flex-col items-center px-6 text-center">
          <p className="font-editorial text-xl italic text-[#FFF9F6]/90 sm:text-2xl">
            Bridal, Skincare &amp; Beauty Studio
          </p>
          <p className="mt-1.5 text-xs tracking-wide text-[#FFF9F6]/60 sm:text-sm">
            NGO&apos;s Colony, Lalitanagar · Nandyala
          </p>
        </div>

        {/* Minimal Loading Progress Indicator (disappears cleanly once buffered) */}
        {!initialReady && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute inset-x-0 bottom-16 z-20 flex flex-col items-center gap-2 transition-opacity duration-500"
          >
            <span className="font-editorial text-lg tracking-wider text-[#EAD5B1]">
              Latha Beauty Makeover
            </span>
            <div className="h-[2px] w-36 overflow-hidden rounded-full bg-[#FFF9F6]/15">
              <div
                className="h-full bg-[#C6A16B] transition-all duration-300"
                style={{ width: `${Math.max(18, loadProgress)}%` }}
              />
            </div>
          </div>
        )}

        {/* Bottom Subtle Scroll Cue & Revealed Action (never covers face or baked-in wordmark) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-8 md:bottom-7">
          {/* Subtle scroll prompt while scrubbing */}
          <div
            className={`flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#FFF9F6]/75 transition-opacity duration-500 sm:text-xs ${
              revealReached ? 'hidden' : 'opacity-100'
            }`}
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#C6A16B]/45 bg-[#140F0B]/55 backdrop-blur-sm">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#EAD5B1]" aria-hidden="true" />
            </span>
            <span>Scroll to reveal</span>
          </div>

          {/* Subtle CTA & Explore link appearing smoothly once finale frame is revealed */}
          <div
            className={`pointer-events-auto flex w-full items-center justify-center gap-2.5 transition-all duration-500 md:ml-auto md:w-auto md:justify-end md:gap-3 ${
              revealReached
                ? 'translate-y-0 opacity-100'
                : 'pointer-events-none translate-y-3 opacity-0'
            }`}
          >
            <a
              href="#about"
              className="whitespace-nowrap rounded-full border border-[#FFF9F6]/30 bg-[#140F0B]/70 px-4 py-2 text-xs font-medium tracking-wide text-[#FFF9F6] backdrop-blur-md transition-colors hover:border-[#C6A16B] hover:bg-[#140F0B]/95"
            >
              Explore Studio
            </a>
            <a
              href={buildGeneralEnquiryUrl('bridal and beauty services')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#C6A16B] px-4 py-2 text-xs font-semibold tracking-wide text-[#140F0B] shadow-md transition-colors hover:bg-[#D8B67F]"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
