import { useRef, useState, useEffect } from "react";

export default function ComidaForm({ onSubmit, selectedComida, disabled = false }) {
  const [form, setForm] = useState({
    nombre: "",
    calorias: "",
    proteinas: "",
    grasas: "",
    carbohidratos: "",
  });
  
  const nombreRef = useRef(null);

  useEffect(() => {
    if (selectedComida) {
      setForm({
        nombre: selectedComida.nombre,
        calorias: selectedComida.calorias,
        proteinas: selectedComida.proteinas,
        grasas: selectedComida.grasas,
        carbohidratos: selectedComida.carbohidratos,
      });
    }
  }, [selectedComida]);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const toNum = (s) => Number(String(s).replace(",", "."));

  const handleSubmit = (e) => {
    e.preventDefault();

    const nombre = form.nombre.trim().replace(/\s+/g, " ");
    if (!nombre) return alert("El nombre es obligatorio");

    for (const k of ["calorias", "proteinas", "grasas", "carbohidratos"]) {
      const v = toNum(form[k]);
      if (!Number.isFinite(v) || v < 0) return alert(`El campo ${k} debe ser un número ≥ 0`);
    }

    const payload = {
      nombre,
      calorias: toNum(form.calorias),
      proteinas: toNum(form.proteinas),
      grasas: toNum(form.grasas),
      carbohidratos: toNum(form.carbohidratos),
    };


    onSubmit?.(payload);

    /* limpiar formulario */
    setForm({ nombre: "", calorias: "", proteinas: "", grasas: "", carbohidratos: "" });
    nombreRef.current?.focus();
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
    
<input
        ref={nombreRef}
        className="input"
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={set}
        required
      />
   
      
      <input
        className="input"
        name="calorias"
        type="number"
        min="0"
        placeholder="Calorías"
        value={form.calorias}
        onChange={set}
        required
      />
      <input
        className="input"
        name="proteinas"
        type="number"
        min="0"
        placeholder="Proteínas"
        value={form.proteinas}
        onChange={set}
        required
      />
      <input
        className="input"
        name="grasas"
        type="number"
        min="0"
        placeholder="Grasas"
        value={form.grasas}
        onChange={set}
        required
      />
      <input
        className="input"
        name="carbohidratos"
        type="number"
        min="0"
        placeholder="Carbohidratos"
        value={form.carbohidratos}
        onChange={set}
        required
      />
      <button type="submit" className="btn btn-primary" disabled={disabled}>
        {selectedComida ? "Actualizar" : "Agregar"} Comida
      </button>
    </form>
  );
}