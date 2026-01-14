import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Card } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function MentionsLegales() {
  return (
    <Layout>
      <SEO
        title="Mentions légales"
        description="Mentions légales du site officiel de la Direction Générale de Migration de la République Démocratique du Congo."
        path="/mentions-legales"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <FileText className="h-4 w-4" />
              Informations légales
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Mentions légales
            </h1>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="space-y-8">
            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Éditeur du site</h2>
              <div className="text-muted-foreground space-y-2">
                <p><strong className="text-foreground">Direction Générale de Migration (DGM)</strong></p>
                <p>30, Boulevard du 30 Juin Fulton</p>
                <p>Kinshasa-Gombe</p>
                <p>République Démocratique du Congo</p>
                <p className="mt-4">Téléphone : +243 97 296 3195 / +243 84 030 4237</p>
                <p>Email : support@dgm.cd</p>
              </div>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Directeur de la publication</h2>
              <p className="text-muted-foreground">
                Le Directeur Général de la Direction Générale de Migration de la République Démocratique du Congo.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Hébergement</h2>
              <p className="text-muted-foreground">
                Ce site est hébergé sur des serveurs sécurisés conformes aux normes de sécurité en vigueur.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Propriété intellectuelle</h2>
              <p className="text-muted-foreground leading-relaxed">
                L'ensemble des contenus présents sur ce site (textes, images, graphismes, logo, icônes, etc.) 
                sont la propriété exclusive de la Direction Générale de Migration, sauf mention contraire. 
                Toute reproduction, représentation, modification, publication, adaptation de tout ou partie 
                des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans 
                autorisation écrite préalable de la DGM.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Responsabilité</h2>
              <p className="text-muted-foreground leading-relaxed">
                La DGM s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur 
                ce site. Cependant, elle ne peut garantir l'exhaustivité ou l'absence d'erreurs dans les 
                informations présentées. Les informations contenues sur ce site sont susceptibles de 
                modification sans préavis. La DGM décline toute responsabilité en cas de difficultés 
                rencontrées lors de l'utilisation du site.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Liens externes</h2>
              <p className="text-muted-foreground leading-relaxed">
                Le site peut contenir des liens vers d'autres sites. La DGM n'exerce aucun contrôle sur 
                ces sites et décline toute responsabilité quant à leur contenu ou leur fonctionnement.
              </p>
            </Card>

            <Card className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Droit applicable</h2>
              <p className="text-muted-foreground leading-relaxed">
                Les présentes mentions légales sont régies par le droit de la République Démocratique du Congo. 
                En cas de litige, les tribunaux congolais seront seuls compétents.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
