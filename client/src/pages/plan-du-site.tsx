import { Link } from "wouter";
import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Card } from "@/components/ui/card";
import { Map, Home, Building, FileText, Newspaper, Users, Phone, Shield, ExternalLink } from "lucide-react";

export default function PlanDuSite() {
  const sections = [
    {
      title: "Accueil",
      icon: Home,
      links: [
        { href: "/", label: "Page d'accueil" },
      ],
    },
    {
      title: "À propos",
      icon: Building,
      links: [
        { href: "/a-propos", label: "À propos de la DGM" },
        { href: "/presentation", label: "Présentation de la DGM" },
        { href: "/devise", label: "Notre devise" },
      ],
    },
    {
      title: "Services",
      icon: Users,
      links: [
        { href: "/services", label: "Nos services" },
        { href: "/formulaire", label: "Demande de formulaire" },
      ],
    },
    {
      title: "Actualités",
      icon: Newspaper,
      links: [
        { href: "/actualites", label: "Toutes les actualités" },
      ],
    },
    {
      title: "Contact",
      icon: Phone,
      links: [
        { href: "/contact", label: "Nous contacter" },
      ],
    },
    {
      title: "Informations légales",
      icon: Shield,
      links: [
        { href: "/mentions-legales", label: "Mentions légales" },
        { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
        { href: "/accessibilite", label: "Accessibilité" },
        { href: "/plan-du-site", label: "Plan du site" },
      ],
    },
  ];

  return (
    <Layout>
      <SEO
        title="Plan du site"
        description="Plan de navigation du site officiel de la Direction Générale de Migration de la République Démocratique du Congo."
        path="/plan-du-site"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Map className="h-4 w-4" />
              Navigation
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Plan du site
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Retrouvez facilement toutes les pages de notre site grâce à ce plan de navigation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <section.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
                </div>
                <ul className="space-y-2">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                        data-testid={`link-sitemap-${link.href.replace(/\//g, "-")}`}
                      >
                        <FileText className="h-4 w-4" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <ExternalLink className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Liens externes</h2>
              </div>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://evisa.gouv.cd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                    data-testid="link-sitemap-evisa"
                  >
                    <ExternalLink className="h-4 w-4" />
                    e-Visa RDC
                  </a>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
