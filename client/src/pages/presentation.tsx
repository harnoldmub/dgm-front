import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Building, Users, Shield, FileText, Database, Wrench, Wallet, GraduationCap, MapPin, Download } from "lucide-react";

export default function Presentation() {
  const services = [
    {
      id: "police-frontieres",
      icon: Shield,
      title: "Police des Frontières",
      content: "Service chargé de la surveillance et du contrôle des points d'entrée et de sortie du territoire national. Assure la vérification des documents de voyage et le contrôle des flux migratoires aux frontières terrestres, aériennes et maritimes.",
    },
    {
      id: "police-etrangers",
      icon: Users,
      title: "Police des Étrangers",
      content: "Service responsable du suivi et du contrôle du séjour des étrangers sur le territoire national. Gère les autorisations de séjour, les prolongations de visa et veille au respect de la réglementation en matière d'immigration.",
    },
    {
      id: "chancellerie",
      icon: FileText,
      title: "Chancellerie",
      content: "Service en charge de la délivrance des documents officiels de voyage et d'identité. Gère les passeports, laissez-passer et autres documents administratifs nécessaires aux déplacements internationaux.",
    },
    {
      id: "etudes-documentation",
      icon: Database,
      title: "Études, Documentation et Informatique",
      content: "Service responsable de la collecte, du traitement et de l'analyse des données migratoires. Gère les systèmes d'information et assure la production de statistiques et études sur les flux migratoires.",
    },
    {
      id: "technique-logistique",
      icon: Wrench,
      title: "Technique, Logistique et Transmission",
      content: "Service en charge de la maintenance des équipements, de la logistique opérationnelle et des systèmes de communication. Assure le bon fonctionnement des infrastructures techniques de la DGM.",
    },
    {
      id: "finances",
      icon: Wallet,
      title: "Finances",
      content: "Service responsable de la gestion financière et comptable de la DGM. Gère le budget, les recettes et les dépenses de l'institution conformément aux règles de la comptabilité publique.",
    },
    {
      id: "rh-formation",
      icon: GraduationCap,
      title: "Ressources Humaines et Formation",
      content: "Service chargé de la gestion du personnel, du recrutement, de la formation continue et du développement des compétences des agents de la DGM.",
    },
  ];

  return (
    <Layout>
      <SEO
        title="Présentation"
        description="Structure organisationnelle et services de la Direction Générale de Migration. Découvrez nos directions provinciales et antennes frontalières."
        path="/presentation"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Building className="h-4 w-4" />
              Structure
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Présentation de la DGM
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Découvrez l'organisation et les différents services de la Direction Générale de Migration.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8" style={{ fontFamily: 'var(--font-heading)' }}>
            Services et Directions
          </h2>
          
          <Accordion type="single" collapsible className="space-y-4">
            {services.map((service) => (
              <AccordionItem key={service.id} value={service.id} className="border rounded-lg px-4">
                <AccordionTrigger className="hover:no-underline py-4" data-testid={`accordion-${service.id}`}>
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-semibold text-foreground">{service.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4 pl-13">
                  <p className="text-muted-foreground leading-relaxed ml-13">
                    {service.content}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <MapPin className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              Couverture territoriale
            </h2>
          </div>
          
          <Card className="p-6 md:p-8">
            <p className="text-lg text-foreground font-semibold mb-4">
              26 Directions provinciales
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              La DGM dispose de directions provinciales réparties sur l'ensemble du territoire national, 
              assurant ainsi une présence effective dans toutes les provinces de la République Démocratique du Congo.
            </p>
            <p className="text-lg text-foreground font-semibold mb-4">
              Services rattachés près des Missions diplomatiques
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Des services de la DGM sont également présents auprès des ambassades et consulats de la RDC 
              à l'étranger, facilitant les démarches des Congolais de la diaspora et des étrangers 
              souhaitant se rendre en RDC.
            </p>
          </Card>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <Download className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              Documents officiels
            </h2>
          </div>
          
          <Card className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-foreground mb-1">Décret portant organisation de la DGM</h3>
              <p className="text-sm text-muted-foreground">Document officiel définissant l'organisation et les attributions de la DGM</p>
            </div>
            <Button variant="outline" className="gap-2 flex-shrink-0" data-testid="button-download-decret">
              <Download className="h-4 w-4" />
              Télécharger (PDF)
            </Button>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
