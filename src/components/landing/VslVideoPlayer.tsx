import { useEffect, useId, useRef, useState } from "react";
import { Play, Pause, Sparkles, Subtitles, Volume2, VolumeX } from "lucide-react";
import {
  pauseHeroVideo,
  pauseAiDemoVideo,
  PAUSE_VSL_VIDEO_EVENT,
} from "./HeroVideoPlayer";

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getCurrentTime: () => number;
  getDuration: () => number;
  loadModule?: (moduleName: string) => void;
  unloadModule?: (moduleName: string) => void;
  setOption?: (module: string, option: string, value: unknown) => void;
  destroy: () => void;
}

interface VslVideoPlayerProps {
  videoId: string;
  title?: string;
  className?: string;
}

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeIframeApi(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve();
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<void>((resolve) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previousCallback) previousCallback();
      resolve();
    };

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function VslVideoPlayer({
  videoId,
  title = "NC CRM — Apresentação Oficial",
  className = "",
}: VslVideoPlayerProps) {
  const rawId = useId();
  const playerElementId = `yt-vsl-${rawId.replace(/:/g, "")}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const isInViewRef = useRef(false);
  const userPausedRef = useRef(false);
  const userUnmutedRef = useRef(false);

  const [shouldInitPlayer, setShouldInitPlayer] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  // Inicializa a API e o iframe do YouTube apenas quando a seção se aproxima da viewport
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setShouldInitPlayer(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "450px 0px", threshold: 0 }
    );

    preloadObserver.observe(container);
    return () => preloadObserver.disconnect();
  }, []);

  // Escuta evento externo para pausar a VSL caso outro vídeo com áudio seja iniciado
  useEffect(() => {
    const handleExternalPause = () => {
      if (playerRef.current) {
        userPausedRef.current = true;
        try {
          playerRef.current.pauseVideo();
        } catch {
          // Ignora se o iframe já estiver sendo desmontado
        }
      }
    };
    window.addEventListener(PAUSE_VSL_VIDEO_EVENT, handleExternalPause);
    return () => window.removeEventListener(PAUSE_VSL_VIDEO_EVENT, handleExternalPause);
  }, []);

  useEffect(() => {
    if (!shouldInitPlayer) return;
    let isMounted = true;

    loadYouTubeIframeApi().then(() => {
      if (!isMounted || !window.YT?.Player || playerRef.current) return;

      playerRef.current = new window.YT.Player(playerElementId, {
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          cc_load_policy: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (!isMounted) return;
            const player = event.target;
            player.mute();
            setIsMuted(true);
            setIsReady(true);
            const dur = player.getDuration();
            if (dur > 0) setDurationSec(dur);

            if (isInViewRef.current && !userPausedRef.current) {
              pauseHeroVideo();
              pauseAiDemoVideo();
              player.playVideo();
            }
          },
          onStateChange: (event) => {
            if (!isMounted) return;
            const YTState = window.YT?.PlayerState;
            const state = event.data;
            if (state === (YTState?.PLAYING ?? 1)) {
              pauseHeroVideo();
              pauseAiDemoVideo();
              setHasStarted(true);
              setIsPlaying(true);
              setIsBuffering(false);
              const dur = event.target.getDuration();
              if (dur > 0) setDurationSec(dur);
            } else if (state === (YTState?.BUFFERING ?? 3)) {
              setIsBuffering(true);
            } else if (
              state === (YTState?.PAUSED ?? 2) ||
              state === (YTState?.ENDED ?? 0)
            ) {
              setIsPlaying(false);
              setIsBuffering(false);
              if (state === (YTState?.ENDED ?? 0)) {
                setProgressPercent(100);
              }
            }
          },
        },
      });
    });

    return () => {
      isMounted = false;
      if (playerRef.current) {
        try {
          playerRef.current.pauseVideo();
          playerRef.current.destroy();
        } catch {
          // Ignora erros de limpeza caso o iframe já tenha sido desmontado
        }
        playerRef.current = null;
      }
    };
  }, [shouldInitPlayer, playerElementId, videoId]);

  // Autoplay ao rolar até o vídeo e pausa automática ao sair da visualização
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isInViewRef.current = entry.isIntersecting;
          const player = playerRef.current;
          if (!player || !isReady) return;

          if (entry.isIntersecting) {
            if (!userPausedRef.current) {
              pauseHeroVideo();
              pauseAiDemoVideo();
              if (!userUnmutedRef.current) {
                player.mute();
                setIsMuted(true);
              }
              player.playVideo();
            }
          } else {
            player.pauseVideo();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [isReady]);

  // Atualiza barra de progresso real (linear, correspondendo exatamente à posição do vídeo)
  useEffect(() => {
    if (!isPlaying || !isReady) return;

    const interval = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;

      try {
        const current = player.getCurrentTime();
        const duration = player.getDuration();
        if (duration > 0) {
          const linearPercent = Math.min(Math.max((current / duration) * 100, 0), 100);
          setProgressPercent(linearPercent);
          setCurrentTimeSec(current);
          setDurationSec(duration);
        }
      } catch {
        // Ignora leituras transitórias antes do player estar pronto
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [isPlaying, isReady]);

  const toggleCaptions = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const player = playerRef.current;
    if (!player || !isReady) return;

    const next = !captionsEnabled;
    try {
      if (next) {
        player.loadModule?.("captions");
        player.setOption?.("captions", "track", { languageCode: "pt" });
      } else {
        player.unloadModule?.("captions");
      }
    } catch {
      // Caso o vídeo não possua legendas disponíveis, preserva o player sem erro
    }
    setCaptionsEnabled(next);
  };

  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const player = playerRef.current;
    if (!player || !isReady) return;

    if (isMuted) {
      userUnmutedRef.current = true;
      player.unMute();
      setIsMuted(false);
      if (!isPlaying) {
        userPausedRef.current = false;
        pauseHeroVideo();
        pauseAiDemoVideo();
        player.playVideo();
      }
    } else {
      userUnmutedRef.current = false;
      player.mute();
      setIsMuted(true);
    }
  };

  const togglePlayPause = () => {
    const player = playerRef.current;
    if (!player || !isReady) {
      userPausedRef.current = false;
      setShouldInitPlayer(true);
      return;
    }

    if (isPlaying) {
      userPausedRef.current = true;
      player.pauseVideo();
    } else {
      userPausedRef.current = false;
      pauseHeroVideo();
      pauseAiDemoVideo();
      setHasStarted(true);
      player.playVideo();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      togglePlayPause();
    }
  };

  const statusLabel = isPlaying
    ? "Reproduzindo"
    : isBuffering
      ? "Carregando"
      : hasStarted
        ? "Pausado"
        : "Pronto";

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={title}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`group relative w-full rounded-2xl nc-vsl-shell overflow-hidden font-sans outline-none focus-visible:ring-2 focus-visible:ring-primary/60 transition-all duration-300 ${className}`}
    >
      {/* Linha arquitetural sutil no topo da moldura */}
      <div className="h-px w-full nc-hairline-top" aria-hidden="true" />

      {/* Barra Superior Executiva */}
      <div className="flex items-center justify-between gap-2 border-b border-white/8 bg-[#121215] px-3.5 sm:px-5 py-3 text-[11px] text-muted-foreground select-none">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="hidden sm:flex gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span className="font-mono text-[11px] font-semibold text-white/90 tracking-wide uppercase flex items-center gap-2 truncate">
            <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="truncate">{title}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {durationSec > 0 && hasStarted && (
            <span className="hidden sm:inline font-mono text-[11px] text-white/60 tabular-nums">
              {formatTime(currentTimeSec)} / {formatTime(durationSec)}
            </span>
          )}
          <div className="flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] font-mono text-white/95 font-medium">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-primary ${
                isPlaying ? "animate-pulse" : "opacity-45"
              }`}
            />
            <span>{statusLabel}</span>
          </div>
        </div>
      </div>

      {/* Container 16:9 com bloqueio de menus nativos do YouTube */}
      <div className="relative aspect-video w-full bg-[#070709] select-none overflow-hidden">
        <div
          id={playerElementId}
          className="h-full w-full pointer-events-none"
        />

        {/* Camada interativa exclusiva para Play / Pause */}
        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={isPlaying ? "Pausar apresentação" : "Reproduzir apresentação"}
          title={isPlaying ? "Clique para pausar" : "Clique para reproduzir"}
          className={`absolute inset-0 z-10 flex w-full h-full items-center justify-center cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${
            !hasStarted || !isPlaying
              ? "bg-black/50"
              : "bg-transparent"
          }`}
        >
          {!hasStarted || !isPlaying ? (
            <div className="flex flex-col items-center gap-3 px-4">
              <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-white/25 bg-[var(--primary-cta)] text-white shadow-2xl transition-transform duration-200 group-hover:scale-105">
                <Play className="h-7 w-7 sm:h-9 sm:w-9 translate-x-0.5 fill-white text-white" />
              </div>
              <span className="rounded-full border border-white/15 bg-black/80 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-white">
                {hasStarted ? "Continuar apresentação" : "Assistir apresentação (~2m30s)"}
              </span>
            </div>
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <Pause className="h-6 w-6 fill-white text-white" />
            </div>
          )}
        </button>

        {/* Controles acessíveis de legendas e áudio no canto inferior direito (sem cobrir o rosto) */}
        {isPlaying && (
          <div className="absolute bottom-5 right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={toggleCaptions}
              aria-pressed={captionsEnabled}
              aria-label={captionsEnabled ? "Desativar legendas quando disponíveis" : "Ativar legendas quando disponíveis"}
              title="Legendas (quando disponibilizadas pelo YouTube)"
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-mono font-semibold shadow-xl backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                captionsEnabled
                  ? "border-primary/60 bg-[#121216]/95 text-white"
                  : "border-white/20 bg-black/75 text-white/85 hover:border-white/40"
              }`}
            >
              <Subtitles className="h-4 w-4 text-primary shrink-0" />
              <span>CC</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={!isMuted}
              aria-label={isMuted ? "Ativar som do vídeo" : "Silenciar vídeo"}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-xl backdrop-blur-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isMuted
                  ? "border-primary/60 bg-[#121216]/95 text-white hover:border-primary"
                  : "border-white/20 bg-black/75 text-white/90 hover:border-white/40"
              }`}
            >
              {isMuted ? (
                <>
                  <Volume2 className="h-4 w-4 text-primary shrink-0" />
                  <span>Ativar som</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-white/80 shrink-0" />
                  <span>Silenciar</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Barra de progresso real (posição linear exata do vídeo) */}
        <div
          role="progressbar"
          aria-label="Progresso da apresentação"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progressPercent)}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1.5 bg-white/12"
        >
          <div
            className="h-full bg-primary transition-[width] duration-200 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
