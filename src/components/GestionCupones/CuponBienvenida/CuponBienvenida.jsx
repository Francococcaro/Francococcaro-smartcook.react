import { useState, useEffect } from 'react';
import styles from './CuponBienvenida.module.css';

export default function CuponBienvenida({ 
  codigo = 'BIENVENIDO15', 
  descuento = '15% OFF',
  delay = 3000 
}) {
  const [visible, setVisible] = useState(false);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    const yaMostrado = sessionStorage.getItem('cuponMostrado');
    
    if (!yaMostrado) {
      const timer = setTimeout(() => {
        setVisible(true);
        sessionStorage.setItem('cuponMostrado', 'true');
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [delay]);

  const copiarCodigo = () => {
    navigator.clipboard.writeText(codigo);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  if (!visible) return null;

  return (
    <div className={styles.overlay} onClick={() => setVisible(false)}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button 
          className={styles.closeBtn} 
          onClick={() => setVisible(false)}
          aria-label="Cerrar ventana"
        >
          ✕
        </button>
        
        <h2 className={styles.title}>¡Tienes un {descuento}!</h2>
        <p className={styles.text}>
          Usa este código promocional antes de finalizar tu compra:
        </p>
        
        <div className={styles.codeBox}>{codigo}</div>
        
        <button 
          className={`${styles.copyBtn} ${copiado ? styles.copyBtnSuccess : ''}`} 
          onClick={copiarCodigo}
        >
          {copiado ? '¡Código copiado!' : 'Copiar cupón'}
        </button>
      </div>
    </div>
  );
}
