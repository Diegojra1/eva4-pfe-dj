const SUPABASE_URL = "https://fkgzssgxwbjmnjzhqmnp.supabase.co";
const SUPABASE_KEY = "sb_publishable_2GsaBDQPs4mb0Ml154QhjA_JgQ2bjOB";

const headers = {
  'apikey': SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
};

// 3. Función para OBTENER los contactos (GET)
export const obtenerContactos = async () => {
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/contacto?select=*`, {
      method: 'GET',
      headers: headers
    })
    
    // ESCUDO: Si Supabase nos da un error (como el 401), devolvemos un arreglo vacío
    if (!respuesta.ok) {
      console.error("Error de conexión:", respuesta.status)
      return [] 
    }

    const datos = await respuesta.json()
    return datos
  } catch (error) {
    console.error("Error al obtener contactos:", error)
    return []
  }
}

// 4. Función para GUARDAR un nuevo contacto (POST)
export const guardarContacto = async (nuevoContacto) => {
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/contacto`, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(nuevoContacto)
    })
    const datos = await respuesta.json()
    return datos[0] // Retornamos el contacto recién creado (Supabase lo devuelve en un arreglo)
  } catch (error) {
    console.error("Error al guardar contacto:", error)
    return null
  }
}

// 5. Función para ELIMINAR un contacto (DELETE)
export const eliminarContactoBD = async (id_contacto) => {
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/contacto?id_contacto=eq.${id_contacto}`, {
      method: 'DELETE',
      headers: headers
    })
    
    // Si la respuesta es exitosa (código 200-299), retornamos true
    return respuesta.ok 
  } catch (error) {
    console.error("Error al eliminar contacto:", error)
    return false
  }
}

// 6. Función para GUARDAR un set de datos (POST)
export const guardarDatoContacto = async (nuevoDato) => {
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/dato_contacto`, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(nuevoDato)
    })
    const datos = await respuesta.json()
    return datos[0] 
  } catch (error) {
    console.error("Error al guardar el dato de contacto:", error)
    return null
  }
}

// 7. Función para OBTENER los datos de un contacto específico (GET)
export const obtenerDatosPorContacto = async (id_contacto) => {
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/dato_contacto?id_contacto=eq.${id_contacto}&select=*`, {
      method: 'GET',
      headers: headers
    })
    const datos = await respuesta.json()
    return datos
  } catch (error) {
    console.error("Error al obtener los datos del contacto:", error)
    return []
  }
}

// 8. Función para ELIMINAR un set de datos (DELETE)
export const eliminarDatoContactoBD = async (id_dato_contacto) => {
  try {
    const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/dato_contacto?id_dato_contacto=eq.${id_dato_contacto}`, {
      method: 'DELETE',
      headers: headers
    })
    return respuesta.ok
  } catch (error) {
    console.error("Error al eliminar el dato de contacto:", error)
    return false
  }
}