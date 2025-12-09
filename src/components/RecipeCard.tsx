import { Clock, MapPin, Star, ChefHat } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface RecipeCardProps {
  id: string;
  title: string;
  image: string;
  continent: string;
  country: string;
  time: string;
  difficulty: "facile" | "moyen" | "difficile";
  rating: number;
}

const RecipeCard = ({ id, title, image, continent, country, time, difficulty, rating }: RecipeCardProps) => {
  const difficultyColors = {
    facile: "bg-secondary text-secondary-foreground",
    moyen: "bg-primary text-primary-foreground",
    difficile: "bg-accent text-accent-foreground",
  };

  return (
    <Card className="group overflow-hidden hover:shadow-[var(--shadow-hover)] transition-all duration-300 h-full flex flex-col">
      <Link to={`/recette/${id}`} className="flex-1">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <Badge className={`absolute top-3 right-3 ${difficultyColors[difficulty]}`}>
            {difficulty}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <MapPin className="h-4 w-4" />
            <span>{country}, {continent}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{time}</span>
          </div>
        </CardContent>
      </Link>
      <CardFooter className="p-4 pt-0 flex flex-col gap-3">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < rating ? "fill-primary text-primary" : "text-muted"
              }`}
            />
          ))}
        </div>
        <Link to={`/recette/${id}`} className="w-full">
          <Button className="w-full" variant="default">
            <ChefHat className="mr-2 h-4 w-4" />
            Voir le processus de préparation
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default RecipeCard;
