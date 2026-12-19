import men from "./assets/img/men.jpg";
import Jewelry from "./assets/img/accessory.jpg";
import Electronices from "./assets/img/electronice.jpg";
import woman from "./assets/img/woman.jpeg";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const categories = [
  { name: "مردانه", image: men, category: "پوشاک مردانه" },
  { name: "جواهرات", image: Jewelry, category: "زیورآلات" },
  { name: "الکترونیک", image: Electronices, category: "لوازم الکترونیکی" },
  { name: "زنانه", image: woman, category: "پوشاک زنانه" },
];
export function Categories() {
  return (
    <section className="categories-container">
      <div className="category">
        {categories.map((item) => (
          <Link
            className="category-cart"
            key={item.name}
            to={`/allproduct?category=${item.category}`}
          >
            <img src={item.image} />
            <h4>{item.name}</h4>
            <FontAwesomeIcon className="arrowIcon" icon={faArrowRight} />
          </Link>
        ))}
      </div>
    </section>
  );
}
