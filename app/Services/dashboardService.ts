const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/dashboard`;

export async function getDataDashboard() {
  const res = await fetch(`${API_URL}/datos`, {
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Error al obtener datos dashboard');
  return res.json();
}

export async function getSolicitudesGenerales() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/solicitud/solicitudesGenerales`, {
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Error al obtener datos dashboard');
  return res.json();
}

export async function getSolicitudesError() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/detalle-error`, {
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Error al obtener datos dashboard');
  return res.json();
}
