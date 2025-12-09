import Navigation from "@/components/Navigation";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Clock, MapPin, Star, Plus, Minus } from "lucide-react";
import { useState } from "react";
import africanJollof from "@/assets/african-jollof.jpg";
import asianSushi from "@/assets/asian-sushi.jpg";
import europeanPasta from "@/assets/european-pasta.jpg";
import northAmericaTacos from "@/assets/northamerica-tacos.jpg";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  category: string;
  prepTime: string;
  rating: number;
  tags: string[];
}

const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Jollof Rice Complet",
    description: "Riz parfumé au poulet grillé, légumes frais et sauce épicée",
    image: africanJollof,
    price: 15.90,
    category: "Plats africains",
    prepTime: "30-40 min",
    rating: 5,
    tags: ["épicé", "populaire"],
  },
  {
    id: "2",
    name: "Plateau Sushi Premium",
    description: "18 pièces : nigiri saumon, thon, maki avocat, california roll",
    image: asianSushi,
    price: 24.90,
    category: "Cuisine asiatique",
    prepTime: "40-50 min",
    rating: 5,
    tags: ["premium", "poisson"],
  },
  {
    id: "3",
    name: "Pasta Carbonara Maison",
    description: "Pâtes fraîches, guanciale croustillant, sauce crémeuse au parmesan",
    image: europeanPasta,
    price: 14.50,
    category: "Cuisine italienne",
    prepTime: "20-30 min",
    rating: 5,
    tags: ["classique", "rapide"],
  },
  {
    id: "4",
    name: "Tacos Trio Mexicain",
    description: "3 tacos al pastor, poulet chipotle et carne asada",
    image: northAmericaTacos,
    price: 16.90,
    category: "Cuisine mexicaine",
    prepTime: "25-35 min",
    rating: 4,
    tags: ["épicé", "street-food"],
  },
  {
    id: "5",
    name: "Bowl Buddha Végétarien",
    description: "Quinoa, légumes grillés, houmous maison, graines et tahini",
    image: africanJollof,
    price: 13.90,
    category: "Healthy",
    prepTime: "20-25 min",
    rating: 5,
    tags: ["vegan", "healthy"],
  },
  {
    id: "6",
    name: "Burger Gourmet",
    description: "Bœuf 180g, cheddar affiné, bacon, oignons caramélisés",
    image: northAmericaTacos,
    price: 17.50,
    category: "Burgers",
    prepTime: "25-30 min",
    rating: 5,
    tags: ["signature", "premium"],
  },
];

const Commande = () => {
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  const addToCart = (itemId: string) => {
    setCart((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[itemId] > 1) {
        newCart[itemId] -= 1;
      } else {
        delete newCart[itemId];
      }
      return newCart;
    });
  };

  const cartTotal = Object.entries(cart).reduce((total, [itemId, quantity]) => {
    const item = menuItems.find((i) => i.id === itemId);
    return total + (item?.price || 0) * quantity;
  }, 0);

  const cartItemCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero */}
      <section className="relative py-16 bg-gradient-to-br from-accent/20 via-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center animate-fade-in">
            <ShoppingCart className="h-16 w-16 mx-auto mb-6 text-primary" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Livraison à Domicile
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Commandez vos plats préférés et recevez-les chauds chez vous
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>Livraison en 30-45 min</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Livraison gratuite dès 25€</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                <span>+5000 avis 5 étoiles</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Menu Items */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-8">Notre Menu</h2>
              
              <div className="space-y-6">
                {menuItems.map((item, index) => (
                  <Card 
                    key={item.id}
                    className="group hover:shadow-[var(--shadow-hover)] transition-all duration-300 animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="relative overflow-hidden aspect-[4/3] sm:w-48 rounded-lg">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {item.tags.includes("populaire") && (
                          <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">
                            Populaire
                          </Badge>
                        )}
                      </div>

                      <CardContent className="flex-1 p-6">
                        <div className="mb-2">
                          <Badge variant="outline" className="text-xs">
                            {item.category}
                          </Badge>
                        </div>
                        
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                        
                        <p className="text-muted-foreground text-sm mb-3">
                          {item.description}
                        </p>

                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < item.rating ? "fill-primary text-primary" : "text-muted"
                                }`}
                              />
                            ))}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>{item.prepTime}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {item.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs capitalize">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>

                      <CardFooter className="flex flex-col justify-between p-6 sm:min-w-[200px]">
                        <div className="text-2xl font-bold text-primary mb-4">
                          {item.price.toFixed(2)}€
                        </div>
                        
                        {cart[item.id] ? (
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="font-semibold w-8 text-center">
                              {cart[item.id]}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => addToCart(item.id)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <Button onClick={() => addToCart(item.id)} className="w-full">
                            Ajouter
                          </Button>
                        )}
                      </CardFooter>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Cart Summary - Sticky */}
            <div className="lg:w-96">
              <Card className="sticky top-20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold">Votre panier</h3>
                    <Badge variant="secondary">{cartItemCount} articles</Badge>
                  </div>

                  {cartItemCount === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>Votre panier est vide</p>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-4 mb-6">
                        {Object.entries(cart).map(([itemId, quantity]) => {
                          const item = menuItems.find((i) => i.id === itemId);
                          if (!item) return null;
                          
                          return (
                            <div key={itemId} className="flex justify-between items-center">
                              <div className="flex-1">
                                <p className="font-medium text-sm">{item.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {quantity} x {item.price.toFixed(2)}€
                                </p>
                              </div>
                              <p className="font-semibold">
                                {(item.price * quantity).toFixed(2)}€
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      <div className="border-t border-border pt-4 space-y-2 mb-6">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Sous-total</span>
                          <span>{cartTotal.toFixed(2)}€</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Livraison</span>
                          <span>{cartTotal >= 25 ? "Gratuite" : "3.90€"}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                          <span>Total</span>
                          <span className="text-primary">
                            {(cartTotal >= 25 ? cartTotal : cartTotal + 3.90).toFixed(2)}€
                          </span>
                        </div>
                      </div>

                      {cartTotal < 25 && (
                        <div className="bg-muted p-3 rounded-lg text-sm text-center mb-4">
                          Ajoutez {(25 - cartTotal).toFixed(2)}€ pour la livraison gratuite!
                        </div>
                      )}

                      <Button className="w-full" size="lg">
                        Commander ({(cartTotal >= 25 ? cartTotal : cartTotal + 3.90).toFixed(2)}€)
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Commande;
