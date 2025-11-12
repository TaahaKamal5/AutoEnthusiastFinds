import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Hero_BMW_M3_studio_shot_13bf66da.png";

interface HeroSectionProps {
  onSearch?: (query: string) => void;
}

export default function HeroSection({ onSearch }: HeroSectionProps) {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("heroSearch") as string;
    onSearch?.(query);
    console.log("Hero search triggered:", query);
  };

  return (
    <div className="relative w-full h-[60vh] min-h-[400px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      <div className="relative h-full flex items-center justify-center px-4">
        <div className="max-w-3xl w-full text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4 tracking-tight">
            Find Your Dream Enthusiast Vehicle
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Browse premium performance cars with detailed specifications and advanced filtering
          </p>

          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-2 bg-white/10 backdrop-blur-md p-2 rounded-md border border-white/20">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/70" />
                <Input
                  type="search"
                  name="heroSearch"
                  placeholder="Search by make, model, or features..."
                  className="pl-10 bg-transparent border-0 text-white placeholder:text-white/60 focus-visible:ring-0 h-12"
                  data-testid="input-hero-search"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="bg-primary hover:bg-primary text-primary-foreground px-8"
                data-testid="button-hero-search"
              >
                Search
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
