const BASE_URL = import.meta.env.VITE_API_URL;


export async function getComidas(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${import.meta.env.VITE_API_URL}/comidas/${qs ? `?${qs}` : ""}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json(); // array [{id,nombre,calorias,...}]
}

export async function createComida(payload) {
  const res = await fetch(`${BASE_URL}/comidas/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${text}`);
  }
  return res.json(); // devuelve la comida creada {id,...}
}

  export async function deleteComida(id) {
    const res = await fetch(`${BASE_URL}/comidas/${id}`,{
      method:"DELETE",
      headers:{
        "Content-type":"application/json",
      },
    })
    if(!res.ok){
      const text = await res.text();
      throw new Error(`Error al eliminar ${text}`) 
    }

    return await res.json()
  }


  export async function updateComida(id, payload) {
  const res = await fetch(`${BASE_URL}/comidas/${id}`, {
    method: "PUT", // Cambiamos el método a PUT
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Error al actualizar: ${text}`);
  }

  return await res.json(); // Comida actualizada
}


  export async function getEstadistica() {
      const res = await fetch(`${BASE_URL}/estadisticas`)
      if(!res.ok){
        const text = await resizeTo.text();
        throw new Error(`Error en la solicitud de las estadisticas ${text}`)
      }

      return res.json();
  }