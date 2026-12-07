// services/inscripcionService.ts

import Inscripcion, { CreateInscripcionDto } from "../models/Inscripcion";
import Users from "../models/User";
import StorageNavegador from "./StorageNavegador";

const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/inscripcion`;

export async function getInscripciones() {
  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error obteniendo inscripciones');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

export async function getInscripcionById(id: number) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error obteniendo inscripción');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

export async function createInscripcion(inscripcionData: CreateInscripcionDto) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(inscripcionData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error creando inscripción');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

export async function updateInscripcion(id: number, inscripcionData: Partial<Inscripcion>) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(inscripcionData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error actualizando inscripción');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

export async function deleteInscripcion(id: number) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error eliminando inscripción');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

export async function updateEstadoPago(id: number, estado_pago: string, comprobante_pago?: string) {
  try {
    const response = await fetch(`${API_URL}/${id}/pago`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ estado_pago, comprobante_pago }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error actualizando estado de pago');
    }

    return await response.json();
  } catch (error) {
    throw error;
  }
}

export async function validarEstudianteInscrito(id_evento: number) {
  const user = StorageNavegador.getItemWithExpiry("user") as Users | null;
  if (!user) {
    return true;
  }

  try {
    const response = await fetch(`${API_URL}/inscrito/${id_evento}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error de conexion');
    }
    return await response.json();
  } catch (error) {
    console.error('Error en validarEstudianteInscrito:', error);
    return true;
  }
}
