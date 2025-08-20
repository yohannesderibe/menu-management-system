import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useMenu } from "../../context/public_menu/MenuContext";
import LoadingScreen from "./LoadingScreen";
import Dashboard from "./Home"; // Show dashboard content directly
import "./food-catagory.css"
import "./font.css"

const MenuLoader: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { loadMenuBySlug } = useMenu();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Removed unused menuLoaded state

  // Removed unused navigate variable

  useEffect(() => {
    if (!slug) {
      setError("No menu slug provided");
      setLoading(false);
      return;
    }

    const fetchMenu = async () => {
      try {
        const loadPromise = loadMenuBySlug(slug);
        const timerPromise = new Promise((resolve) => setTimeout(resolve, 3000)); // ⌛ 3 sec loading

        await Promise.all([loadPromise, timerPromise]);

        setLoading(false);
      } catch (err) {
        setError("❌ Failed to load menu data");
        setLoading(false);
      }
    };

    fetchMenu();
    // Only run once on mount, or when slug changes
    // If loadMenuBySlug is stable (from context), it's safe to omit from deps
  }, [slug]);

  if (loading) return <LoadingScreen />;

  if (error) {
    return (
      <div className="p-6 text-center text-red-600 font-semibold">
        {error}
      </div>
    );
  }

  // ✅ Render the dashboard directly with the loaded menu
  return <Dashboard />;
};

export default MenuLoader;
