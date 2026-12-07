import StorageNavegador from "./StorageNavegador";
import type Users from "../models/User";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export interface BetterAuthSessionUser {
  id: string;
  email: string;
  name?: string;
  image?: string | null;
  emailVerified?: boolean;
}

export interface BetterAuthSessionResponse {
  session?: {
    id: string;
    userId: string;
    expiresAt: string;
  };
  user?: BetterAuthSessionUser;
}

async function parseErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const data = await response.json();
    if (Array.isArray(data?.message)) {
      return data.message.join(", ");
    }
    if (typeof data?.message === "string" && data.message.trim()) {
      return data.message;
    }
    if (typeof data?.error === "string" && data.error.trim()) {
      return data.error;
    }
  } catch {
    // Respuesta no JSON
  }
  return fallback;
}

class AuthService {
  static async signInSession(email: string, password: string) {
    const response = await fetch(`${BACKEND_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(
          response,
          "Credenciales incorrectas o error de autenticación."
        )
      );
    }

    return response.json();
  }

  static async fetchUserRole() {
    const response = await fetch(`${BACKEND_URL}/usuario/rol`, {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(response, "No se pudo obtener el perfil del usuario.")
      );
    }

    const data = (await response.json()) as {
      rol: string;
      urlUserImg?: string | null;
      username?: string;
    };
    return {
      ...data,
      rol: (data.rol || "").trim(),
    };
  }

  static async login(email: string, password: string): Promise<Users> {
    const loginData = await this.signInSession(email, password);
    const rolData = await this.fetchUserRole();

    const userId = loginData?.user?.id || "";
    const userEmail = loginData?.user?.email || email.trim().toLowerCase();
    const userSession: Users = {
      authUserId: userId,
      uid: userId,
      nombres: "",
      apellidos: "",
      correo: userEmail,
      email: userEmail,
      cedula: "",
      telefono: "",
      direccion: "",
      rol: (rolData.rol || "").trim(),
      carrera: "",
      estado: "activo",
      url_foto: rolData.urlUserImg || "/placeholder-user.jpg",
      urlUserImg: rolData.urlUserImg || "/placeholder-user.jpg",
      username: rolData.username,
      verify: Boolean(loginData?.user?.emailVerified),
    };

    StorageNavegador.saveToLocalStorageWithExpiry("user", userSession, 24 * 60 * 60 * 1000);
    return userSession;
  }

  static async registerAccount(email: string, password: string) {
    const response = await fetch(`${BACKEND_URL}/auth/registro`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        password,
      }),
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(response, "No se pudo registrar la cuenta.")
      );
    }

    return response.json();
  }

  static async logout() {
    try {
      await fetch(`${BACKEND_URL}/api/auth/sign-out`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({}),
      });
    } catch (error) {
      console.error("Error cerrando sesión en el servidor:", error);
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("user");
      }
    }
  }

  static async getSession(): Promise<BetterAuthSessionResponse | null> {
    try {
      const response = await fetch(`${BACKEND_URL}/api/auth/get-session`, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });
      if (!response.ok) return null;
      const data = await response.json();
      if (!data || !data.user) return null;
      return data;
    } catch {
      return null;
    }
  }

  static async changePassword(currentPassword: string, newPassword: string) {
    const response = await fetch(`${BACKEND_URL}/api/auth/change-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        currentPassword,
        newPassword,
        revokeOtherSessions: false,
      }),
    });

    if (!response.ok) {
      const msg = await parseErrorMessage(response, "No se pudo actualizar la contraseña.");
      return { success: false, error: msg };
    }

    return true;
  }

  static async requestPasswordReset(email: string, redirectTo?: string) {
    const response = await fetch(`${BACKEND_URL}/api/auth/request-password-reset`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        ...(redirectTo ? { redirectTo } : {}),
      }),
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(response, "No se pudo enviar el correo de recuperación.")
      );
    }

    return response.json();
  }

  static async resetPassword(newPassword: string, token: string) {
    const response = await fetch(`${BACKEND_URL}/api/auth/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        newPassword,
        token,
      }),
    });

    if (!response.ok) {
      throw new Error(
        await parseErrorMessage(response, "El enlace es inválido o ha expirado.")
      );
    }

    return response.json();
  }
}

export default AuthService;
