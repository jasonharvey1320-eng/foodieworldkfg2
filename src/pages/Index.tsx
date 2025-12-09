import { Link } from "react-router-dom";
import { Search, Globe, Clock, Star, ChefHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import RecipeCard from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";
import heroImage from "@/assets/hero-kitchen.jpg";

const Index = () => {
  const popularRecipes = recipes.slice(0, 6);
  
  const continents = [
    { name: "Afrique", emoji: "🌍", count: recipes.filter(r => r.continent === "Afrique").length },
    { name: "Asie", emoji: "🌏", count: recipes.filter(r => r.continent === "Asie").length },
    { name: "Europe", emoji: "🇪🇺", count: recipes.filter(r => r.continent === "Europe").length },
    { name: "Amérique du Nord", emoji: "🌎", count: recipes.filter(r => r.continent === "Amérique du Nord").length },
    { name: "Amérique du Sud", emoji: "🌎", count: recipes.filter(r => r.continent === "Amérique du Sud").length },
    { name: "Océanie", emoji: "🌏", count: recipes.filter(r => r.continent === "Océanie").length },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Cuisine moderne"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Boîte à Recettes
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground max-w-2xl mx-auto">
            Découvrez des saveurs du monde entier, apprenez à cuisiner et commandez vos plats préférés
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mt-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Rechercher une recette, un ingrédient, un pays..."
                className="pl-12 h-14 text-lg bg-card/95 backdrop-blur-sm"
              />
              <Button className="absolute right-2 top-1/2 -translate-y-1/2">
                Rechercher
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Globe, label: "Recettes", value: `${recipes.length}+` },
              { icon: Clock, label: "Pays", value: "50+" },
              { icon: Star, label: "Avis 5 étoiles", value: "10k+" },
              { icon: ChefHat, label: "Chefs experts", value: "25+" },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2 animate-scale-in" style={{ animationDelay: `${i * 100}ms` }}>
                <stat.icon className="h-8 w-8 mx-auto text-primary" />
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Recipes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Recettes Populaires</h2>
            <p className="text-xl text-muted-foreground">Les coups de cœur de notre communauté</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} {...recipe} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/recettes">
              <Button size="lg" className="text-lg">
                Voir toutes les recettes
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Continents Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Explorez par Continent</h2>
            <p className="text-xl text-muted-foreground">Un voyage culinaire autour du monde</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {continents.map((continent, i) => (
              <Link
                key={continent.name}
                to={`/recettes?continent=${encodeURIComponent(continent.name)}`}
                className="group"
              >
                <div className="bg-card rounded-xl p-8 text-center hover:shadow-[var(--shadow-hover)] transition-all duration-300 animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                    {continent.emoji}
                  </div>
                  <h3 className="text-2xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {continent.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {continent.count} recettes
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Formations */}
            <Link to="/formations" className="group">
              <div className="bg-gradient-to-br from-primary to-accent rounded-2xl p-12 text-white hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                
                <h3 className="text-3xl font-bold mb-4">Apprenez à Cuisiner</h3>
                <p className="text-xl mb-6 opacity-90">
                  Découvrez nos formations avec des chefs professionnels
                </p>
                <Button variant="secondary" size="lg">
                  Voir les formations
                </Button>
              </div>
            </Link>

            {/* Commande */}
            <Link to="/commande" className="group">
              <div className="bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl p-12 text-white hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
              
                <h3 className="text-3xl font-bold mb-4">Commandez en Ligne</h3>
                <p className="text-xl mb-6 opacity-90">
                  Faites-vous livrer vos plats préférés à domicile
                </p>
                <Button variant="secondary" size="lg">
                  Commander maintenant
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Boîte à Recettes</span>
              </div>
              <p className="text-muted-foreground">
                Votre destination culinaire pour découvrir le monde à travers la gastronomie.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link to="/" className="hover:text-primary transition-colors">Accueil</Link></li>
                <li><Link to="/recettes" className="hover:text-primary transition-colors">Recettes</Link></li>
                <li><Link to="/formations" className="hover:text-primary transition-colors">Formations</Link></li>
                <li><Link to="/commande" className="hover:text-primary transition-colors">Commander</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Ressources</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">À propos</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Suivez-nous</h4>
              <p className="text-muted-foreground mb-4">
                Restez connectés pour les dernières recettes et actualités
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Facebook</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Instagram</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 Boîte à Recettes. Tous droits réservés.KFG</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
