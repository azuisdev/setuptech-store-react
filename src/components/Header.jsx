function Header({ darkMode, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="promo-bar">
        Compra productos tecnológicos para tu setup · Despacho disponible en Chile
      </div>

      <div className="header-main">
        <a href="#inicio" className="logo" aria-label="Inicio de SetupTech Store">
          <span className="logo-mark">ST</span>
          <span className="logo-text">
            <strong>SetupTech</strong>
            <small>Store</small>
          </span>
        </a>

        <form className="search-bar" action="#" method="get">
          <label htmlFor="buscar-productos">Buscar productos</label>
          <input
            type="search"
            id="buscar-productos"
            name="buscar"
            placeholder="Busque productos aquí..."
          />
          <button type="button">Buscar</button>
        </form>

        <div className="header-actions">
          <a href="#bitacora" className="cart-link">Bitácora</a>
          <button type="button" className="btn btn-theme" onClick={onToggleTheme}>
            {darkMode ? "Activar modo claro" : "Activar modo oscuro"}
          </button>
        </div>
      </div>

      <nav className="category-nav" aria-label="Menú principal">
        <ul>
          <li><a href="#categorias">Setups</a></li>
          <li><a href="#productos">Productos</a></li>
          <li><a href="#datos">Datos en vivo</a></li>
          <li><a href="#bitacora">Bitácora</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
