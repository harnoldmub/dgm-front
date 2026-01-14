import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Card } from "@/components/ui/card";
import { Heart, Scale, HandHeart, Quote } from "lucide-react";

export default function Devise() {
  return (
    <Layout>
      <SEO
        title="Notre devise"
        description="Courtoisie, Fermeté, Honnêteté - Les valeurs fondamentales qui guident l'action de la Direction Générale de Migration."
        path="/devise"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Quote className="h-4 w-4" />
            Nos valeurs
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            Notre devise
          </h1>
          <blockquote className="text-2xl md:text-4xl text-primary font-bold italic">
            « Courtoisie, Fermeté, Honnêteté »
          </blockquote>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Card className="p-8 md:p-12 mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <div>
                <span className="text-lg text-primary font-semibold">A.</span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  Courtoisie
                </h2>
              </div>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              La courtoisie est une valeur fondamentale qui guide les interactions entre les agents de la DGM 
              et le public. Elle se manifeste à travers :
            </p>
            
            <ul className="space-y-4">
              {[
                "La politesse dans les rapports avec le public et les usagers du service",
                "Le maintien d'une bonne image du service et de l'État congolais",
                "L'abstention de toute menace, injure ou comportement irrespectueux",
                "L'impartialité dans le traitement des dossiers et des demandes",
                "L'écoute attentive et le respect de la dignité de chaque personne",
                "La patience face aux difficultés et aux situations complexes",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span className="text-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-8 md:p-12 mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Scale className="h-8 w-8 text-primary" />
              </div>
              <div>
                <span className="text-lg text-primary font-semibold">B.</span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  Fermeté
                </h2>
              </div>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              La fermeté représente la détermination inflexible dans l'application des lois et règlements 
              en matière migratoire. Elle implique :
            </p>
            
            <ul className="space-y-4">
              {[
                "Une détermination inflexible dans l'application des lois et des règlements",
                "Une aptitude à se faire respecter et obéir dans l'exercice de ses fonctions",
                "La résistance aux pressions extérieures qui voudraient détourner l'agent de son devoir",
                "L'application équitable de la loi sans discrimination ni favoritisme",
                "Le courage de prendre des décisions difficiles mais justes",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span className="text-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <HandHeart className="h-8 w-8 text-primary" />
              </div>
              <div>
                <span className="text-lg text-primary font-semibold">C.</span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  Honnêteté
                </h2>
              </div>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              L'honnêteté est le pilier de l'intégrité professionnelle au sein de la DGM. 
              Elle se traduit par :
            </p>
            
            <ul className="space-y-4">
              {[
                "L'intégrité morale et professionnelle dans l'exercice de ses fonctions",
                "Le refus de toute forme de corruption ou de concussion",
                "L'interdiction de monnayer les informations ou les services publics",
                "Le refus de percevoir des sommes indues ou non autorisées",
                "L'interdiction de délivrer de faux documents ou de falsifier des informations",
                "La transparence dans la gestion des dossiers et des procédures",
                "La loyauté envers l'institution et l'État congolais",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                  <span className="text-muted-foreground leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
