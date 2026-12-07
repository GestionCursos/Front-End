import { useEffect } from "react";
import { useRouter } from "next/navigation";
import StorageNavegador from "@/app/Services/StorageNavegador";
import AuthService from "@/app/Services/authService";

export function useRoleProtection(allowedRoles: string[], redirectUrl: string) {
  const router = useRouter();
  const allowedRolesKey = allowedRoles.join(",");

  useEffect(() => {
    let active = true;
    const allowedSet = new Set(allowedRolesKey.split(",").filter(Boolean));

    async function verifyAccess() {
      const user = StorageNavegador.getItemWithExpiry<any>("user");
      const storedRole = typeof user?.rol === "string" ? user.rol.trim() : "";
      if (!user || !allowedSet.has(storedRole)) {
        router.replace(redirectUrl);
        return;
      }

      const session = await AuthService.getSession();
      if (!active) return;
      if (!session?.user) {
        if (typeof window !== "undefined") {
          localStorage.removeItem("user");
        }
        router.replace(redirectUrl);
        return;
      }

      try {
        const roleData = await AuthService.fetchUserRole();
        if (!active) return;
        const normalizedRole = (roleData.rol || "").trim();
        if (!allowedSet.has(normalizedRole)) {
          router.replace(redirectUrl);
          return;
        }
        if (user.rol !== normalizedRole) {
          StorageNavegador.saveToLocalStorageWithExpiry(
            "user",
            { ...user, rol: normalizedRole },
            24 * 60 * 60 * 1000
          );
        }
      } catch {
        if (active) {
          if (typeof window !== "undefined") {
            localStorage.removeItem("user");
          }
          router.replace(redirectUrl);
        }
      }
    }

    verifyAccess();
    return () => {
      active = false;
    };
  }, [router, allowedRolesKey, redirectUrl]);
}
