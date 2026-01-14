import { Link } from "wouter";
import { Layout } from "@/components/layout/layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/seo";
import { 
  Plane, 
  FileText, 
  Shield, 
  HelpCircle, 
  ArrowRight, 
  Clock, 
  CheckCircle,
  ExternalLink,
  Users,
  Home as HomeIcon
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Plane,
      title: "Visa",
      description: "Demandes de visa d'entrée, visa de transit, visa diplomatique et visa de courtoisie pour les visiteurs étrangers.",
      features: ["Visa touristique", "Visa d'affaires", "Visa diplomatique", "Visa de transit"],
      link: "/contact",
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      icon: HomeIcon,
      title: "Séjour",
      description: "Gestion des autorisations de séjour, prolongations de visa et régularisation de situation migratoire.",
      features: ["Carte de séjour", "Prolongation de visa", "Régularisation", "Changement de statut"],
      link: "/contact",
      color: "bg-green-500/10 text-green-600 dark:text-green-400",
    },
    {
      icon: Shield,
      title: "Contrôle aux frontières",
      description: "Services de contrôle migratoire aux points d'entrée et de sortie du territoire national.",
      features: ["Contrôle des passeports", "Vérification des visas", "Enregistrement des entrées/sorties"],
      link: "/contact",
      color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    },
    {
      icon: FileText,
      title: "Documents",
      description: "Délivrance et renouvellement des documents officiels de voyage et d'identité.",
      features: ["Laissez-passer", "Attestations", "Certificats", "Documents de voyage"],
      link: "/contact",
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
  ];

  const faqs = [
    {
      question: "Quels documents sont nécessaires pour une demande de visa ?",
      answer: "Les documents requis incluent : passeport valide (6 mois minimum), photos d'identité, formulaire de demande rempli, preuve d'hébergement, billet d'avion aller-retour, et justificatif de moyens financiers.",
    },
    {
      question: "Combien de temps prend le traitement d'une demande de visa ?",
      answer: "Le délai de traitement varie selon le type de visa : 3 à 5 jours ouvrables pour un visa touristique standard, et jusqu'à 2 semaines pour les visas d'affaires ou de longue durée.",
    },
    {
      question: "Puis-je prolonger mon visa une fois en RDC ?",
      answer: "Oui, les prolongations de visa sont possibles. Vous devez vous présenter à la direction provinciale de la DGM de votre lieu de séjour avant l'expiration de votre visa actuel.",
    },
    {
      question: "Comment obtenir une carte de séjour ?",
      answer: "La carte de séjour est délivrée aux étrangers résidant en RDC pour une durée supérieure à 3 mois. La demande se fait auprès de la DGM avec les justificatifs appropriés (contrat de travail, titre de propriété, etc.).",
    },
  ];

  return (
    <Layout>
      <SEO 
        title="Services"
        description="Découvrez les services de la DGM : visa, séjour, contrôle aux frontières, documents de voyage. FAQ et informations sur les démarches migratoires."
        path="/services"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Users className="h-4 w-4" />
              Nos prestations
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Services
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Découvrez l'ensemble des services proposés par la Direction Générale de Migration 
              pour faciliter vos démarches migratoires.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {services.map((service, index) => (
              <Card key={index} className="p-6 md:p-8 hover-elevate">
                <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6`}>
                  <service.icon className="h-7 w-7" />
                </div>
                
                <h2 className="text-2xl font-bold text-foreground mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  {service.title}
                </h2>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link href={service.link}>
                  <Button variant="outline" className="gap-2" data-testid={`link-service-${service.title.toLowerCase()}`}>
                    En savoir plus
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="h-6 w-6 text-white/80" />
            <span className="text-white/80 font-medium">Service en ligne</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Demande de e-Visa
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Simplifiez vos démarches en effectuant votre demande de visa en ligne via notre plateforme e-Visa.
          </p>
          <a
            href="https://evisa.gouv.cd"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-evisa-services"
          >
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2">
              Accéder au e-Visa
              <ExternalLink className="h-4 w-4" />
            </Button>
          </a>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <HelpCircle className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              Questions fréquentes
            </h2>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <p className="text-muted-foreground mb-4">Vous avez d'autres questions ?</p>
            <Link href="/contact">
              <Button variant="outline" className="gap-2" data-testid="link-faq-contact">
                Contactez-nous
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
