import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Card } from "@/components/ui/card";
import { Accessibility, Check } from "lucide-react";

export default function Accessibilite() {
  return (
    <Layout>
      <SEO
        title="Accessibilité"
        description="Déclaration d'accessibilité du site de la Direction Générale de Migration. Mesures et engagements pour l'inclusion numérique."
        path="/accessibilite"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Accessibility className="h-4 w-4" />
              Inclusion
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Accessibilité
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              La Direction Générale de Migration s'engage à rendre son site internet accessible 
              à tous les utilisateurs, y compris les personnes en situation de handicap.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Notre engagement</h2>
              <p className="text-muted-foreground leading-relaxed">
                La DGM s'efforce de garantir l'accessibilité numérique de son site web conformément 
                aux bonnes pratiques internationales. Nous travaillons continuellement à améliorer 
                l'expérience utilisateur pour tous nos visiteurs.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Mesures d'accessibilité</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Les mesures suivantes ont été mises en œuvre pour améliorer l'accessibilité du site :
              </p>
              <ul className="space-y-3">
                {[
                  "Structure sémantique claire avec des balises HTML appropriées",
                  "Contrastes de couleurs suffisants pour une bonne lisibilité",
                  "Textes alternatifs pour les images informatives",
                  "Navigation au clavier possible sur l'ensemble du site",
                  "Liens et boutons clairement identifiables",
                  "Formulaires avec labels associés aux champs",
                  "Responsive design adapté à tous les appareils",
                  "Taille de police ajustable via les paramètres du navigateur",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Technologies d'assistance compatibles</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Ce site est conçu pour être compatible avec :
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Les lecteurs d'écran (NVDA, JAWS, VoiceOver)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Les logiciels de grossissement d'écran</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>La navigation au clavier</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Les outils de personnalisation du navigateur</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Signaler un problème</h2>
              <p className="text-muted-foreground leading-relaxed">
                Si vous rencontrez des difficultés d'accessibilité sur notre site ou si vous avez 
                des suggestions d'amélioration, nous vous invitons à nous contacter :<br /><br />
                <strong className="text-foreground">Email :</strong> support@dgm.cd<br />
                <strong className="text-foreground">Téléphone :</strong> +243 97 296 3195<br /><br />
                Nous nous engageons à étudier chaque signalement et à apporter des solutions 
                dans les meilleurs délais.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Amélioration continue</h2>
              <p className="text-muted-foreground leading-relaxed">
                L'accessibilité est un processus continu. Nous nous engageons à améliorer 
                régulièrement l'accessibilité de notre site web et à former nos équipes aux 
                bonnes pratiques en matière d'accessibilité numérique.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
