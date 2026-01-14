import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/layout";
import { SEO } from "@/components/seo";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Newspaper, ArrowRight, FileCheck, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const categories = ["Tous", "Institutionnel", "Actualités", "Services", "Annonces"];

const articles = [
  {
    id: 1,
    title: "À propos de la DGM",
    slug: "a-propos",
    category: "Institutionnel",
    date: "01 sept 2025",
    excerpt: "Découvrez la Direction Générale de Migration et ses missions au service de la République Démocratique du Congo. La DGM est un service public chargé de la gestion et du contrôle des mouvements migratoires.",
  },
  {
    id: 2,
    title: "Présentation de la DGM",
    slug: "presentation",
    category: "Institutionnel",
    date: "30 mars 2022",
    excerpt: "Structure organisationnelle et services de la Direction Générale de Migration. Découvrez nos différentes directions et antennes à travers le territoire national.",
  },
  {
    id: 3,
    title: "Devise de la DGM",
    slug: "devise",
    category: "Institutionnel",
    date: "30 mars 2022",
    excerpt: "Courtoisie, Fermeté, Honnêteté - Les valeurs fondamentales qui guident notre action au quotidien dans le service public.",
  },
  {
    id: 4,
    title: "Nouveaux services en ligne",
    slug: "services-en-ligne",
    category: "Services",
    date: "15 jan 2025",
    excerpt: "La DGM modernise ses services avec le lancement de nouvelles fonctionnalités en ligne pour faciliter vos démarches administratives.",
  },
  {
    id: 5,
    title: "Campagne de sensibilisation",
    slug: "campagne-sensibilisation",
    category: "Annonces",
    date: "10 jan 2025",
    excerpt: "La DGM lance une campagne de sensibilisation sur les procédures de régularisation du séjour pour les étrangers en situation irrégulière.",
  },
];

export default function Actualites() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === "Tous" || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <SEO
        title="Actualités"
        description="Suivez les dernières nouvelles et annonces de la Direction Générale de Migration de la République Démocratique du Congo."
        path="/actualites"
      />
      <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Newspaper className="h-4 w-4" />
              Informations
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              Actualités
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Restez informé des dernières nouvelles et annonces de la Direction Générale de Migration.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`button-category-${category.toLowerCase()}`}
                >
                  {category}
                </Button>
              ))}
            </div>
            
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-articles"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16">
              <FileCheck className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">Aucun article trouvé</h3>
              <p className="text-muted-foreground">Essayez de modifier vos critères de recherche.</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {filteredArticles.map((article) => (
                  <Card key={article.id} className="overflow-hidden hover-elevate group">
                    <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                      <FileCheck className="h-16 w-16 text-primary/40 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {article.category}
                        </Badge>
                        <time className="text-xs text-muted-foreground">{article.date}</time>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>
                      <Link href={`/${article.slug}`}>
                        <Button variant="ghost" size="sm" className="gap-2 -ml-3" data-testid={`link-article-${article.slug}`}>
                          Lire la suite
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex justify-center gap-2 mt-12">
                <Button variant="outline" disabled>
                  Précédent
                </Button>
                <Button variant="outline" className="bg-primary text-primary-foreground">
                  1
                </Button>
                <Button variant="outline">
                  2
                </Button>
                <Button variant="outline">
                  Suivant
                </Button>
              </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
}
