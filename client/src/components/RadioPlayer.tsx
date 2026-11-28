import { publicAsset } from "@/lib/publicAssets";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const TRACK_HISTORY_KEY = "radio-zigomar-track-history";
const MAX_TRACK_HISTORY = 5;
const STREAM_URL = "https://stream.surfernetwork.com/t6arvo56ldlvv";
const METADATA_URL =
  "https://api.zeno.fm/mounts/metadata/subscribe/t6arvo56ldlvv";

// Image de secours déjà disponible sur le site Radio Zigomar.
const DEFAULT_COVER = publicAsset("assets/zigomar-logo.jpg");

// Les pochettes sont servies directement par GitHub Pages.
// Remplacer un fichier dans le dépôt, sans modifier son nom ni son emplacement,
// met automatiquement à jour la pochette utilisée par le lecteur.
const PROGRAM_COVER_RULES = [
  {
    names: ["destination pop", "destinationpop", "dj clara nova"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/Destination%20POP%20(%C3%A9pisode%201).jpg",
  },
  {
    names: ["نوّار عشيّة", "نوّارعشيّة", "نوار عشية", "نوارعشية", "nawar achia", "nawarachia"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/%D9%86%D9%88%D9%91%D8%A7%D8%B1%20%D8%B9%D8%B4%D9%8A%D9%91%D8%A9%20(%D8%A7%D9%84%D8%AD%D9%84%D9%82%D8%A9%201)%20(Replay).jpg",
  },
  {
    names: ["les nuits latino on air", "les nuits latino", "latino on air", "lesnuitslatinoonair"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/Les%20Nuits%20Latino%20On%20air.jpg",
  },
  {
    names: ["avant-minuit", "avant minuit", "avantminuit"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/Avant-Minuit%20!.jpg",
  },
  {
    names: ["l'aventure du jazz", "aventure du jazz", "dj lionel"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/L'Aventure%20du%20Jazz%20(%C3%A9p%201)%20(Replay.jpg",
  },
  {
    names: ["la 20 heure", "la 20 heures", "20 heure", "20 heures"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/La%2020%20Heure%20(musique%20non%20stop).jpg",
  },
  {
    names: ["la 21 heure", "la 21 heures", "21 heure", "21 heures"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/La%2021%20Heure%20(musique%20non%20stop).jpg",
  },
  {
    names: ["la 3 heure", "la 3 heures", "3 heure", "3 heures"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/La%203%20Heure%20(musique%20non%20stop).jpg",
  },
  {
    names: ["la route du silence", "route du silence"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/La%20Route%20du%20Silence.jpg",
  },
  {
    names: ["le monde est plus petit qu'on le croit", "monde est plus petit qu'on le croit"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/Le%20monde%20est%20plus%20petit%20qu%27on%20le%20croit%20!%20(Replay)%20(2).jpg",
  },
  {
    names: ["rai - pop non stop", "rai pop non stop", "pop non stop"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/Rai%20-%20Pop%20Non%20Stop.jpg",
  },
  {
    names: ["segment-1fr", "segment 1fr", "segment 1 fr"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/Segment-1FR.jpg",
  },
  {
    names: ["the album", "the album 2"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/The%20Album%20-2-.jpg",
  },
  {
    names: ["waiting.1", "waiting.2", "waiting 1", "waiting 2", "waiting"],
    imageUrl: "https://zigomar007.github.io/cafe-zigomar/pochettes/Waiting.1.jpg",
  },
  {
    names: ["la matinale", "matinale avec dali", "matinale dali"],
    imageUrl: DEFAULT_COVER,
  },
  {
    names: ["le bistrot de zigomar", "bistrot de zigomar", "bistrot"],
    imageUrl: DEFAULT_COVER,
  },
  {
    names: ["chronique", "format intime", "radio zigomar", "zigomar fm"],
    imageUrl: DEFAULT_COVER,
  },
] as const;

type TrackEntry = {
  artist: string;
  title: string;
  raw: string;
  imageUrl: string;
  detectedAt: number;
};

type RadioPlayerContextValue = {
  openPlayer: () => void;
  isPlayerOpen: boolean;
};

const RadioPlayerContext = createContext<RadioPlayerContextValue | null>(null);

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function parseTrackTitle(streamTitle: string): TrackEntry {
  const raw = streamTitle.trim();
  const separatorIndex = raw.indexOf(" - ");

  if (separatorIndex === -1) {
    return {
      artist: "",
      title: raw,
      raw,
      imageUrl: DEFAULT_COVER,
      detectedAt: Date.now(),
    };
  }

  return {
    artist: raw.slice(0, separatorIndex).trim(),
    title: raw.slice(separatorIndex + 3).trim(),
    raw,
    imageUrl: DEFAULT_COVER,
    detectedAt: Date.now(),
  };
}

function getProgramCover(track: TrackEntry) {
  const searchableText = normalize(`${track.artist} ${track.title}`);

  return (
    PROGRAM_COVER_RULES.find(({ names }) =>
      names.some((name) => searchableText.includes(normalize(name)))
    )?.imageUrl ?? null
  );
}

async function getMusicCover(track: TrackEntry) {
  if (!track.artist || !track.title) return null;

  try {
    const term = encodeURIComponent(`${track.artist} ${track.title}`);
    const response = await fetch(
      `https://itunes.apple.com/search?term=${term}&entity=song&limit=1`
    );

    if (!response.ok) return null;

    const data = (await response.json()) as {
      results?: Array<{ artworkUrl100?: string }>;
    };
    const artworkUrl = data.results?.[0]?.artworkUrl100;

    return artworkUrl ? artworkUrl.replace("100x100", "600x600") : null;
  } catch {
    return null;
  }
}

async function resolveCover(track: TrackEntry) {
  // Les programmes locaux passent avant toute recherche musicale.
  const programCover = getProgramCover(track);
  if (programCover) return programCover;

  // Pour un morceau musical, on tente de récupérer sa pochette automatiquement.
  return (await getMusicCover(track)) ?? DEFAULT_COVER;
}

function formatDetectedAt(timestamp: number) {
  if (!timestamp) return "";

  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(timestamp);
}

export function RadioPlayerProvider({ children }: { children: ReactNode }) {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<TrackEntry | null>(null);
  const [trackHistory, setTrackHistory] = useState<TrackEntry[]>(() => {
    try {
      const savedHistory = window.localStorage.getItem(TRACK_HISTORY_KEY);
      const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];

      return Array.isArray(parsedHistory)
        ? parsedHistory
            .filter(
              (track): track is Partial<TrackEntry> =>
                Boolean(
                  track &&
                    typeof track === "object" &&
                    typeof track.title === "string" &&
                    typeof track.raw === "string"
                )
            )
            .map((track) => ({
              artist: typeof track.artist === "string" ? track.artist : "",
              title: track.title ?? "",
              raw: track.raw ?? track.title ?? "",
              imageUrl:
                typeof track.imageUrl === "string" && track.imageUrl
                  ? track.imageUrl
                  : DEFAULT_COVER,
              detectedAt:
                typeof track.detectedAt === "number"
                  ? track.detectedAt
                  : Date.now(),
            }))
            .slice(0, MAX_TRACK_HISTORY)
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!isPlayerOpen) return;

    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
    let eventSource: EventSource | undefined;
    let disposed = false;
    let resolutionId = 0;

    const connectToMetadata = () => {
      eventSource = new EventSource(METADATA_URL);

      eventSource.onmessage = (event) => {
        void (async () => {
          try {
            const data = JSON.parse(event.data) as { streamTitle?: string };
            if (!data.streamTitle?.trim() || disposed) return;

            const parsedTrack = parseTrackTitle(data.streamTitle);
            const currentResolutionId = ++resolutionId;
            const imageUrl = await resolveCover(parsedTrack);

            // Ignore une ancienne recherche de pochette arrivée après un nouveau titre.
            if (disposed || currentResolutionId !== resolutionId) return;

            const nextTrack = { ...parsedTrack, imageUrl };
            setCurrentTrack(nextTrack);
            setTrackHistory((previousHistory) => {
              const nextHistory = [
                nextTrack,
                ...previousHistory.filter((track) => track.raw !== nextTrack.raw),
              ].slice(0, MAX_TRACK_HISTORY);

              window.localStorage.setItem(
                TRACK_HISTORY_KEY,
                JSON.stringify(nextHistory)
              );
              return nextHistory;
            });
          } catch {
            // Ignore les événements mal formés et conserver le dernier titre valide.
          }
        })();
      };

      eventSource.onerror = () => {
        eventSource?.close();
        if (!disposed) {
          reconnectTimer = setTimeout(connectToMetadata, 5000);
        }
      };
    };

    const savedTrack = trackHistory[0];
    if (savedTrack) setCurrentTrack(savedTrack);

    connectToMetadata();

    return () => {
      disposed = true;
      eventSource?.close();
      if (reconnectTimer) clearTimeout(reconnectTimer);
    };
  }, [isPlayerOpen]);

  return (
    <RadioPlayerContext.Provider
      value={{ openPlayer: () => setIsPlayerOpen(true), isPlayerOpen }}
    >
      {children}
      {isPlayerOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-[60] border-t-2 border-primary/50 bg-primary text-primary-foreground shadow-2xl">
          <div className="container py-3 sm:py-4">
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                <img
                  src={currentTrack?.imageUrl ?? DEFAULT_COVER}
                  alt={currentTrack ? `Pochette de ${currentTrack.title}` : "Radio Zigomar"}
                  className="hidden h-14 w-14 flex-shrink-0 rounded-lg object-cover shadow-md sm:block"
                  onError={(event) => {
                    event.currentTarget.src = DEFAULT_COVER;
                  }}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">Radio Zigomar 98.3 FM</p>
                  <p className="truncate text-xs opacity-90">
                    ♫ {currentTrack
                      ? `${currentTrack.artist ? `${currentTrack.artist} — ` : ""}${currentTrack.title}`
                      : "Connexion aux métadonnées..."}
                  </p>
                </div>
              </div>

              <div className="flex flex-shrink-0 items-center gap-1 sm:gap-4">
                <details className="group relative">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors hover:bg-primary-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground/70">
                    <span aria-hidden="true">♫</span>
                    <span className="hidden sm:inline">Historique</span>
                    <span className="text-[10px] opacity-75">▾</span>
                  </summary>

                  <div className="absolute bottom-full right-0 mb-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-primary-foreground/20 bg-foreground text-background shadow-2xl">
                    <div className="border-b border-background/15 px-4 py-3">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] opacity-70">
                        Derniers titres
                      </p>
                    </div>

                    <div className="max-h-72 overflow-y-auto p-2">
                      {trackHistory.length > 0 ? (
                        trackHistory.map((track, index) => (
                          <div
                            key={`${track.raw}-${track.detectedAt}`}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-background/10"
                          >
                            <img
                              src={track.imageUrl || DEFAULT_COVER}
                              alt=""
                              className="h-11 w-11 flex-shrink-0 rounded-md object-cover"
                              onError={(event) => {
                                event.currentTarget.src = DEFAULT_COVER;
                              }}
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium">{track.title}</p>
                              <p className="truncate text-[11px] opacity-70">
                                {track.artist || "ZIGOMAR FM"}
                                {track.detectedAt ? ` · ${formatDetectedAt(track.detectedAt)}` : ""}
                              </p>
                              {index === 0 && track.raw === currentTrack?.raw && (
                                <p className="mt-0.5 text-[11px] opacity-65">En cours de lecture</p>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="px-3 py-3 text-sm opacity-70">
                          L’historique apparaîtra après les premiers titres détectés.
                        </p>
                      )}
                    </div>
                  </div>
                </details>

                <audio
                  controls
                  autoPlay
                  className="h-8 w-[7.5rem] sm:w-48"
                  aria-label="Écouter Radio Zigomar"
                >
                  <source src={STREAM_URL} type="audio/mpeg" />
                  Votre navigateur ne supporte pas l’élément audio.
                </audio>

                <button
                  onClick={() => setIsPlayerOpen(false)}
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded transition-colors hover:bg-primary-foreground/20"
                  aria-label="Fermer le lecteur"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </RadioPlayerContext.Provider>
  );
}

export function useRadioPlayer() {
  const context = useContext(RadioPlayerContext);
  if (!context) throw new Error("useRadioPlayer must be used inside RadioPlayerProvider");
  return context;
}
