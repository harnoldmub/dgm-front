import { Link } from "wouter";
import { ArrowRight, ExternalLink, Shield, Users, FileCheck, Globe, HandHeart, Scale, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";

export default function Home() {
  return (
    <Layout>
      <SEO 
        title="Accueil"
        description="Site officiel de la Direction Générale de Migration de la République Démocratique du Congo. Gestion des mouvements migratoires, visas, séjours et documents de voyage."
        path="/"
      />
      <HeroSection />
      <NotreRoleSection />
      <PresidentSection />
      <ArticlesSection />
      <FormulaireCTASection />
      <DeviseSection />
    </Layout>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/80 to-primary-dark/90"
        style={{
          backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
          <Shield className="h-4 w-4 text-white" />
          <span className="text-sm text-white/90 font-medium">République Démocratique du Congo</span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
          Site officiel de la<br />
          <span className="text-white/95">Direction Générale de Migration</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/85 max-w-3xl mx-auto mb-4 leading-relaxed">
          Venez et revenez visiter la République Démocratique du Congo (RDC) par la grande porte 
          accueillante de la Direction Générale de Migration (DGM).
        </p>
        
        <p className="text-base md:text-lg text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
          La RDC est une destination ouverte pour beaucoup d'entrepreneurs, de touristes, 
          grâce à la Direction Générale de Migration (DGM).
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 gap-2 px-8" data-testid="button-hero-contact">
              Nous contacter
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <a
            href="https://evisa.gouv.cd"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-hero-evisa"
          >
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 gap-2 px-8"
            >
              e-Visa RDC
              <ExternalLink className="h-4 w-4" />
            </Button>
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

function NotreRoleSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Nos Missions
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              NOTRE RÔLE
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              La Direction Générale de Migration (DGM), joue un grand rôle pour faciliter 
              l'entrée et la sortie harmonieuse de tous les nationaux et les étrangers.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              La circulation des personnes et de leurs biens est une réalité incontournable.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Shield, title: "Contrôle", desc: "Surveillance des frontières" },
              { icon: Users, title: "Accueil", desc: "Service aux voyageurs" },
              { icon: FileCheck, title: "Documents", desc: "Délivrance de visas" },
              { icon: Globe, title: "Coopération", desc: "Relations internationales" },
            ].map((item, index) => (
              <Card key={index} className="p-6 hover-elevate">
                <item.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PresidentSection() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <div className="relative">
          <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border-4 border-primary/20">
            <Users className="h-16 w-16 md:h-20 md:w-20 text-primary/60" />
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Félix Antoine Tshisekedi Tshilombo
          </h2>
          <p className="text-primary font-semibold uppercase tracking-wider text-sm mb-8">
            Chef de l'État
          </p>
          
          <blockquote className="relative">
            <div className="text-6xl text-primary/20 absolute -top-4 left-0 md:-left-8" style={{ fontFamily: 'serif' }}>"</div>
            <div className="space-y-4 text-lg md:text-xl text-muted-foreground italic leading-relaxed px-8">
              <p>Dans l'unité, dans l'amour, travaillons pour notre réussite collective.</p>
              <p>Rendons notre pays grand.</p>
              <p>C'est dans les moments des grands défis que les talents éclosent.</p>
            </div>
            <div className="text-6xl text-primary/20 absolute -bottom-8 right-0 md:-right-8" style={{ fontFamily: 'serif' }}>"</div>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function ArticlesSection() {
  const articles = [
    {
      id: 1,
      title: "A propos",
      date: "01 sept 2025",
      excerpt: "Découvrez la Direction Générale de Migration et ses missions au service de la République Démocratique du Congo.",
      slug: "a-propos",
    },
    {
      id: 2,
      title: "Présentation de la DGM",
      date: "30 mars 2022",
      excerpt: "Structure organisationnelle et services de la Direction Générale de Migration.",
      slug: "presentation",
    },
    {
      id: 3,
      title: "Devise de la DGM",
      date: "30 mars 2022",
      excerpt: "Courtoisie, Fermeté, Honnêteté - Les valeurs fondamentales qui guident notre action.",
      slug: "devise",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Derniers articles
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Restez informé des dernières actualités et informations de la DGM
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article) => (
            <Card key={article.id} className="overflow-hidden hover-elevate group">
              <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                <FileCheck className="h-16 w-16 text-primary/40 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <CardContent className="p-6">
                <time className="text-xs text-muted-foreground uppercase tracking-wider">{article.date}</time>
                <h3 className="text-xl font-semibold text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
                <Link href={`/${article.slug}`}>
                  <Button variant="ghost" size="sm" className="gap-2 -ml-3" data-testid={`link-article-${article.slug}`}>
                    En savoir plus
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Link href="/actualites">
            <Button variant="outline" size="lg" className="gap-2" data-testid="link-all-articles">
              Voir toutes les actualités
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function FormulaireCTASection() {
  return (
    <section className="py-16 md:py-24 bg-primary">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
          Gagnez du temps en complétant votre formulaire en ligne !
        </h2>
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          Simplifiez vos démarches administratives en remplissant votre demande directement sur notre plateforme.
        </p>
        <Link href="/formulaire">
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 gap-2 px-8"
            data-testid="button-formulaire-cta"
          >
            Demande de formulaire
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}

function DeviseSection() {
  const deviseItems = [
    {
      letter: "A",
      title: "Courtoisie",
      icon: Heart,
      items: [
        "Politesse dans les rapports avec le public",
        "Bonne image du service et de l'État",
        "Abstention de menaces et d'injures",
        "Impartialité dans le traitement des dossiers",
      ],
    },
    {
      letter: "B",
      title: "Fermeté",
      icon: Scale,
      items: [
        "Une détermination inflexible dans l'application des lois",
        "Une aptitude à se faire respecter et obéir",
      ],
    },
    {
      letter: "C",
      title: "Honnêteté",
      icon: HandHeart,
      items: [
        "Intégrité morale et professionnelle",
        "Pas de corruption ni de concussion",
        "Ne pas monnayer les informations",
        "Ne pas percevoir de sommes indues",
        "Ne pas délivrer de faux documents",
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Notre devise
          </h2>
          <blockquote className="text-2xl md:text-3xl text-primary font-semibold italic">
            « Courtoisie, Fermeté, Honnêteté »
          </blockquote>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {deviseItems.map((item) => (
            <Card key={item.letter} className="p-6 md:p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <span className="text-sm text-primary font-medium">{item.letter}.</span>
                  <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                </div>
              </div>
              <ul className="space-y-3">
                {item.items.map((text, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-sm leading-relaxed">{text}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Link href="/devise">
            <Button variant="outline" size="lg" className="gap-2" data-testid="link-devise">
              En savoir plus sur notre devise
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
