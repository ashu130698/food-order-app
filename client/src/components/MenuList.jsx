import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { getMenu } from "../services/api";

export function MenuList({ onAddItem }) {
  const [menu, setMenu] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadMenu() {
      try {
        const data = await getMenu();
        if (isMounted) {
          setMenu(data.menu);
        }
      } catch (menuError) {
        if (isMounted) {
          setError(menuError.message);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadMenu();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return <p className="state-text">Loading menu...</p>;
  }

  if (error) {
    return <p className="state-text error-text">{error}</p>;
  }

  return (
    <section className="menu-grid" aria-label="Menu items">
      {menu.map((item) => (
        <article className="menu-card" key={item.id}>
          <img src={item.image} alt={item.name} />
          <div className="menu-card-body">
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
            <div className="menu-card-footer">
              <span>${item.price.toFixed(2)}</span>
              <button className="icon-text-button" type="button" onClick={() => onAddItem(item)}>
                <Plus size={18} aria-hidden="true" />
                Add
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
