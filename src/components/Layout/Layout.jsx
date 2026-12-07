import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
import CuponBienvenida from "../GestionCupones/CuponBienvenida/CuponBienvenida";

export function Layout({}) {
  return (
    <div>
      <Header />
      <main>
        <Outlet />
        <CuponBienvenida
          codigo="Bienvenido15"
          descuento="15% de descuento"
          delay={2500}
        />
      </main>
      <Footer />
    </div>
  );
}
