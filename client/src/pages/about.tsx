import { Layout } from "@/components/layout/layout";
import { Card } from "@/components/ui/card";
import { SEO } from "@/components/seo";
import { Shield, FileCheck, Users, Globe, HandHeart, Building, Eye, Target } from "lucide-react";

export default function About() {
  const missions = [
    {
      icon: Shield,
      title: "Contrôle migratoire",
      description: "Assurer la surveillance des frontières terrestres, aériennes et maritimes.",
    },
    {
      icon: FileCheck,
      title: "Gestion administrative",
      description: "Délivrer les documents officiels relatifs à l'entrée, au séjour et à la sortie des étrangers et des nationaux.",
    },
    {
      icon: Users,
      title: "Lutte contre l'immigration irrégulière",
      description: "Prévenir et réprimer toute tentative d'entrée ou de séjour illégal.",
    },
    {
      icon: HandHeart,
      title: "Protection et assistance",
      description: "Garantir le respect des droits fondamentaux des migrants conformément aux lois nationales et conventions internationales.",
    },
    {
      icon: Globe,
      title: "Coopération internationale",
      description: "Collaborer avec les institutions régionales et mondiales en matière de migration, sécurité et mobilité.",
    },
  ];

  return (
    <Layout>
      <SEO 
        title="À propos"
        description="Découvrez la Direction Générale de Migration de la RDC : ses missions, son organisation et sa vision pour une gestion efficace des flux migratoires."
        path="/a-propos"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Building className="h-4 w-4" />
              Institution
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              À propos de la DGM
            </h1>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              La Direction Générale de Migration (DGM) est un service public chargé de la gestion 
              et du contrôle des mouvements migratoires sur le territoire de la République Démocratique 
              du Congo. Elle veille à l'application de la politique migratoire de l'État et joue un 
              rôle central dans la régulation des flux de personnes entrant et sortant du pays.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Son action vise à garantir un équilibre entre la libre circulation des personnes, 
              la sécurité nationale et le respect des engagements internationaux en matière de 
              mobilité humaine.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <Target className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              Missions principales
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {missions.map((mission, index) => (
              <Card key={index} className="p-6 hover-elevate">
                <mission.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{mission.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{mission.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <Building className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              Organisation
            </h2>
          </div>
          
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-6">
              La DGM comprend :
            </p>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                <span>Une <strong className="text-foreground">administration centrale</strong> qui définit les politiques et stratégies.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                <span>Des <strong className="text-foreground">directions provinciales et antennes frontalières</strong> chargées de l'exécution sur le terrain.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                <span>Des <strong className="text-foreground">services spécialisés</strong> dans l'identification, la délivrance de documents, le suivi statistique et la sécurité migratoire.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <Eye className="h-6 w-6 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
              Vision
            </h2>
          </div>
          
          <Card className="p-8 bg-primary/5 border-primary/20">
            <p className="text-lg md:text-xl text-foreground leading-relaxed italic">
              « Être une institution moderne et performante, capable de gérer efficacement les flux 
              migratoires, tout en favorisant la mobilité régulière et sécurisée des personnes. »
            </p>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
