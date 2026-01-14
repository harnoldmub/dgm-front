import { Link } from "wouter";
import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, ArrowRight, ExternalLink, Clock, CheckCircle, AlertCircle } from "lucide-react";

export default function Formulaire() {
  const formTypes = [
    {
      title: "Demande de Visa",
      description: "Formulaire pour les demandes de visa d'entrée en République Démocratique du Congo.",
      requirements: ["Passeport valide", "Photos d'identité", "Justificatif d'hébergement"],
      processing: "3-5 jours ouvrables",
    },
    {
      title: "Prolongation de Séjour",
      description: "Formulaire pour prolonger votre autorisation de séjour sur le territoire congolais.",
      requirements: ["Visa actuel valide", "Justificatif de motif", "Preuve de ressources"],
      processing: "2-3 jours ouvrables",
    },
    {
      title: "Carte de Séjour",
      description: "Demande de carte de séjour pour les résidents étrangers de longue durée.",
      requirements: ["Contrat de travail ou bail", "Casier judiciaire", "Certificat médical"],
      processing: "10-15 jours ouvrables",
    },
    {
      title: "Laissez-Passer",
      description: "Document de voyage temporaire pour les situations d'urgence.",
      requirements: ["Déclaration de perte", "Photos d'identité", "Justificatif d'identité"],
      processing: "24-48 heures",
    },
  ];

  return (
    <Layout>
      <SEO
        title="Demande de formulaire"
        description="Préparez vos documents pour vos démarches migratoires. Formulaires pour visa, séjour, carte de séjour et laissez-passer."
        path="/formulaire"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <FileText className="h-4 w-4" />
              Démarches en ligne
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Demande de formulaire
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Gagnez du temps en préparant vos documents à l'avance. Sélectionnez le type de 
              formulaire dont vous avez besoin et suivez les instructions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-6">
            {formTypes.map((form, index) => (
              <Card key={index} className="p-6 hover-elevate">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-foreground mb-1">{form.title}</h2>
                    <p className="text-sm text-muted-foreground">{form.description}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-foreground mb-2">Documents requis :</h3>
                  <ul className="space-y-1">
                    {form.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>Délai de traitement : {form.processing}</span>
                </div>
                
                <Link href="/contact">
                  <Button variant="outline" className="w-full gap-2" data-testid={`button-form-${index}`}>
                    Faire une demande
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <Card className="p-6 md:p-8 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Important</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Pour les demandes de visa en ligne, nous vous recommandons d'utiliser la plateforme 
                  officielle e-Visa qui offre un traitement plus rapide et sécurisé.
                </p>
                <a
                  href="https://evisa.gouv.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-evisa-formulaire"
                >
                  <Button className="gap-2">
                    Accéder à e-Visa
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Besoin d'aide ?
          </h2>
          <p className="text-muted-foreground mb-6">
            Notre équipe est disponible pour répondre à vos questions sur les procédures et documents requis.
          </p>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="gap-2" data-testid="link-formulaire-contact">
              Nous contacter
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
