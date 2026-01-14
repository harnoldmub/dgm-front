import { useState } from "react";
import { Search, ExternalLink, Plane, FileCheck, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const VISA_EXEMPT_COUNTRIES = [
  "Angola",
  "Burundi",
  "Congo-Brazzaville",
  "Rwanda",
  "Zambie",
  "Zimbabwe",
  "Tanzanie",
  "Kenya",
  "Ouganda",
];

const ALL_COUNTRIES = [
  "Afghanistan", "Afrique du Sud", "Albanie", "Algérie", "Allemagne", "Andorre", "Angola", "Antigua-et-Barbuda", "Arabie saoudite", "Argentine",
  "Arménie", "Australie", "Autriche", "Azerbaïdjan", "Bahamas", "Bahreïn", "Bangladesh", "Barbade", "Belgique", "Belize",
  "Bénin", "Bhoutan", "Biélorussie", "Birmanie", "Bolivie", "Bosnie-Herzégovine", "Botswana", "Brésil", "Brunei", "Bulgarie",
  "Burkina Faso", "Burundi", "Cambodge", "Cameroun", "Canada", "Cap-Vert", "Centrafrique", "Chili", "Chine", "Chypre",
  "Colombie", "Comores", "Congo-Brazzaville", "Corée du Nord", "Corée du Sud", "Costa Rica", "Côte d'Ivoire", "Croatie", "Cuba", "Danemark",
  "Djibouti", "Dominique", "Égypte", "Émirats arabes unis", "Équateur", "Érythrée", "Espagne", "Estonie", "Eswatini", "États-Unis",
  "Éthiopie", "Fidji", "Finlande", "France", "Gabon", "Gambie", "Géorgie", "Ghana", "Grèce", "Grenade",
  "Guatemala", "Guinée", "Guinée équatoriale", "Guinée-Bissau", "Guyana", "Haïti", "Honduras", "Hongrie", "Inde", "Indonésie",
  "Irak", "Iran", "Irlande", "Islande", "Israël", "Italie", "Jamaïque", "Japon", "Jordanie", "Kazakhstan",
  "Kenya", "Kirghizistan", "Kiribati", "Koweït", "Laos", "Lesotho", "Lettonie", "Liban", "Liberia", "Libye",
  "Liechtenstein", "Lituanie", "Luxembourg", "Macédoine du Nord", "Madagascar", "Malaisie", "Malawi", "Maldives", "Mali", "Malte",
  "Maroc", "Maurice", "Mauritanie", "Mexique", "Micronésie", "Moldavie", "Monaco", "Mongolie", "Monténégro", "Mozambique",
  "Namibie", "Nauru", "Népal", "Nicaragua", "Niger", "Nigeria", "Norvège", "Nouvelle-Zélande", "Oman", "Ouganda",
  "Ouzbékistan", "Pakistan", "Palaos", "Palestine", "Panama", "Papouasie-Nouvelle-Guinée", "Paraguay", "Pays-Bas", "Pérou", "Philippines",
  "Pologne", "Portugal", "Qatar", "République dominicaine", "République du Congo", "République tchèque", "Roumanie", "Royaume-Uni", "Russie", "Rwanda",
  "Saint-Kitts-et-Nevis", "Saint-Vincent-et-les-Grenadines", "Sainte-Lucie", "Salomon", "Salvador", "Samoa", "São Tomé-et-Príncipe", "Sénégal", "Serbie", "Seychelles",
  "Sierra Leone", "Singapour", "Slovaquie", "Slovénie", "Somalie", "Soudan", "Soudan du Sud", "Sri Lanka", "Suède", "Suisse",
  "Suriname", "Syrie", "Tadjikistan", "Tanzanie", "Tchad", "Thaïlande", "Timor oriental", "Togo", "Tonga", "Trinité-et-Tobago",
  "Tunisie", "Turkménistan", "Turquie", "Tuvalu", "Ukraine", "Uruguay", "Vanuatu", "Vatican", "Venezuela", "Viêt Nam",
  "Yémen", "Zambie", "Zimbabwe"
];

const DOCUMENT_TYPES = [
  { value: "ordinary", label: "Passeport ordinaire" },
  { value: "refugee", label: "Passeport réfugié ou apatride" },
  { value: "diplomatic", label: "Passeport diplomatique" },
  { value: "service", label: "Passeport de service ou mission" },
  { value: "special", label: "Passeport spécial" },
  { value: "official", label: "Passeport officiel" },
  { value: "laissez-passer", label: "Laissez-passer des Nations Unies" },
];

const TRIP_PURPOSES = [
  { value: "tourist", label: "Tourisme" },
  { value: "business", label: "Affaires" },
  { value: "event", label: "Événement" },
  { value: "other", label: "Autre" },
];

const OTHER_VISAS = [
  { value: "none", label: "Aucun" },
  { value: "australia", label: "Visa Australie" },
  { value: "canada", label: "Visa Canada" },
  { value: "ireland", label: "Visa Irlande" },
  { value: "japan", label: "Visa Japon" },
  { value: "newzealand", label: "Visa Nouvelle-Zélande" },
  { value: "norway", label: "Visa Norvège" },
  { value: "schengen", label: "Visa Schengen" },
  { value: "uk", label: "Visa Royaume-Uni" },
  { value: "usa", label: "Visa États-Unis" },
];

export function VisaChecker() {
  const [nationality, setNationality] = useState<string>("");
  const [residence, setResidence] = useState<string>("");
  const [documentType, setDocumentType] = useState<string>("");
  const [tripPurpose, setTripPurpose] = useState<string>("");
  const [otherVisa, setOtherVisa] = useState<string>("");
  const [showResult, setShowResult] = useState(false);
  const [needsVisa, setNeedsVisa] = useState(false);

  const isFormValid = nationality && residence && documentType && tripPurpose && otherVisa;

  const checkVisa = () => {
    if (!isFormValid) return;
    
    const isExempt = VISA_EXEMPT_COUNTRIES.some(
      country => country.toLowerCase() === nationality.toLowerCase()
    ) && documentType === "ordinary";
    
    setNeedsVisa(!isExempt);
    setShowResult(true);
  };

  const closeDialog = () => {
    setShowResult(false);
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Ai-je besoin d'un visa pour la RDC ?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Vérifiez si vous avez besoin d'un visa pour entrer en République Démocratique du Congo
          </p>
        </div>

        <Card className="max-w-5xl mx-auto">
          <CardContent className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Nationalité / Citoyenneté <span className="text-destructive">*</span>
                </label>
                <Select value={nationality} onValueChange={setNationality}>
                  <SelectTrigger className="w-full" data-testid="select-nationality">
                    <SelectValue placeholder="Sélectionner un pays" />
                  </SelectTrigger>
                  <SelectContent>
                    {ALL_COUNTRIES.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Pays de résidence <span className="text-destructive">*</span>
                </label>
                <Select value={residence} onValueChange={setResidence}>
                  <SelectTrigger className="w-full" data-testid="select-residence">
                    <SelectValue placeholder="Sélectionner un pays" />
                  </SelectTrigger>
                  <SelectContent>
                    {ALL_COUNTRIES.map((country) => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Type de document (Passeport) <span className="text-destructive">*</span>
                </label>
                <Select value={documentType} onValueChange={setDocumentType}>
                  <SelectTrigger className="w-full" data-testid="select-document-type">
                    <SelectValue placeholder="Sélectionner un type" />
                  </SelectTrigger>
                  <SelectContent>
                    {DOCUMENT_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Motif du voyage <span className="text-destructive">*</span>
                </label>
                <Select value={tripPurpose} onValueChange={setTripPurpose}>
                  <SelectTrigger className="w-full" data-testid="select-trip-purpose">
                    <SelectValue placeholder="Sélectionner un motif" />
                  </SelectTrigger>
                  <SelectContent>
                    {TRIP_PURPOSES.map((purpose) => (
                      <SelectItem key={purpose.value} value={purpose.value}>
                        {purpose.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Possédez-vous un autre visa valide ? <span className="text-destructive">*</span>
                </label>
                <Select value={otherVisa} onValueChange={setOtherVisa}>
                  <SelectTrigger className="w-full" data-testid="select-other-visa">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    {OTHER_VISAS.map((visa) => (
                      <SelectItem key={visa.value} value={visa.value}>
                        {visa.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button 
                  onClick={checkVisa} 
                  disabled={!isFormValid}
                  className="gap-2 w-full h-10"
                  data-testid="button-check-visa"
                >
                  <Search className="h-4 w-4" />
                  Vérifier
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-8 border-t border-border">
              <a
                href="https://evisa.gouv.cd"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                data-testid="link-apply-evisa"
              >
                <Card className="hover-elevate h-full">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Plane className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Demander un e-Visa</h3>
                      <p className="text-sm text-muted-foreground">Faire une demande en ligne</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </a>

              <a
                href="https://evisa.gouv.cd"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                data-testid="link-track-evisa"
              >
                <Card className="hover-elevate h-full">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                      <Eye className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Suivre ma demande</h3>
                      <p className="text-sm text-muted-foreground">Consulter l'état de votre dossier</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </a>

              <a
                href="https://evisa.gouv.cd"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                data-testid="link-view-evisa"
              >
                <Card className="hover-elevate h-full">
                  <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <FileCheck className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Voir mon e-Visa</h3>
                      <p className="text-sm text-muted-foreground">Télécharger votre visa</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </a>
            </div>
          </CardContent>
        </Card>

        <Dialog open={showResult} onOpenChange={setShowResult}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                {needsVisa ? (
                  <>
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <FileCheck className="h-5 w-5 text-orange-600" />
                    </div>
                    Visa requis
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                      <Plane className="h-5 w-5 text-green-600" />
                    </div>
                    Pas de visa requis
                  </>
                )}
              </DialogTitle>
              <DialogDescription className="pt-4">
                {needsVisa ? (
                  <>
                    Les ressortissants de <strong>{nationality}</strong> ont besoin d'un visa pour entrer en République Démocratique du Congo.
                    <br /><br />
                    Vous pouvez faire votre demande de visa en ligne sur la plateforme e-Visa.
                  </>
                ) : (
                  <>
                    Bonne nouvelle ! Les ressortissants de <strong>{nationality}</strong> sont exemptés de visa pour entrer en République Démocratique du Congo pour une durée de 90 jours (passeport ordinaire, séjour court).
                    <br /><br />
                    <span className="text-sm text-muted-foreground">
                      Cette exemption est liée aux accords régionaux (CEEAC / EAC / SADC).
                    </span>
                  </>
                )}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex-col sm:flex-row gap-2">
              {needsVisa ? (
                <>
                  <Button variant="outline" onClick={closeDialog} data-testid="button-close-dialog">
                    Fermer
                  </Button>
                  <a
                    href="https://evisa.gouv.cd"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="gap-2 w-full" data-testid="button-redirect-evisa">
                      Demander un e-Visa
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </a>
                </>
              ) : (
                <Button onClick={closeDialog} data-testid="button-close-dialog">
                  Compris
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
