import { useState, useEffect, useRef } from "react";
import { Settings, Layers, Map, Search, X } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchResult {
  display_name: string;
  lat: string;
  lon: string;
  place_id: number;
}

interface HeaderProps {
  onSearchResult?: (result: { lng: number; lat: number; name: string }) => void;
}

const Header = ({ onSearchResult }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const searchLocation = async () => {
      if (searchQuery.length < 3) {
        setSearchResults([]);
        return;
      }

      setIsSearching(true);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            searchQuery
          )}&limit=5`
        );
        const data = await response.json();
        setSearchResults(data);
        setShowResults(true);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setIsSearching(false);
      }
    };

    const debounceTimer = setTimeout(searchLocation, 500);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const handleSelectResult = (result: SearchResult) => {
    if (onSearchResult) {
      onSearchResult({
        lng: parseFloat(result.lon),
        lat: parseFloat(result.lat),
        name: result.display_name,
      });
    }
    setSearchQuery(result.display_name);
    setShowResults(false);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setShowResults(false);
  };

  return (
    <header className="h-16 bg-header border-b border-header-border flex items-center justify-between px-6 shadow-sm z-10">
      <div className="flex items-center gap-3">
        <Map className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-semibold text-header-foreground">
          AOI Creation Tool
        </h1>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-md mx-8 relative" ref={searchRef}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
            data-testid="search-input"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
              onClick={handleClearSearch}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {showResults && searchResults.length > 0 && (
          <div
            className="absolute top-full mt-2 w-full bg-popover border border-border rounded-lg shadow-lg max-h-80 overflow-y-auto z-50"
            data-testid="search-results"
          >
            {searchResults.map((result) => (
              <button
                key={result.place_id}
                onClick={() => handleSelectResult(result)}
                className="w-full text-left px-4 py-3 hover:bg-muted transition-colors border-b border-border last:border-b-0 text-sm"
                data-testid="search-result-item"
              >
                <div className="font-medium text-foreground line-clamp-1">
                  {result.display_name.split(",")[0]}
                </div>
                <div className="text-xs text-muted-foreground line-clamp-1 mt-1">
                  {result.display_name}
                </div>
              </button>
            ))}
          </div>
        )}

        {isSearching && (
          <div className="absolute top-full mt-2 w-full bg-popover border border-border rounded-lg shadow-lg p-4 text-center text-sm text-muted-foreground">
            Searching...
          </div>
        )}
      </div>
      
      <nav className="flex items-center gap-6">
        <NavLink
          to="/"
          end
          className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          activeClassName="text-primary bg-primary/10"
        >
          <Map className="h-4 w-4" />
          <span>Map View</span>
        </NavLink>
        
        <NavLink
          to="/layers"
          className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          activeClassName="text-primary bg-primary/10"
        >
          <Layers className="h-4 w-4" />
          <span>Layers</span>
        </NavLink>
        
        <NavLink
          to="/settings"
          className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          activeClassName="text-primary bg-primary/10"
        >
          <Settings className="h-4 w-4" />
          <span>Settings</span>
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
