import { NavLink, Outlet } from "react-router-dom";
import styles from "./PanelGestion.module.css";

function PanelGestion() {
  return (
    <div className={styles.panel}>
      <h1>Panel de Administración</h1>

      <nav className={styles.navegacion}>
        <NavLink
          to="gestion"
          className={({ isActive }) =>
            isActive ? `${styles.boton} ${styles.activo}` : styles.boton
          }
        >
          Gestión de Productos
        </NavLink>

        <NavLink
          to="cupones"
          className={({ isActive }) =>
            isActive ? `${styles.boton} ${styles.activo}` : styles.boton
          }
        >
          Gestión de Cupones
        </NavLink>
      </nav>

      {/* Aquí se cargará Gestion.jsx o GestionCupones.jsx */}
      <div className={styles.contenido}>
        <Outlet />
      </div>
    </div>
  );
}

export default PanelGestion;
