import { Evento } from "../models/CrearEvento";

const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/evento`;

/**
 * Crear evento
 */
export async function crearEvento(data: Evento) {
    const res = await fetch(`${API_URL}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Error al crear el evento');
    return res.json();
}

/**
 * metodo para aceptar o rechazar la solicitud de inscripcion de un estudiante
 */
export async function actualizarEstadoInscripcion(id: number, data: { estado: string }) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/inscripcion/aprobar/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Error al actualizar estado de inscripción');
    return res.json();
}

/**
 * metodo para calificar poner calificacion y asistencia al estudiante
 */
export async function calificarEstudiante(data: { nota: number; asistencia: number; idInscripcion: number }) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/asistencia`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Error al calificar estudiante');
    return res.json();
}

/**
 * metodo para generar certificados de los estudiantes del evento
 */
export async function generarCertificados(data: { idEvento: number }) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/certificado`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Error al generar certificados');
    return res.json();
}

/**
 * metodo para obtener los eventos populares
 */
export async function obtenerEventosPopulares() {
    const res = await fetch(`${API_URL}/populares`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    });
    if (!res.ok) throw new Error('Error al obtener eventos populares');
    return res.json();
}

/**
 * Obtener evento por ID
 */
export async function getEventoPorId(id: string) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });
    if (!res.ok) throw new Error('Error al obtener evento');
    return res.json();
}

/**
 * Actualizar evento
 */
export async function actualizarEvento(id: number, data: any) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const errorData = await res.text();
        console.error('Error del backend:', errorData);
        throw new Error(`Error al actualizar evento: ${res.status} - ${errorData}`);
    }

    return res.json();
}
