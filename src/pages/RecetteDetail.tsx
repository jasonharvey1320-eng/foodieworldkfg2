import { useParams, Link } from "react-router-dom";
import { Clock, Users, ChefHat, MapPin, Star, ArrowLeft, Heart, Printer, Share2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import { recipes } from "@/data/recipes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import RecipeCard from "@/components/RecipeCard";
import { Checkbox } from "@/components/ui/checkbox";

const RecetteDetail = () => {
  const { id } = useParams<{ id: string }>();
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Recette non trouvée</h1>
          <Link to="/recettes">
            <Button>Retour aux recettes</Button>
          </Link>
        </div>
      </div>
    );
  }

  const similarRecipes = recipes
    .filter((r) => r.continent === recipe.continent && r.id !== recipe.id)
    .slice(0, 3);

  const difficultyColors = {
    facile: "bg-secondary text-secondary-foreground",
    moyen: "bg-primary text-primary-foreground",
    difficile: "bg-accent text-accent-foreground",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/recettes">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux recettes
          </Button>
        </Link>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] animate-scale-in">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="w-full h-full object-cover"
            />
            <Badge className={`absolute top-4 right-4 ${difficultyColors[recipe.difficulty]}`}>
              {recipe.difficulty}
            </Badge>
          </div>

          {/* Info */}
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{recipe.title}</h1>
              <p className="text-xl text-muted-foreground">{recipe.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-lg">
                {recipe.country}, {recipe.continent}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-6 w-6 ${
                    i < recipe.rating ? "fill-primary text-primary" : "text-muted"
                  }`}
                />
              ))}
              <span className="ml-2 text-muted-foreground">({recipe.rating}/5)</span>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Temps</p>
                  <p className="font-semibold">{recipe.time}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Portions</p>
                  <p className="font-semibold">{recipe.portions}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <ChefHat className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">Niveau</p>
                  <p className="font-semibold capitalize">{recipe.difficulty}</p>
                </CardContent>
              </Card>
            </div>

            <div className="flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="capitalize">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon">
                <Printer className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Ingredients */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Ingrédients</h2>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Checkbox id={`ingredient-${index}`} />
                      <label
                        htmlFor={`ingredient-${index}`}
                        className="text-sm cursor-pointer leading-relaxed"
                      >
                        <span className="font-medium">{ingredient.quantity}</span> {ingredient.item}
                      </label>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Steps */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Préparation</h2>
                <ol className="space-y-6">
                  {recipe.steps.map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <p className="text-base leading-relaxed pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* Chef's Tips */}
            <Card className="mt-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <ChefHat className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Conseils du chef</h3>
                    <p className="text-muted-foreground">
                      Pour une saveur optimale, laissez reposer le plat quelques minutes avant de servir. 
                      N'hésitez pas à ajuster les épices selon vos goûts personnels.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Similar Recipes */}
        {similarRecipes.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Recettes similaires</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {similarRecipes.map((similarRecipe) => (
                <RecipeCard key={similarRecipe.id} {...similarRecipe} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecetteDetail;
