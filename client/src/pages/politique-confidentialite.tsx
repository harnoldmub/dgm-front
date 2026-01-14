import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Card } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function PolitiqueConfidentialite() {
  return (
    <Layout>
      <SEO
        title="Politique de confidentialité"
        description="Politique de confidentialité et protection des données personnelles de la Direction Générale de Migration."
        path="/politique-de-confidentialite"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Protection des données
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Politique de confidentialité
            </h1>
            <p className="text-lg text-muted-foreground">
              Dernière mise à jour : Janvier 2025
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                La Direction Générale de Migration (DGM) de la République Démocratique du Congo s'engage 
                à protéger la vie privée des utilisateurs de son site internet. Cette politique de 
                confidentialité explique comment nous collectons, utilisons et protégeons vos données personnelles.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Données collectées</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nous pouvons collecter les types de données suivants :
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Données d'identification :</strong> nom, prénom, nationalité</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Données de contact :</strong> adresse email, numéro de téléphone</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Données de navigation :</strong> adresse IP, type de navigateur, pages visitées</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Données de correspondance :</strong> messages envoyés via le formulaire de contact</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Utilisation des données</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Vos données personnelles sont utilisées pour :
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Répondre à vos demandes d'information</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Traiter vos demandes de services migratoires</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Améliorer nos services et l'expérience utilisateur</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>Respecter nos obligations légales</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Protection des données</h2>
              <p className="text-muted-foreground leading-relaxed">
                Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées 
                pour protéger vos données personnelles contre tout accès non autorisé, modification, 
                divulgation ou destruction. L'accès aux données est limité aux agents autorisés dans 
                le cadre de leurs fonctions.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Conservation des données</h2>
              <p className="text-muted-foreground leading-relaxed">
                Vos données personnelles sont conservées pendant la durée nécessaire à la réalisation 
                des finalités pour lesquelles elles ont été collectées, ou conformément aux exigences 
                légales applicables en matière de conservation des documents administratifs.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Vos droits</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Conformément à la législation applicable, vous disposez des droits suivants :
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Droit d'accès :</strong> obtenir des informations sur le traitement de vos données</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Droit de rectification :</strong> demander la correction de données inexactes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Droit à l'effacement :</strong> demander la suppression de vos données dans certains cas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span><strong className="text-foreground">Droit d'opposition :</strong> vous opposer au traitement de vos données</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                Pour toute question relative à cette politique de confidentialité ou pour exercer vos droits, 
                vous pouvez nous contacter à l'adresse suivante :<br /><br />
                <strong className="text-foreground">Direction Générale de Migration</strong><br />
                30, Boulevard du 30 Juin Fulton<br />
                Kinshasa-Gombe, République Démocratique du Congo<br />
                Email : support@dgm.cd
              </p>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
