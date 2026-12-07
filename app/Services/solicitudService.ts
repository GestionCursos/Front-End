import CreateDetalleError from "../models/DetalleError";
import CreateSolicitude from "../models/Solicitud";
import Users from "../models/User";
import StorageNavegador from "./StorageNavegador";

class Solicitud {
    static async crearSolicitud(formData: CreateSolicitude) {
        const user = StorageNavegador.getItemWithExpiry("user") as Users | null;
        const isLogged = !!(user?.authUserId || user?.uid);
        const url = `${process.env.NEXT_PUBLIC_BACKEND_URL}/solicitud${isLogged ? "/logeado" : ""}`;
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(formData),
        });

        if (!response.ok) {
            throw new Error(`Error al crear la solicitud: ${response.statusText}`);
        }

        return response.json();
    }

    static async crearDetalleError(formData: CreateDetalleError) {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/detalle-error`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(formData),
        });
        if (!response.ok) {
            throw new Error(`Error al crear detalle de error: ${response.statusText}`);
        }
        return response.json();
    }

    static async actualizarEstado(idSolicitud: number, payload: {
        estado?: 'Aprobado' | 'Rechazado' | string;
        descripcion?: string;
        tipoCambio?: string;
        otroTipo?: string;
        colaboradorGithub?: string;
        colaboradorGithubBackend?: string;
        colaboradorGithubFrontend?: string;
        ramaBackend?: string;
        ramaFrontend?: string;
    }) {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/solicitud/actualizar/${idSolicitud}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(payload),
        });
        if (!response.ok) {
            throw new Error(`Error al actualizar el estado: ${response.statusText}`);
        }

        return response.json();
    }

    static async obtenerReporteAprobaciones() {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/registro-aprobacion`, {
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            if (!response.ok) throw new Error('Error al obtener el reporte');
            return await response.json();
        } catch (error) {
            console.error(error);
            return [];
        }
    }
}

export default Solicitud;
