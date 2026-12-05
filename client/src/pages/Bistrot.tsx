ici:client/src/pages/Bistrot.tsx

import { publicAsset } from "@/lib/publicAssets";
import { useRadioPlayer } from "@/components/RadioPlayer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Coffee, ExternalLink, MapPin, Play, Sparkles, Users } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

const characters = [
  { name: "زيقومار", latin: "Zigomar", role: "Le patron du café", note: "Le centre de gravité du quartier et de ses histoires.", bio: "Zigomar tient son café comme on tient une petite république : avec une mémoire précise, un sens aigu de l’hospitalité et une règle tacite, celle de laisser chacun finir son histoire. Il connaît les familles, les habitudes et les silences. Son autorité n’est jamais spectaculaire ; elle passe par un regard, un verre de thé posé au bon moment ou une phrase qui remet tout le monde autour de la même table.", portrait: publicAsset("assets/cafe-jean.webp"), portraitAlt: "Visuel d’ambiance du café de Zigomar" },
  { name: "protagoniste", latin: "Le protagoniste", role: "Le regard qui arrive", note: "Un personnage-passeur pour entrer dans la vie de la communauté.", bio: "Le protagoniste découvre la houma par le café et comprend vite qu’il n’existe pas de simple spectateur. Chaque question ouvre une porte, chaque maladresse devient une aventure. Son regard permet au public d’entrer dans ce monde sans l’expliquer lourdement : il écoute, observe, se trompe parfois et finit par trouver sa place parmi les habitués.", portrait: publicAsset("assets/old-photo.jpg"), portraitAlt: "Image de mémoire pour le protagoniste" },
  { name: "حوسين", latin: "Houssin", role: "Le serveur", note: "Il connaît les habitudes, les secrets et les commandes de chacun.", bio: "Houssin est le premier à entendre les nouvelles et le dernier à oublier une commande. Il traverse la salle avec son plateau, son humour rapide et une capacité presque magique à apparaître au moment où une conversation devient intéressante. Il sait qui se dispute, qui revient et qui prétend ne pas écouter.", portrait: publicAsset("assets/cafe-6.jpg"), portraitAlt: "Ambiance de service au café" },
  { name: "شناب", latin: "Chnab", role: "Le voisin imprévisible", note: "Un moteur de friction, de malice et de rebond comique.", bio: "Chnab ne vient jamais seulement prendre un café. Il arrive avec une théorie, un service à demander ou une version très personnelle des faits. Ses plans commencent souvent par une bonne intention et se terminent avec tout le quartier impliqué. Il est imprévisible, mais rarement méchant : derrière la provocation se cache un besoin de rester indispensable à la vie du café.", portrait: publicAsset("assets/cafe-5.jpg"), portraitAlt: "Détail d’ambiance de quartier" },
  { name: "الحلاق", latin: "Le coiffeur", role: "La boutique d’à côté", note: "Les nouvelles circulent plus vite que les ciseaux.", bio: "Le coiffeur est installé à quelques pas du bistrot, ce qui lui donne une vue privilégiée sur les entrées, les sorties et les changements de ton. Il écoute sans en avoir l’air et reformule les histoires avec une élégance qui les rend toujours un peu plus grandes. Sa boutique est un poste d’observation, mais aussi un lieu où les personnages viennent chercher un conseil qu’ils n’osent pas demander au café.", portrait: publicAsset("assets/cafe-2.jpg"), portraitAlt: "Décor rétro de la boutique voisine" },
  { name: "الشيخين", latin: "Les deux anciens", role: "La mémoire du quartier", note: "Un duo de sagesse, de contradiction et de commentaires.", bio: "Les deux anciens ne sont d’accord sur presque rien, sauf sur le fait qu’ils étaient là avant tout le monde. Ils se répondent par proverbes, souvenirs et petites corrections historiques. Leur présence donne au quartier une profondeur affective : ils rappellent ce qui a changé, ce qui revient toujours et pourquoi une dispute autour d’un jeu de cartes peut parfois raconter toute une époque.", portrait: publicAsset("assets/research-ds.jpg"), portraitAlt: "Image de recherche et de mémoire" },
  { name: "الاسكافي / الملاخ", latin: "Le cordonnier", role: "L’artisan", note: "Un point d’ancrage dans la rue et les conversations.", bio: "Le cordonnier répare les semelles avec une patience qui contraste avec l’agitation du café. Il parle peu, mais ses phrases restent. Son établi devient un lieu de confidence pour ceux qui préfèrent raconter leur vie en regardant leurs mains travailler. Il représente la continuité du quartier : le geste ancien, la matière, l’objet que l’on choisit de réparer plutôt que de jeter.", portrait: publicAsset("assets/cordonnier.jpg"), portraitAlt: "Portrait 3D du cordonnier" },
  { name: "الشلواش · هناني · قعبوط", latin: "Les habitués", role: "La bande du café", note: "Des tempéraments qui font varier l’énergie de chaque épisode.", bio: "Chelouach, Hanani et Qabbut forment un trio à géométrie variable. Selon les jours, ils sont commentateurs, arbitres, témoins ou responsables du problème. Ils partagent une table, mais pas toujours la même version des événements. Leur force est collective : dès qu’un personnage cherche à quitter le café discrètement, trois voix s’élèvent pour lui demander des comptes.", portrait: publicAsset("assets/cafe-10.jpg"), portraitAlt: "Ambiance de groupe dans le café" },
];

const places = [
  { title: "القهوة", french: "Le café de Zigomar", text: "Le décor principal : tables, verres, disputes, confidences et retrouvailles." },
  { title: "الحومة", french: "La houma", text: "Le quartier vivant, avec ses passages, ses enfants et ses nouvelles du jour." },
  { title: "دار المعلم", french: "La maison du maître", text: "Un espace plus intime, où les histoires prennent une autre profondeur." },
  { title: "تركينة الاسكافي", french: "L’établi du cordonnier", text: "Le lieu des réparations concrètes et des discussions de travers." },
  { title: "دكان الحلاق", french: "La boutique du coiffeur", text: "Le poste d’observation idéal pour les rumeurs et les retournements." },
];

const franchise = [
  { label: "Comédie", text: "Une intrigue quotidienne qui part d’un détail banal et finit par concerner tout le quartier." },
  { label: "Fantasy", text: "Une échappée imaginaire qui donne aux personnages une autre façon de voir le réel." },
  { label: "Dicton", text: "Un proverbe ou un rituel quotidien comme point de départ, de conflit ou de morale." },
  { label: "Tour de magie", text: "Un élément de spectacle, de surprise ou de malentendu qui dérègle la journée." },
  { label: "Chanson à histoire", text: "Une chanson devient la mémoire commune d’un personnage ou d’un événement." },
  { label: "Film noir & blanc", text: "Un clin d’œil aux atmosphères de Ramadan d’autrefois et au cinéma populaire." },
  { label: "مشهد الحديث", text: "Une scène de parole où l’humour vient du rythme, de la langue et des non-dits." },
];

const episodeSlots = Array.from({ length: 30 }, (_, index) => ({
  number: index + 1,
  title: "Titre à écrire",
  detail: "Emplacement réservé au synopsis de l’épisode.",
}));

const gallery = [
  { src: publicAsset("assets/cafe-1.bmp"), alt: "Image d’ambiance du café", className: "md:col-span-2 md:row-span-2" },
  { src: publicAsset("assets/cafe-2.jpg"), alt: "Décor de café rétro" },
  { src: publicAsset("assets/cafe-5.jpg"), alt: "Détail d’un lieu de quartier" },
  { src: publicAsset("assets/cafe-6.jpg"), alt: "Ambiance populaire et conviviale" },
  { src: publicAsset("assets/nostalgic-table.jpg"), alt: "Table nostalgique" },
  { src: publicAsset("assets/old-photo.jpg"), alt: "Mémoire et époque" },
];

export default function Bistrot() {
  const { openPlayer } = useRadioPlayer();
  const [flippedCharacter, setFlippedCharacter] = useState<string | null>(null);

  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3">
            <img src={publicAsset("assets/zigomar-logo.jpg")} alt="Logo Radio Zigomar" className="h-11 w-11 rounded-full object-cover ring-1 ring-primary/50" />
            <div>
              <p className="text-sm font-bold text-primary">ZIGOMAR</p>
              <p className="text-[11px] text-muted-foreground">Le Bistrot · projet de sitcom</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <a href="#univers" className="transition-colors hover:text-primary">L’univers</a>
            <a href="#personnages" className="transition-colors hover:text-primary">Personnages</a>
            <a href="#episodes" className="transition-colors hover:text-primary">Épisodes</a>
            <Link href="/" className="text-primary transition-colors hover:text-primary/80">Radio Zigomar</Link>
          </nav>
          <Button size="sm" onClick={openPlayer} className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            <Play className="h-3.5 w-3.5" fill="currentColor" />
            <span className="hidden sm:inline">Écouter</span>
          </Button>
        </div>
      </header>

      <main>
        <section className="relative isolate min-h-[680px] overflow-hidden px-6 pb-24 pt-36 md:pt-48">
          <div className="absolute inset-0 -z-20 bg-[#101018]" />
          <img src={publicAsset("assets/nostalgic-table.jpg")} alt="Table nostalgique du bistrot" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30 grayscale-[15%]" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(239,159,48,0.32),transparent_34%),linear-gradient(90deg,#101018_8%,rgba(16,16,24,0.82)_45%,rgba(16,16,24,0.34))]" />
          <div className="container relative">
            <div className="max-w-4xl">
              <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-primary/80">
                <ArrowLeft className="h-4 w-4" /> Retour à Radio Zigomar
              </Link>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em] text-primary">Projet d’écriture · sitcom de quartier</p>
              <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.7fr]">
                <div>
                  <h1 dir="rtl" className="text-5xl font-black leading-none text-[#fff4dc] md:text-8xl">صحة شريبتكم !</h1>
                  <p className="mt-5 max-w-2xl text-2xl font-semibold text-[#f0b86a] md:text-4xl">Le Bistrot de Zigomar</p>
                  <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
                    Une sitcom originale, avec la saveur des feuilletons de Ramadan d’autrefois : un quartier, un café populaire et une troupe de personnages dont la réputation dépasse les murs.
                  </p>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <a href="#univers" className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"><BookOpen className="h-4 w-4" /> Découvrir l’univers</a>
                    <Button size="lg" variant="outline" onClick={openPlayer} className="gap-2 border-primary/70 bg-transparent text-primary hover:bg-primary/10"><Coffee className="h-4 w-4" /> La bande-son du quartier</Button>
                  </div>
                </div>
                <div className="hidden justify-end lg:flex">
                  <div className="max-w-xs rotate-2 border border-[#f0b86a]/40 bg-[#13131d]/80 p-7 shadow-2xl backdrop-blur-sm">
                    <p dir="rtl" className="text-right text-xl leading-relaxed text-[#fff4dc]">طرائف يومية تدور حول حي ومقهى شعبي نسج حكايته وشهرته من شهرة رواده.</p>
                    <div className="mt-6 h-px bg-primary/40" />
                    <p className="mt-4 text-xs uppercase tracking-[0.2em] text-primary">Une chronique humaine</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="univers" className="bg-[#101018] px-6 py-20 md:py-28">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-2xl shadow-black/30">
                <img src={publicAsset("assets/cafe-illustration.png")} alt="Illustration du Bistrot de Zigomar" className="h-72 w-full object-cover md:h-96" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-6 pt-20"><p className="text-sm text-white/75">Un décor de fiction nourri par la mémoire des cafés de quartier.</p></div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Le concept</p>
                <h2 className="mt-3 text-4xl font-bold text-[#fff4dc] md:text-6xl">La vie passe par le comptoir.</h2>
                <p className="mt-6 text-lg leading-relaxed text-foreground/80">Le projet imagine une courbe de onze années de vie pour une bande renouvelée de personnages. Chaque jour, ils se retrouvent autour du café de Zigomar avec leurs habitudes, leurs rivalités, leurs histoires et ce besoin très humain de voir les problèmes se résoudre.</p>
                <p className="mt-5 text-lg leading-relaxed text-foreground/80">Le café devient un lieu que l’on peut retrouver chaque semaine sans jamais le sentir épuisé : les mêmes murs, mais une combinaison nouvelle de personnages, de conflits et de petites victoires.</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {["Un quartier", "Un café", "30 épisodes à écrire"].map((item) => <div key={item} className="border-l-2 border-primary pl-4 text-sm font-semibold text-[#fff4dc]">{item}</div>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="personnages" className="bg-background px-6 py-20 md:py-28">
          <div className="container">
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">La troupe</p><h2 className="mt-3 text-4xl font-bold text-accent md:text-6xl">Les visages du café</h2></div>
              <p className="max-w-md text-foreground/70">Cliquez sur une fiche pour retourner la carte et découvrir la biographie complète du personnage.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {characters.map((character, index) => (
                <div key={character.name} className="[perspective:1200px]" style={{ animationDelay: `${index * 45}ms` }}>
                  <button
                    type="button"
                    aria-expanded={flippedCharacter === character.name}
                    aria-label={`${flippedCharacter === character.name ? "Revenir à la fiche" : "Découvrir la biographie de"} ${character.latin}`}
                    onClick={() => setFlippedCharacter((current) => current === character.name ? null : character.name)}
                    className={`group relative h-[430px] w-full text-left transition-transform duration-500 motion-reduce:transition-none [transform-style:preserve-3d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background ${flippedCharacter === character.name ? "[transform:rotateY(180deg)]" : ""}`}
                  >
                    <span className="absolute inset-0 overflow-hidden rounded-2xl border border-border bg-card shadow-lg [backface-visibility:hidden]">
                      <span className="relative block h-56 overflow-hidden bg-[#1a1822]">
                        <img src={character.portrait} alt={character.portraitAlt} className="h-full w-full object-cover opacity-90 grayscale-[8%] transition-transform duration-500 group-hover:scale-105" />
                        <span className="absolute inset-0 bg-gradient-to-t from-[#15131c] via-transparent to-transparent" />
                        <span className="absolute left-4 top-4 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground">0{index + 1}</span>
                        <span className="absolute bottom-3 right-4 rounded-full border border-white/30 bg-black/25 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">Voir la bio ↻</span>
                      </span>
                      <span className="block p-5">
                        <span dir="rtl" className="block text-2xl font-bold text-[#fff4dc]">{character.name}</span>
                        <span className="mt-1 block font-medium text-primary">{character.latin}</span>
                        <span className="mt-4 block text-sm font-semibold text-foreground/80">{character.role}</span>
                        <span className="mt-2 block text-sm leading-relaxed text-foreground/60">{character.note}</span>
                      </span>
                    </span>
                    <span className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-primary/60 bg-[#17151e] p-6 shadow-xl shadow-primary/10 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <span className="flex items-start justify-between gap-4">
                        <span><span className="block text-xs font-bold uppercase tracking-[0.2em] text-primary">Biographie</span><span className="mt-2 block text-2xl font-bold text-[#fff4dc]">{character.latin}</span></span>
                        <Users className="h-5 w-5 flex-shrink-0 text-primary" />
                      </span>
                      <span className="mt-6 flex-1 text-sm leading-relaxed text-white/75">{character.bio}</span>
                      <span className="mt-5 border-t border-white/10 pt-4 text-xs font-semibold text-primary">Cliquer pour retourner la fiche ↺</span>
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#17151e] px-6 py-20 md:py-28">
          <div className="container">
            <div className="mb-12 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Le monde</p><h2 className="mt-3 text-4xl font-bold text-[#fff4dc] md:text-6xl">Cinq lieux pour faire rebondir les histoires.</h2></div>
            <div className="grid gap-4 md:grid-cols-5">
              {places.map((place) => <article key={place.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><MapPin className="mb-7 h-5 w-5 text-primary" /><h3 dir="rtl" className="text-xl font-bold text-[#fff4dc]">{place.title}</h3><p className="mt-1 text-sm font-semibold text-primary">{place.french}</p><p className="mt-4 text-sm leading-relaxed text-white/60">{place.text}</p></article>)}
            </div>
          </div>
        </section>

        <section id="episodes" className="bg-background px-6 py-20 md:py-28">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">La franchise finale</p>
                <h2 className="mt-3 text-4xl font-bold text-accent md:text-6xl">Une mécanique comique ouverte.</h2>
                <p className="mt-6 text-lg leading-relaxed text-foreground/75">Le document source propose une série de tonalités à faire circuler dans les épisodes. Cette mécanique permet de garder la chaleur du quartier tout en changeant le rythme et le point de vue.</p>
                <div className="mt-8 space-y-3">
                  {franchise.map((item, index) => <div key={item.label} className="flex gap-4 border-b border-border pb-3"><span className="w-6 flex-shrink-0 text-sm font-bold text-primary">0{index + 1}</span><div><p className="font-semibold text-foreground">{item.label}</p><p className="mt-1 text-sm text-foreground/60">{item.text}</p></div></div>)}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 md:p-7">
                <div className="mb-6 flex items-center justify-between"><div><p className="text-xs uppercase tracking-[0.2em] text-primary">Feuille de route</p><h3 className="mt-2 text-2xl font-bold text-[#fff4dc]">Les 30 épisodes</h3></div><Sparkles className="h-6 w-6 text-primary" /></div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                  {episodeSlots.map((episode) => <div key={episode.number} title={episode.detail} className="rounded-xl border border-border bg-background/60 p-3 transition-colors hover:border-primary/60"><p className="text-xs font-bold text-primary">Épisode {episode.number}</p><p className="mt-2 line-clamp-2 text-sm font-medium text-foreground/80">{episode.title}</p></div>)}
                </div>
                <p className="mt-6 text-sm text-foreground/55">Les cases non titrées restent volontairement ouvertes pour accueillir les futurs synopsis et les arches relationnelles.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#101018] px-6 py-20 md:py-28">
          <div className="container">
            <div className="mb-10 flex items-end justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Carnet visuel</p><h2 className="mt-3 text-4xl font-bold text-[#fff4dc] md:text-6xl">La mémoire des images</h2></div><p className="hidden max-w-sm text-right text-sm text-white/55 md:block">Visuels issus du site original du projet et réinterprétés dans la direction nocturne de Radio Zigomar.</p></div>
            <div className="grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[180px] md:grid-cols-4">
              {gallery.map((item) => <img key={item.src} src={item.src} alt={item.alt} className={`${item.className ?? ""} h-full w-full rounded-xl object-cover opacity-85 grayscale-[10%] transition-all duration-300 hover:scale-[1.02] hover:opacity-100`} />)}
            </div>
          </div>
        </section>

        <section className="bg-primary px-6 py-16 text-primary-foreground md:py-20">
          <div className="container flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[0.28em] opacity-75">Le carnet continue</p><h2 className="mt-2 text-3xl font-bold md:text-5xl">Écrire le prochain service.</h2><p className="mt-3 max-w-xl text-primary-foreground/80">Le projet est une matière vivante. La radio reste allumée pendant que le quartier prend forme.</p></div>
            <Button onClick={openPlayer} size="lg" className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"><Play className="h-4 w-4" fill="currentColor" /> Écouter Radio Zigomar</Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background px-6 py-8">
        <div className="container flex flex-col justify-between gap-4 text-sm text-foreground/60 md:flex-row md:items-center"><p>Le Bistrot de Zigomar · projet d’écriture de sitcom</p><div className="flex flex-wrap gap-5"><a href="https://zigomar007.github.io/Le_bistrot_de_Zigomar/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary">Site source <ExternalLink className="h-3.5 w-3.5" /></a><Link href="/" className="inline-flex items-center gap-1.5 hover:text-primary">Radio Zigomar <ArrowLeft className="h-3.5 w-3.5 rotate-180" /></Link></div></div>
      </footer>
    </div>
  );
}
