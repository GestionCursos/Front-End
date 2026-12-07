const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/organizador`;

export async function getOrganizadores() {
    const res = await fetch(`${API_URL}`, {
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });

    if (!res.ok) throw new Error('Error al obtener organizadores');
    return res.json();
}

export async function crearOrganizador(organizador: any) {
    const res = await fetch(`${API_URL}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(organizador),
    });

    if (!res.ok) throw new Error('Error al crear organizadores');
    return res.json();
}
