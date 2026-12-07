const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/reporte`;

export async function getEventos() {
    const response = await fetch(`${API_URL}`, {
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });
    if (!response.ok) throw new Error('Error al obtener eventos de reporte');
    return response.json();
}

export async function getDataReporteGeneral(id: number) {
    const response = await fetch(`${API_URL}/${id}`, {
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });
    if (!response.ok) throw new Error('Error al obtener reporte general');
    return response.json();
}

export async function getDataReporteOrganizador(id: number) {
    const response = await fetch(`${API_URL}/organizador/${id}`, {
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });
    if (!response.ok) throw new Error('Error al obtener reporte del organizador');
    return response.json();
}
