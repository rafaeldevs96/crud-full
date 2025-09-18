import React from "react";
import { deleteComida } from "../services/api"; // Asegúrate de importar correctamente

function ComidasTable({ items, setItems, setSelectedComida }) {
  if (!items || items.length === 0) {
    return <p>No hay comidas agregadas.</p>;
  }

  const handleDelete = async (id) => {
    try {
      await deleteComida(id);
      console.log("Eliminando comida", id);

      setItems(items.filter(item => item.id !== id)); 
    } catch (error) {
      alert("Error al eliminar la comida: " + error.message);
    }
  };

  // Función para seleccionar la comida para editar
  const handleEdit = (comida) => {
    setSelectedComida(comida);  // Establecer la comida seleccionada para editar
  };

  return (
    <div className="table">
      <h3 className="table__title">Listado</h3>

      {/* Cabecera */}
  <div className="table__head table__grid">
  <div className="table__th">🍽️ Nombre</div>
  <div className="table__th">🍏 Calorías</div>
  <div className="table__th">💪 Proteínas</div>
  <div className="table__th">🧈 Grasas</div>
  <div className="table__th">🍞 Carbohidratos</div>
  <div className="table__th">⚙️ Acciones</div>
</div>
      {/* Filas */}
      <div className="table__body">
        {items.map((c) => (
          <div className="table__row table__grid" key={c.id}>
            <div className="table__td">{c.nombre}</div>
            <div className="table__td">{c.calorias}kcal</div>
            <div className="table__td">{c.proteinas}g</div>
            <div className="table__td">{c.grasas}g</div>
            <div className="table__td">{c.carbohidratos}g</div>
            <div className="table__td acciones">
              {/* Botón Editar */}
              <button
                className="btn editar"
                onClick={() => handleEdit(c)} // Llamamos a handleEdit para seleccionar la comida
              >
                Editar
              </button>
              {/* Botón Eliminar */}
              <button
                className="btn eliminar"
                onClick={() => handleDelete(c.id)} // Eliminar la comida
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ComidasTable;