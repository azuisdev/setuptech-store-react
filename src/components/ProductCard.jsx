function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.alt} />
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong>{product.price}</strong>
        <a href="#contacto" className="btn-card">Consultar</a>
      </div>
    </article>
  );
}

export default ProductCard;
