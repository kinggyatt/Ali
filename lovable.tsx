import { useMemo, useState } from "react";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BikeCard from "@/components/BikeCard";
import BikeModal from "@/components/BikeModal";
import CartDrawer from "@/components/CartDrawer";
import { bikes, type Bike } from "@/data/bikes";
import { Search, X } from "lucide-react";

const categories = ["Alla", ...Array.from(new Set(bikes.map((b) => b.category)))];
const brands = Array.from(new Set(bikes.map((b) => b.brand))).sort();

const Index = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedBike, setSelectedBike] = useState<Bike | null>(null);
  const [activeCategory, setActiveCategory] = useState("Alla");
  const [activeBrand, setActiveBrand] = useState("Alla");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = bikes;
    if (activeCategory !== "Alla") result = result.filter((b) => b.category === activeCategory);
    if (activeBrand !== "Alla") result = result.filter((b) => b.brand === activeBrand);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.brand.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, activeBrand, search]);

  return (
    <CartProvider>
      <div className="min-h-screen">
        <Navbar onCartClick={() => setCartOpen(true)} />
        <HeroSection />

        <section id="produkter" className="container mx-auto px-4 py-16">
          <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Vårt sortiment
          </h2>
          <p className="mb-8 text-center text-4xl font-extrabold">
            {filtered.length} cyklar
          </p>

          {/* Sökfält */}
          <div className="mx-auto mb-6 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Sök cykel, varumärke..."
                className="w-full rounded-full border bg-background py-3 pl-10 pr-10 text-sm outline-none transition-shadow focus:ring-2 focus:ring-primary/50"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Kategorier */}
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Varumärken */}
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveBrand("Alla")}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeBrand === "Alla"
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              Alla märken
            </button>
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setActiveBrand(brand)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  activeBrand === brand
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/50"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="py-20 text-center text-lg text-muted-foreground">
              Inga cyklar matchade din sökning.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((bike) => (
                <BikeCard key={bike.id} bike={bike} onClick={() => setSelectedBike(bike)} />
              ))}
            </div>
          )}
        </section>

        <footer className="border-t bg-secondary py-8">
          <div className="container mx-auto px-4 text-center">
            <p className="font-extrabold text-foreground">SYKLETERA</p>
            <p className="mt-1 text-sm text-muted-foreground">
              En fejk cykelbutik — ingen riktig betalning sker.
            </p>
          </div>
        </footer>

        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        <BikeModal bike={selectedBike} onClose={() => setSelectedBike(null)} />
      </div>
    </CartProvider>
  );
};

export default Index;
