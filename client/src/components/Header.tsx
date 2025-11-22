import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    onSearch?.(query);
    console.log("Search triggered:", query);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1A1A1A] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] gap-4">
          <div className="flex-shrink-0">
            <Link href="/" data-testid="link-home">
              <h1 className="text-xl md:text-2xl font-heading font-bold tracking-tight cursor-pointer hover-elevate">
                Premium<span className="text-primary">Auto</span>
              </h1>
            </Link>
          </div>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                name="search"
                placeholder="Search by make, model, or features..."
                className="pl-10 bg-white text-foreground"
                data-testid="input-search"
              />
            </div>
          </form>

          <div className="flex items-center gap-2">
            <Button variant="ghost" className="text-white hover:text-white" data-testid="button-signin">
              Sign In
            </Button>
            <Button variant="default" data-testid="button-list-car">
              List Your Car
            </Button>
          </div>
        </div>

        <form onSubmit={handleSearch} className="md:hidden pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              name="search"
              placeholder="Search cars..."
              className="pl-10 bg-white text-foreground"
              data-testid="input-search-mobile"
            />
          </div>
        </form>
      </div>
    </header>
  );
}
