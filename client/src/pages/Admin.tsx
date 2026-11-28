import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Inbox, LockKeyhole, LogOut, RefreshCw } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "sonner";

function formatMessageDate(value: Date | string) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function Admin() {
  const [password, setPassword] = useState("");
  const utils = trpc.useUtils();
  const sessionQuery = trpc.admin.me.useQuery(undefined, {
    retry: false,
  });
  const messagesQuery = trpc.admin.messages.useQuery(undefined, {
    enabled: sessionQuery.data?.authenticated === true,
    retry: false,
  });
  const loginMutation = trpc.admin.login.useMutation({
    onSuccess: async () => {
      setPassword("");
      await utils.admin.me.invalidate();
      toast.success("Accès administrateur activé");
    },
    onError: (error) => {
      toast.error(error.message || "Mot de passe incorrect");
    },
  });
  const logoutMutation = trpc.admin.logout.useMutation({
    onSuccess: async () => {
      await utils.admin.me.invalidate();
      toast.success("Session admin fermée");
    },
  });

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      toast.error("Saisissez votre mot de passe");
      return;
    }
    await loginMutation.mutateAsync({ password });
  };

  if (sessionQuery.isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground grid place-items-center px-6">
        <p className="text-sm text-foreground/70">Vérification de la session sécurisée…</p>
      </div>
    );
  }

  if (!sessionQuery.data?.authenticated) {
    return (
      <main className="min-h-screen bg-background text-foreground px-6 py-10">
        <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center">
          <a href="/" className="mb-10 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80">
            <ArrowLeft className="h-4 w-4" />
            Retour à Radio Zigomar
          </a>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-2xl shadow-black/20">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <LockKeyhole className="h-7 w-7" />
            </div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Espace privé
            </p>
            <h1 className="mb-3 text-3xl font-bold text-foreground">Administration</h1>
            <p className="mb-8 text-sm leading-relaxed text-foreground/70">
              Connectez-vous pour consulter les messages envoyés depuis le formulaire de contact.
            </p>
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label htmlFor="admin-password" className="mb-2 block text-sm font-medium">
                  Mot de passe administrateur
                </label>
                <Input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Votre mot de passe"
                  className="h-12 bg-background/60"
                />
              </div>
              <Button type="submit" className="h-12 w-full" disabled={loginMutation.isPending}>
                {loginMutation.isPending ? "Connexion…" : "Ouvrir l’administration"}
              </Button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a href="/" className="mb-3 inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80">
              <ArrowLeft className="h-4 w-4" />
              Retour au site
            </a>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Radio Zigomar FM</p>
            <h1 className="mt-2 text-4xl font-bold text-foreground">Messages reçus</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => messagesQuery.refetch()}
              disabled={messagesQuery.isFetching}
              className="gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${messagesQuery.isFetching ? "animate-spin" : ""}`} />
              Actualiser
            </Button>
            <Button variant="outline" onClick={() => logoutMutation.mutate()} className="gap-2">
              <LogOut className="h-4 w-4" />
              Quitter
            </Button>
          </div>
        </header>

        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="text-sm text-foreground/65">Total des messages</p>
            <p className="mt-2 text-3xl font-bold text-primary">{messagesQuery.data?.length ?? 0}</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5 sm:col-span-2">
            <p className="text-sm text-foreground/65">Protection active</p>
            <p className="mt-2 font-semibold text-foreground">Session serveur sécurisée · cookie HttpOnly</p>
          </div>
        </section>

        {messagesQuery.isLoading ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center text-foreground/70">
            Chargement des messages…
          </div>
        ) : messagesQuery.isError ? (
          <div className="rounded-2xl border border-accent/40 bg-accent/10 p-6 text-foreground">
            Impossible de charger les messages. Vérifiez votre connexion puis actualisez.
          </div>
        ) : messagesQuery.data?.length ? (
          <div className="space-y-4">
            {messagesQuery.data.map((message) => (
              <article key={message.id} className="rounded-2xl border border-border bg-card p-6 shadow-lg shadow-black/10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">{message.name}</h2>
                    <a href={`mailto:${message.email}`} className="text-sm text-primary hover:underline">
                      {message.email}
                    </a>
                  </div>
                  <time className="text-sm text-foreground/55">{formatMessageDate(message.createdAt)}</time>
                </div>
                <p className="mt-5 whitespace-pre-wrap leading-relaxed text-foreground/80">{message.message}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 p-14 text-center">
            <Inbox className="mx-auto mb-4 h-10 w-10 text-primary/70" />
            <h2 className="text-xl font-semibold text-foreground">Aucun message pour le moment</h2>
            <p className="mt-2 text-foreground/65">Les messages du formulaire public apparaîtront ici.</p>
          </div>
        )}
      </div>
    </main>
  );
}
