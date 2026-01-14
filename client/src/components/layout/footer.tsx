import { Link } from "wouter";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import dgmLogo from "@assets/dgm-logo_1768403220407.jpg";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4" data-testid="link-footer-logo">
              <img
                src={dgmLogo}
                alt="DGM"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              La Direction Générale de Migration (DGM) est un service public chargé 
              de la gestion et du contrôle des mouvements migratoires sur le territoire 
              de la République Démocratique du Congo.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Liens rapides</h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Accueil" },
                { href: "/a-propos", label: "À propos" },
                { href: "/services", label: "Services" },
                { href: "/actualites", label: "Actualités" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="https://evisa.gouv.cd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                  data-testid="link-footer-evisa"
                >
                  e-Visa RDC
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>30, Boulevard du 30 Juin Fulton, Kinshasa-Gombe, Rép. Dém. du Congo</span>
              </li>
              <li>
                <a
                  href="tel:+243972963195"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-phone-1"
                >
                  <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                  +243 97 296 3195
                </a>
              </li>
              <li>
                <a
                  href="tel:+243840304237"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-phone-2"
                >
                  <Phone className="h-4 w-4 flex-shrink-0 text-primary" />
                  +243 84 030 4237
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@dgm.cd"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                  data-testid="link-footer-email"
                >
                  <Mail className="h-4 w-4 flex-shrink-0 text-primary" />
                  support@dgm.cd
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Informations légales</h3>
            <ul className="space-y-3">
              {[
                { href: "/mentions-legales", label: "Mentions légales" },
                { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
                { href: "/accessibilite", label: "Accessibilité" },
                { href: "/plan-du-site", label: "Plan du site" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} Direction Générale de Migration - République Démocratique du Congo. 
              Tous droits réservés.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs text-muted-foreground">
                Site officiel du gouvernement de la RDC
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
