import ProductCard from "./ProductCard.jsx";
import { products } from "../data/products.js";

function Products() {
  return (
    <section id="productos" className="section section-alt">
      <div className="section-header">
        <p className="section-kicker">Catálogo</p>
        <h2>Nuevos productos para mejorar tu setup</h2>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default Products;
