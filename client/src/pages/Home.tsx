import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useRadioPlayer } from "@/components/RadioPlayer";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

/**
 * Radio Zigomar Landing Page
 * Design Philosophy: Bohemian Adventurer
 * - Warm terracotta and ocean blue palette
 * - Asymmetric, flowing layouts
 * - Organic, artistic elements
 * - Authentic, human-centered storytelling
 */

export default function Home() {
  // The useAuth hook provides authentication state.
  // To implement login/logout, call logout(), or start login from an event
  // handler: onClick={() => startLogin()} (imported from "@/const"). Never call
  // startLogin() during render (no href={startLogin()}) — it mints a one-time
  // nonce cookie and must run only at the moment of navigation.
  let { user, loading, error, isAuthenticated, logout } = useAuth();
  const { openPlayer } = useRadioPlayer();
  const contactMutation = trpc.contact.submit.useMutation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Veuillez remplir tous les champs");
      return;
    }
    try {
      await contactMutation.mutateAsync(formData);
      toast.success("Message envoyé ! Merci de nous avoir contactés.");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      toast.error("Impossible d’envoyer le message. Veuillez réessayer.");
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <img
              src="/manus-storage/zigomar-fm-official-logo_b96cd22a.jpg"
              alt="Radio Zigomar Logo"
              className="h-12 w-12 rounded-full object-cover ring-1 ring-primary/50"
            />
            <div>
              <h1 className="text-xl font-bold text-primary">ZIGOMAR</h1>
              <p className="text-xs text-muted-foreground">
                La Radio des Aventuriers
              </p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8">
            <a
              href="#histoire"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Notre Histoire
            </a>
            <a
              href="#services"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Contact
            </a>
            <Link
              href="/bistrot"
              className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Le Bistrot
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-background">
        <div className="absolute inset-0 -z-10">
          <img
            src="/manus-storage/zigomar-facebook-video_c54cc0d1.jpg"
            alt="Visuel officiel Radio Zigomar FM"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/35" />
        </div>

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            <div className="max-w-2xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                Radio Zigomar FM · Perpignan
              </p>
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-[0.98]">
                La radio des aventuriers.
              </h1>
            <p className="text-lg md:text-xl text-foreground/90 mb-8 leading-relaxed">
              Un voyage sonore sans frontières : pop 80's, rock alternatif,
              perles franco-arabes et histoires qui relient les cultures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={openPlayer}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                Écouter en Direct
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10"
              >
                En Savoir Plus
              </Button>
            </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <div className="relative rounded-full border border-primary/40 bg-background/80 p-5 shadow-2xl shadow-black/40">
                <div className="absolute -inset-5 rounded-full border border-accent/25 rotate-6" />
                <img
                  src="/manus-storage/zigomar-fm-official-logo_b96cd22a.jpg"
                  alt="Logo officiel Zigomar FM"
                  className="relative h-72 w-72 rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider Wave */}
      <div className="relative h-20 md:h-32 bg-background overflow-hidden">
        <svg
          className="absolute bottom-0 w-full h-full text-background"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Story Section */}
      <section
        id="histoire"
        className="py-16 md:py-24 bg-gradient-to-br from-secondary/20 to-background"
      >
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-bold text-accent mb-6">
                Notre Histoire
              </h2>
              <div className="space-y-4 text-foreground/90 leading-relaxed">
                <p>
                  Créée en 2024, Radio Zigomar est bien plus qu'une station
                  radio. C'est un café-radio franco-arabe, un refuge sonore pour
                  les voyageurs éternels, les nostalgiques des années 80 et les
                  esprits libres.
                </p>
                <p>
                  À la croisée du théâtre radiophonique et de la sitcom, nous
                  mélangeons une musique éclectique (pop 80's, rock alternatif,
                  world, perles franco-arabes) avec des chroniques incarnées et
                  un humour élégant.
                </p>
                <p>
                  Notre mission : créer un pont culturel et générationnel, et
                  offrir un espace d'expression libre pour tous les aventuriers
                  modernes.
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-sm font-semibold text-primary mb-4">
                  ÉMISSIONS PHARES
                </p>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>
                      <strong>La Matinale avec Dali</strong> (Lun-Sam, 06h-10h)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>
                      <strong>L'Aventure du Jazz</strong> avec DJ Lionel
                      (Nocturne)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">•</span>
                    <span>Formats intimes en français et en arabe</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />
                <img
                  src="/manus-storage/zigomar-fm-official-logo_b96cd22a.jpg"
                  alt="Logo officiel Radio Zigomar FM"
                  className="relative w-full max-w-md mx-auto rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">
              Nos Services
            </h2>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              Découvrez ce qui rend Radio Zigomar unique et captivante
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 transform group-hover:-translate-y-2">
                <div className="mb-6">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663501000627/kTTy4cb6dwA4yDJK3gqs5J/service-broadcast-cDccGQ9VzZPw5SVT94aUHu.webp"
                    alt="Diffusion en Direct"
                    className="w-24 h-24 mx-auto"
                  />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-3 text-center">
                  Diffusion en Direct
                </h3>
                <p className="text-foreground/80 text-center">
                  Écoutez nos émissions en direct sur 98.3 FM. Musique, news et
                  divertissement local pour tous les aventuriers.
                </p>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-accent/30 to-primary/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative bg-card rounded-2xl p-8 border border-border hover:border-accent/50 transition-all duration-300 transform group-hover:-translate-y-2">
                <div className="mb-6">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663501000627/kTTy4cb6dwA4yDJK3gqs5J/service-stories-Y9kR4kZYPVhGhrte5dp8Re.webp"
                    alt="Histoires Radiophoniques"
                    className="w-24 h-24 mx-auto"
                  />
                </div>
                <h3 className="text-2xl font-bold text-accent mb-3 text-center">
                  Théâtre Radiophonique
                </h3>
                <p className="text-foreground/80 text-center">
                  Plongez dans nos histoires immersives et nos chroniques
                  incarnées. Chaque émission est une aventure narrative.
                </p>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-secondary/30 to-primary/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative bg-card rounded-2xl p-8 border border-border hover:border-secondary/50 transition-all duration-300 transform group-hover:-translate-y-2">
                <div className="mb-6">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663501000627/kTTy4cb6dwA4yDJK3gqs5J/service-music-jNtWBV5ejr33stqwMc8R8g.webp"
                    alt="Musique Éclectique"
                    className="w-24 h-24 mx-auto"
                  />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3 text-center">
                  Musique Éclectique
                </h3>
                <p className="text-foreground/80 text-center">
                  Pop 80's, rock alternatif, world, perles franco-arabes. Une
                  programmation unique pour tous les goûts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official media section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-3">
                Depuis nos réseaux officiels
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                La bande-son du voyage
              </h2>
              <p className="max-w-2xl text-lg text-foreground/75">
                Retrouvez les aventures de Zigomar FM sur YouTube et Facebook :
                des escales musicales, des histoires et des images de la communauté.
              </p>
            </div>
            <a
              href="https://www.youtube.com/@radiozigomar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center rounded-full border border-primary/60 px-5 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Voir la chaîne YouTube ↗
            </a>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
              <div className="aspect-video bg-black">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/DhF09hI4d3c"
                  title="A nos amis de Florence ! — Radio Zigomar FM"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">YouTube · 1:14</p>
                <h3 className="text-xl font-semibold text-foreground">A nos amis de Florence !</h3>
              </div>
            </article>

            <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
              <div className="aspect-video bg-black">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/v7A0-E-TpfQ"
                  title="Sur l’autoroute italienne — Radio Zigomar FM"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">YouTube · 1:14</p>
                <h3 className="text-xl font-semibold text-foreground">Sur l’autoroute italienne</h3>
              </div>
            </article>
          </div>

          <a
            href="https://www.facebook.com/61572504539153/videos/1591736579011116/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 grid md:grid-cols-[240px_1fr] overflow-hidden rounded-2xl border border-border bg-card transition-transform hover:-translate-y-1"
          >
            <img
              src="/manus-storage/zigomar-facebook-video_c54cc0d1.jpg"
              alt="Vidéo officielle Radio Zigomar FM sur Facebook"
              className="h-full min-h-44 w-full object-cover"
            />
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-primary mb-2">Facebook · vidéo officielle</p>
              <h3 className="text-2xl font-semibold text-foreground mb-2">La Radio des Aventuriers</h3>
              <p className="text-foreground/70">
                Une radio qui raconte des histoires, crée des ponts entre les cultures
                et fait voyager les esprits libres. Ouvrir la vidéo sur Facebook ↗
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">
              Ce que nos Auditeurs Disent
            </h2>
            <p className="text-lg text-foreground/80">
              Découvrez les témoignages de notre communauté d'aventuriers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "Radio Zigomar m'a fait redécouvrir la magie de la radio. Chaque émission est une aventure !",
                author: "Marie D.",
              },
              {
                text: "La Matinale avec Dali est devenue mon rituel quotidien. Chaleureux, authentique et captivant.",
                author: "Pierre L.",
              },
              {
                text: "Enfin une radio qui mélange culture, humour et musique de qualité. Bravo à toute l'équipe !",
                author: "Sophie M.",
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-primary text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-foreground/90 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-accent mb-4">
                Rejoins les Aventuriers
              </h2>
              <p className="text-lg text-foreground/80">
                Avez-vous une question ou un message pour nous ? Nous aimerions
                vous entendre.
              </p>
            </div>

            <form
              onSubmit={handleFormSubmit}
              className="space-y-6 bg-card rounded-2xl p-8 border border-border"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Votre Nom
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Entrez votre nom"
                  className="w-full"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Votre Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder="votre@email.com"
                  className="w-full"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Votre Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  placeholder="Écrivez votre message ici..."
                  rows={5}
                  className="w-full"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                disabled={contactMutation.isPending}
              >
                {contactMutation.isPending ? "Envoi en cours…" : "Envoyer le Message"}
              </Button>
            </form>

            <div className="mt-12 text-center">
              <p className="text-foreground/80 mb-4">
                Ou retrouvez-nous sur les réseaux
              </p>
              <div className="flex justify-center gap-6">
                <a
                  href="https://www.facebook.com/profile.php?id=61572504539153"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                >
                  f
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                >
                  🎙️
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-8">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-primary mb-3">Radio Zigomar</h4>
              <p className="text-sm text-foreground/70">
                La Radio des Aventuriers. 98.3 FM • Perpignan
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-3">Émissions</h4>
              <ul className="text-sm text-foreground/70 space-y-1">
                <li>La Matinale avec Dali</li>
                <li>L'Aventure du Jazz</li>
                <li>Formats Intimes</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-3">Informations</h4>
              <ul className="text-sm text-foreground/70 space-y-1">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    À Propos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Mentions Légales
                  </a>
                </li>
                <li>
                  <Link href="/bistrot" className="hover:text-primary transition-colors">
                    Le Bistrot de Zigomar
                  </Link>
                </li>
                <li>
                  <a href="/admin" className="hover:text-primary transition-colors">
                    Administration
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
            <p>
              © 2024 Radio Zigomar. Tous droits réservés. Créé avec passion pour
              les aventuriers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
