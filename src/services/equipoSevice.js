import { collection, getDocs, getDoc, setDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firestore/config";

const equipoDB = collection(db, "equipo");

// Read de Equipo con Firebase-FireStore. - Obtener todos los documentos de nuestra colección equipo
export const readEquipo = () => {
    return getDocs(equipoDB).then((resp) => {
        return resp.docs.map((miembro) => ({
            ...miembro.data(),
            id: miembro.id
        }));
    });
};

//En este archivo se encuentran las funciones para crear, actualizar y eliminar miembros del equipo, pero actualmente están comentadas. En el furuto, si se desea implementar la funcionalidad de gestión de miembros del equipo, se pueden descomentar y utilizar estas funciones según sea necesario.

/*export const crearMiembro = async (miembro) => {
    const { id, ...datosMiembro } = miembro;

    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, "equipo", idLimpio);
    const documentoExistente = await getDoc(docRef);

    if (documentoExistente.exists()) {
        throw new Error("Ya existe un registro con ese ID.");
    }

    await setDoc(docRef, datosMiembro);

    return { ...datosMiembro, id: idLimpio };
};

export const actualizarMiembro = async (miembro) => {
    const { id, ...datosMiembro } = miembro;

    if (!id?.trim()) {
        throw new Error("El ID es obligatorio.");
    }

    const idLimpio = id.trim();
    const docRef = doc(db, "equipo", idLimpio);

    await updateDoc(docRef, datosMiembro);

    return { ...datosMiembro, id: idLimpio };
};

export const eliminarMiembro = async (id) => {
    const docRef = doc(db, "equipo", id);

    await deleteDoc(docRef);
};*/