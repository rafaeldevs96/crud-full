import { useEffect, useState } from "react";
import Header from "./components/Header";
import ComidaForm from "./components/ComidaForm";
import ComidasTable from "./components/ComidasTable";
import {
  createComida,
  getComidas,
  updateComida,
  getEstadistica,
} from "./services/api"; // Asegúrate de tener updateComida importado
import EstadisticasPieChart from "./components/EstadisticasPieChart";

export default function App() {
  const [isSending, setIsSending] = useState(false);
  const [msg, setMsg] = useState("");
  const [items, setItems] = useState([]);
  const [selectedComida, setSelectedComida] = useState(null); // Para la comida seleccionada para editar

  const [totales, setTotales] = useState({
    calorias: 0,
    proteinas: 0,
    grasas: 0,
    carbohidratos: 0,
  });

  // Cargar lista de comidas al iniciar
  const load = async () => {
    try {
      const data = await getComidas();
      setItems(Array.isArray(data) ? data : []);

      const estadisticas = await getEstadistica();
      setTotales(estadisticas);


     
    } catch (e) {
      setMsg(`⚠️ Error: ${e.message}`);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Crear una comida
  const handleCreate = async (payload) => {
    try {
      setMsg("");
      setIsSending(true);
      const nueva = await createComida(payload);
      await load(); // Recargamos las comidas
      setMsg("✅ Comida agregada");

      setTimeout(() => {
        setMsg("")
      }, 3000);
    } catch (e) {
      setMsg(`⚠️ Error: ${e.message}`);
    } finally {
      setIsSending(false);
    }
  };

  // Editar una comida
  const handleEdit = async (payload) => {
    try {
      setMsg("");
      setIsSending(true);
      await updateComida(selectedComida.id, payload); 
      setItems(
        items.map((item) =>
          item.id === selectedComida.id ? { ...item, ...payload } : item
        )
      ); 
      setSelectedComida(null); 
      setMsg("✅ Comida actualizada");
      
      setTimeout(() => {
        setMsg("")
      }, 3000);
    } catch (e) {
      setMsg(`⚠️ Error: ${e.message}`);
    } finally {
      setIsSending(false);
    }
  };

    console.log(totales.calorias_totales)

  return (
    <div className="container stack-lg">
      <Header />

      {msg && (
        <div
          className={`status ${
            msg.startsWith("✅") ? "status--ok" : "status--err"
          }`}
        >
          {msg}
        </div>
      )}

      <section className="section">
        <h2 className="section__title">
          {selectedComida ? "Editar comida" : 
          "Agregar Macros"
          }
        </h2>
        <ComidaForm
          onSubmit={selectedComida ? handleEdit : handleCreate} // Si estamos editando, usamos handleEdit
          disabled={isSending}
          selectedComida={selectedComida} // Pasamos la comida seleccionada para editar
        />
      </section>

      <section className="section">
        <ComidasTable
          items={items}
          setItems={setItems}
          setSelectedComida={setSelectedComida}
        />
      </section>
      <section className="section">
        <EstadisticasPieChart
        
          proteinas={totales.proteinas_totales}
          grasas={totales.grasas_totales}
          carbohidratos={totales.carbohidratos_totales}
          calorias={totales.calorias_totales}  
        />
 
      </section>
    </div>
  );
}
