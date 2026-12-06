import styles from "./Carrito.module.css";
import { useCart } from "../../context/CartContext.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { readCupones } from "../../services/cuponesService.js";

export function Carrito({}) {
  const { cart, clearCart, getCartQuantity, getCartTotal, clearItem } =
    useCart();
  const navigate = useNavigate();
  const [codigoCupon, setCodigoCupon] = useState("");
  const [cuponAplicado, setCuponAplicado] = useState(null);
  const [mensajeCupon, setMensajeCupon] = useState("");

  const aplicarCupon = async () => {
    const codigoLimpio = codigoCupon.trim().toLowerCase();

    if (!codigoLimpio) {
      setMensajeCupon("Ingresa un código de cupón.");
      return;
    }

    try {
      const cuponesDisponibles = await readCupones();

      // Busca coincidencia por nombre o por ID (ignorando mayúsculas/minúsculas)
      const encontrado = cuponesDisponibles.find(
        (c) =>
          c.nombre.toLowerCase() === codigoLimpio ||
          c.id.toLowerCase() === codigoLimpio,
      );

      if (encontrado) {
        setCuponAplicado(encontrado);
        setMensajeCupon(
          `¡Cupón "${encontrado.nombre}" aplicado! (${encontrado.Porcentaje}% de descuento)`,
        );
      } else {
        setCuponAplicado(null);
        setMensajeCupon("El cupón ingresado no es válido.");
      }
    } catch (error) {
      console.error(error);
      setMensajeCupon("Error al validar el cupón.");
    }
  };

  // Cálculos de subtotal, descuento y total final
  const subtotal = getCartTotal();
  const descuento = cuponAplicado
    ? (subtotal * cuponAplicado.Porcentaje) / 100
    : 0;
  const totalFinal = subtotal - descuento;

  const manejarPago = () => {
    alert(`¡Los productos se pagaron con éxito! Total abonado: $${totalFinal}`);
    navigate("/");
    clearCart();
  };

  // 1. Condición temprana si el carrito está vacío
  if (cart.length === 0) {
    return (
      <div className={styles.Carrito}>
        <h1 className={styles.h1}>Carrito de Compras</h1>
        <p className={styles.p}>El carrito está vacío.</p>
      </div>
    );
  }

  // 2. Renderizado normal cuando el carrito SI tiene productos
  return (
    <div className={styles.Carrito}>
      <h1 className={styles.h1}>Carrito de Compras</h1>

      {cart.map((item) => (
        <div key={item.id} className={styles.CartItem}>
          <img
            src={item.imagen}
            alt={item.nombre}
            className={styles.CartItemImage}
          />
          <h4>{item.nombre}</h4>
          <p>Cantidad: {item.quantity}</p>
          <p>Precio unitario: ${item.precio}</p>
          <p>Subtotal: ${item.precio * item.quantity}</p>
          <button
            className={styles.eliminar}
            onClick={() => clearItem(item.id)}
          >
            Eliminar
          </button>
        </div>
      ))}
      <div className={styles.pagoContainer}>
      <div>
        <input
          type="text"
          placeholder="Ingresa tu cupón (ej. VERANO20)"
          value={codigoCupon}
          onChange={(e) => setCodigoCupon(e.target.value)}
        />
        <button type="button" onClick={aplicarCupon}>
          Aplicar Cupón
        </button>

        {cuponAplicado && (
          <button
            type="button"
            onClick={() => {
              setCuponAplicado(null);
              setCodigoCupon("");
              setMensajeCupon("");
            }}
          >
            Quitar
          </button>
        )}

        {mensajeCupon && <p>{mensajeCupon}</p>}
      </div>

      <h3>Total de Items: {getCartQuantity()}</h3>
      <p>Subtotal: ${subtotal}</p>

      {cuponAplicado && (
        <p style={{ color: "green" }}>
          Descuento ({cuponAplicado.Porcentaje}%): -${descuento}
        </p>
      )}

      <h3>Total a pagar: ${totalFinal}</h3>

      <button onClick={clearCart}>Vaciar Carrito</button>
      <button onClick={manejarPago} className={styles.pago}>
        Pagar
      </button>
      </div>
    </div>
  );
}
