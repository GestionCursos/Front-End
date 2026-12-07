import { Seccion } from "../models/Sections";

const baseUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/secciones`;

export async function getSecciones(): Promise<Seccion[]> {
    const res = await fetch(baseUrl);
    const data = await res.json();
    return data.map((s: any) => ({
        id: s.id_seccion,
        nombre: s.nombre,
        descripcion: s.descripcion,
        icono_url: s.icono_url,
        orden: s.orden,
        visible: true,
    }));
}

export async function createSeccion(seccion: Omit<Seccion, "id">): Promise<Seccion> {
    const res = await fetch(baseUrl, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(seccion),
    });
    if (!res.ok) throw new Error('Error al crear sección');
    const s = await res.json();
    return {
        id_seccion: s.id_seccion,
        nombre: s.nombre,
        descripcion: s.descripcion,
        icono_url: s.icono_url,
        orden: s.orden,
        eventos: s.eventos ?? [],
    };
}

export async function updateSeccion(id_seccion: number, data: Partial<Seccion>) {
    const { id, ...rest } = data as any;
    const targetId = id ?? id_seccion;
    const res = await fetch(`${baseUrl}/${targetId}`, {
        method: "PATCH",
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(rest),
    });
    if (!res.ok) throw new Error('Error al actualizar sección');
    return res.json();
}

export async function deleteSeccion(id: number): Promise<void> {
    const res = await fetch(`${baseUrl}/${id}`, {
        method: "DELETE",
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });
    if (!res.ok) throw new Error('Error al eliminar sección');
}
