import { Link } from "wouter";
import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <SEO
        title="Page non trouvée"
        description="La page demandée n'existe pas. Retournez à l'accueil ou consultez le plan du site."
        path=""
      />
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <div className="mb-8">
            <span className="text-8xl md:text-9xl font-bold text-primary/20">404</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Page non trouvée
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée. 
            Vérifiez l'adresse URL ou retournez à l'accueil.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/">
              <Button size="lg" className="gap-2" data-testid="button-404-home">
                <Home className="h-4 w-4" />
                Retour à l'accueil
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg" 
              className="gap-2"
              onClick={() => window.history.back()}
              data-testid="button-404-back"
            >
              <ArrowLeft className="h-4 w-4" />
              Page précédente
            </Button>
          </div>
          
          <div className="mt-16 pt-8 border-t border-border">
            <h2 className="text-lg font-semibold text-foreground mb-4">Pages utiles</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { href: "/services", label: "Services" },
                { href: "/contact", label: "Contact" },
                { href: "/actualites", label: "Actualités" },
                { href: "/plan-du-site", label: "Plan du site" },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <Button variant="ghost" size="sm" data-testid={`link-404-${link.label.toLowerCase()}`}>
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
