import Navigation from "@/components/Navigation";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Award, Star, Play } from "lucide-react";
import cookingClassImage from "@/assets/cooking-class.jpg";

interface Formation {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  students: number;
  level: "Débutant" | "Intermédiaire" | "Avancé";
  price: string;
  rating: number;
  category: string;
}

const formations: Formation[] = [
  {
    id: "1",
    title: "Les Bases de la Cuisine Française",
    description: "Maîtrisez les techniques fondamentales de la cuisine française avec nos chefs experts.",
    image: cookingClassImage,
    duration: "8 heures",
    students: 1234,
    level: "Débutant",
    price: "79€",
    rating: 5,
    category: "Techniques de base",
  },
  {
    id: "2",
    title: "Pâtisserie Française Avancée",
    description: "Apprenez à créer des pâtisseries dignes des plus grandes maisons françaises.",
    image: cookingClassImage,
    duration: "12 heures",
    students: 856,
    level: "Avancé",
    price: "149€",
    rating: 5,
    category: "Pâtisserie",
  },
  {
    id: "3",
    title: "Cuisine Asiatique Authentique",
    description: "Découvrez les secrets de la cuisine asiatique : sushi, dim sum, pad thaï et plus encore.",
    image: cookingClassImage,
    duration: "10 heures",
    students: 2103,
    level: "Intermédiaire",
    price: "99€",
    rating: 5,
    category: "Cuisines du monde",
  },
  {
    id: "4",
    title: "Cuisine Végétarienne et Vegan",
    description: "Des recettes créatives et savoureuses pour une alimentation plant-based.",
    image: cookingClassImage,
    duration: "6 heures",
    students: 1567,
    level: "Débutant",
    price: "69€",
    rating: 4,
    category: "Cuisine santé",
  },
  {
    id: "5",
    title: "Maître Saucier",
    description: "Perfectionnez l'art des sauces classiques et modernes.",
    image: cookingClassImage,
    duration: "15 heures",
    students: 432,
    level: "Avancé",
    price: "199€",
    rating: 5,
    category: "Techniques avancées",
  },
  {
    id: "6",
    title: "Cuisine Italienne Traditionnelle",
    description: "De la pasta fraîche aux risottos crémeux, maîtrisez la cuisine italienne.",
    image: cookingClassImage,
    duration: "8 heures",
    students: 1890,
    level: "Intermédiaire",
    price: "89€",
    rating: 5,
    category: "Cuisines du monde",
  },
];

const Formations = () => {
  const levelColors = {
    Débutant: "bg-secondary text-secondary-foreground",
    Intermédiaire: "bg-primary text-primary-foreground",
    Avancé: "bg-accent text-accent-foreground",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-br from-primary/20 via-accent/10 to-background">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-fade-in">
            <Award className="h-16 w-16 mx-auto mb-6 text-primary" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Formations Culinaires
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Apprenez auprès de chefs professionnels et développez vos compétences culinaires
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Play className="h-5 w-5 text-primary" />
                <span>Vidéos HD</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>+8000 étudiants</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <span>Certificats</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formations Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {formations.map((formation, index) => (
              <Card 
                key={formation.id} 
                className="group hover:shadow-[var(--shadow-hover)] transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={formation.image}
                    alt={formation.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Badge className={`absolute top-3 right-3 ${levelColors[formation.level]}`}>
                    {formation.level}
                  </Badge>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <Play className="h-16 w-16 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3">
                    {formation.category}
                  </Badge>
                  
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {formation.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {formation.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{formation.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{formation.students.toLocaleString()} étudiants</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < formation.rating ? "fill-primary text-primary" : "text-muted"
                          }`}
                        />
                      ))}
                      <span className="ml-1 text-muted-foreground">
                        ({formation.rating}/5)
                      </span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0 flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary">
                    {formation.price}
                  </div>
                  <Button>S'inscrire</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <Award className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">
            Prêt à devenir un chef ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Rejoignez notre communauté de plus de 8000 étudiants passionnés et obtenez votre certification
          </p>
          <Button size="lg" variant="secondary" className="text-lg">
            Voir toutes les formations
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Ce qui est inclus</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Play,
                title: "Vidéos HD illimitées",
                description: "Accédez à toutes les vidéos de cours en haute qualité, à vie",
              },
              {
                icon: Users,
                title: "Support communauté",
                description: "Échangez avec d'autres étudiants et posez vos questions aux chefs",
              },
              {
                icon: Award,
                title: "Certificat officiel",
                description: "Obtenez un certificat reconnu à la fin de chaque formation",
              },
            ].map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <feature.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Formations;
