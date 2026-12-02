

import { EquipoList } from "../EquipoList/EquipoList";
import styles from "./EquipoListContainer.module.css";
import { useState, useEffect } from "react";

import { readEquipo } from "../../../services/equipoSevice";

export function EquipoListContainer({ Mensaje }) {
  const [equipo, setEquipo] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    readEquipo()
      .then((datos) => {
        setEquipo(datos);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <p>Cargando equipo, por favor espere...</p>;
  }
  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <>
      <h2 className={styles.subtitulo}>{Mensaje}</h2>
      <div className={styles.equipo}>
        <EquipoList equipo={equipo} />
      </div>
    </>
  );
}



