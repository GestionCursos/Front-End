// services/usuarioService.ts

import Users from "../models/User";
import AuthService from "./authService";

const API_URL = `${process.env.NEXT_PUBLIC_BACKEND_URL}/usuario`;

export async function registerUsuario(userData: any) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Error registrando usuario');
  }

  return response.json();
}

export async function getUsuarios() {
  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Error obteniendo usuarios');
  }

  return response.json();
}

export async function getUsuarioByAuthId(authUserId: string) {
  const response = await fetch(`${API_URL}/auth/${authUserId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Error obteniendo usuario');
  }

  return response.json();
}

export async function updateUsuario(authUserId: string, userData: Partial<Users>) {
  const response = await fetch(`${API_URL}/${authUserId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Error actualizando usuario');
  }

  return response.json();
}

export async function deleteUsuario(authUserId: string) {
  const response = await fetch(`${API_URL}/${authUserId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Error eliminando usuario');
  }

  return response.json();
}

export async function getDashboardDataUsuario(_authUserId?: string) {
  const response = await fetch(`${API_URL}/dashboard`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Error obteniendo dashboard del usuario');
  }
  return response.json();
}

export async function updateUsuarioPassword(
  _authUserId: string,
  currentPassword: string,
  newPassword: string,
) {
  return AuthService.changePassword(currentPassword, newPassword);
}

export async function obtenerListaUsuarios(id: number) {
  const response = await fetch(`${API_URL}/evento/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Error obteniendo lista de usuarios');
  }

  return response.json();
}
