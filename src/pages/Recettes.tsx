import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import RecipeCard from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Filter } from "lucide-react";

const Recettes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const continentParam = searchParams.get("continent");
  
  const [selectedContinent, setSelectedContinent] = useState<string>(continentParam || "Tous");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("Tous");
  const [selectedTag, setSelectedTag] = useState<string>("Tous");

  const continents = ["Tous", "Afrique", "Asie", "Europe", "Amérique du Nord", "Amérique du Sud", "Océanie"];
  const difficulties = ["Tous", "facile", "moyen", "difficile"];
  const allTags = ["Tous", "végétarien", "vegan", "sans-gluten", "épicé", "viande", "poisson", "dessert"];

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesContinent = selectedContinent === "Tous" || recipe.continent === selectedContinent;
      const matchesDifficulty = selectedDifficulty === "Tous" || recipe.difficulty === selectedDifficulty;
      const matchesTag = selectedTag === "Tous" || recipe.tags.includes(selectedTag);
      
      return matchesContinent && matchesDifficulty && matchesTag;
    });
  }, [selectedContinent, selectedDifficulty, selectedTag]);

  const handleContinentChange = (continent: string) => {
    setSelectedContinent(continent);
    if (continent !== "Tous") {
      setSearchParams({ continent });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4">Nos Recettes</h1>
          <p className="text-xl text-muted-foreground">
            Découvrez {filteredRecipes.length} recettes du monde entier
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 space-y-6">
          {/* Continent Filter */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Filter className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-lg">Continent</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {continents.map((continent) => (
                <Badge
                  key={continent}
                  variant={selectedContinent === continent ? "default" : "outline"}
                  className="cursor-pointer hover:scale-105 transition-transform px-4 py-2"
                  onClick={() => handleContinentChange(continent)}
                >
                  {continent}
                </Badge>
              ))}
            </div>
          </div>

          {/* Difficulty Filter */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Difficulté</h3>
            <div className="flex flex-wrap gap-2">
              {difficulties.map((difficulty) => (
                <Badge
                  key={difficulty}
                  variant={selectedDifficulty === difficulty ? "default" : "outline"}
                  className="cursor-pointer hover:scale-105 transition-transform px-4 py-2 capitalize"
                  onClick={() => setSelectedDifficulty(difficulty)}
                >
                  {difficulty}
                </Badge>
              ))}
            </div>
          </div>

          {/* Tags Filter */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Type de cuisine</h3>
            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTag === tag ? "default" : "outline"}
                  className="cursor-pointer hover:scale-105 transition-transform px-4 py-2 capitalize"
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Active Filters Summary */}
          {(selectedContinent !== "Tous" || selectedDifficulty !== "Tous" || selectedTag !== "Tous") && (
            <div className="flex items-center gap-2 p-4 bg-muted rounded-lg">
              <span className="text-sm text-muted-foreground">Filtres actifs:</span>
              {selectedContinent !== "Tous" && (
                <Badge variant="secondary">{selectedContinent}</Badge>
              )}
              {selectedDifficulty !== "Tous" && (
                <Badge variant="secondary" className="capitalize">{selectedDifficulty}</Badge>
              )}
              {selectedTag !== "Tous" && (
                <Badge variant="secondary" className="capitalize">{selectedTag}</Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedContinent("Tous");
                  setSelectedDifficulty("Tous");
                  setSelectedTag("Tous");
                  setSearchParams({});
                }}
                className="ml-auto"
              >
                Réinitialiser
              </Button>
            </div>
          )}
        </div>

        {/* Recipes Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} {...recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              Aucune recette ne correspond à vos critères. Essayez d'autres filtres !
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recettes;
