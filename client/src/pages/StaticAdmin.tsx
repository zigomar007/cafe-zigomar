import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function StaticAdmin() {
  return (
    <main className="min-h-screen bg-background px-6 py-24 text-foreground">
      <div className="mx-auto max-w-2xl rounded-2xl border bg-card p-8 shadow-sm">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Radio Zigomar</p>
        <h1 className="mb-4 text-3xl font-bold">Administration disponible sur la version complète</h1>
        <p className="mb-6 leading-7 text-muted-foreground">
          GitHub Pages sert uniquement les fichiers statiques. La consultation des messages, l’authentification et la base de données restent disponibles dans le déploiement Node.js du projet.
        </p>
        <Button asChild><Link href="/">Retour à l’accueil</Link></Button>
      </div>
    </main>
  );
}
