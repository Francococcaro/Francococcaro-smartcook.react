import styles from "./Header.module.css";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

function Header() {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();

  const { user, logout } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.contenedor} to="/">
        <Link to="/">
          <img
            className={styles.img}
            src="/images/menu/smartcook-logo.png"
            alt="SmartCook Logo"
          />
        </Link>
        <Link to="/" className={styles.a}>
          <h1>SmartCook</h1>
        </Link>
      </div>
      <nav className={styles.NavBar}>
        <Link to="/" className={styles.a}>
          Inicio
        </Link>
        <Link to="/productos" className={styles.a}>
          Productos
        </Link>
        <Link to="/nosotros" className={styles.a}>
          Nosotros
        </Link>
        <Link to="/cupones" className={styles.a}>
          Cupones
        </Link>
        <Link to="/carrito" className={styles.carrito}>
          🛒 {totalItems > 0 && <span>{totalItems}</span>}
        </Link>

        {user ? (
          <>
            {/* Mostrar Gestion SOLO si el usuario es admin */}
            {user.rol === "admin" && (
              <li>
                <Link to="/gestion" className={styles.a}>
                  Gestion de Productos
                </Link>
              </li>
            )}
            <span>¡Hola, {user.email}!</span>
            <button onClick={logout}>Cerrar Sesión</button>
          </>
        ) : (
          <li>
            <Link to="/login" className={styles.a}>Login</Link>
          </li>
        )}
      </nav>
    </header>
  );
}
export default Header;
