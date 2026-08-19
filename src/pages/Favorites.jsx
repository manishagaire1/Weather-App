import { Star } from "lucide-react";
import FavoriteLocations from "../components/FavoriteLocations";
import SectionHeader from "../components/ui/SectionHeader";

function Favorites({ favorites, onSelect, onRemove }) {
  return (
    <div className="space-y-4">
      <SectionHeader icon={Star} title={`Favorites${favorites.length ? ` (${favorites.length})` : ""}`} />
      <FavoriteLocations locations={favorites} onSelect={onSelect} onRemove={onRemove} />
    </div>
  );
}

export default Favorites;
