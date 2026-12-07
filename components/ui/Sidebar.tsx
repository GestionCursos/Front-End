"use client";
import User from "@/app/models/User";
import StorageNavegador from "@/app/Services/StorageNavegador";
import AuthService from "@/app/Services/authService";
import {
  LayoutDashboard,
  UserPlus,
  Calendar,
  BookOpen,
  User as UserIcon,
  Settings,
  AlertCircleIcon,
  LogOut,
  TextSelectIcon,
  Edit,
  ClipboardList,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

type SidebarProps = {
  active: string;
  onSelect: (section: string) => void;
};

const navItems = [
  { id: "pagina_principal", label: "Ir a la página principal", icon: LayoutDashboard, rolesPermitidos: ["admin", "admin2", "desarrollador"] },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, rolesPermitidos: ["admin", "admin2", ""] },
  { id: "creacion_admin", label: "Crear Administradores", icon: UserPlus, rolesPermitidos: ["admin"] },
  { id: "eventos", label: "Eventos", icon: Calendar, rolesPermitidos: ["admin", "admin2"] },
  { id: "Secciones", label: "Secciones", icon: BookOpen, rolesPermitidos: ["admin", "admin2"] },
  { id: "autoridades", label: "Autoridades", icon: UserIcon, rolesPermitidos: ["admin", "admin2"] },
  { id: "solicitudes", label: "Solicitudes", icon: AlertCircleIcon, rolesPermitidos: ["desarrollador", "admin2"] },
  { id: "solicitudes_admin", label: "Solicitudes (Admin)", icon: AlertCircleIcon, rolesPermitidos: ["admin"] },
  { id: "mision_vision", label: "Mision y Vision", icon: Settings, rolesPermitidos: ["admin", "admin2"] },
  { id: "reportes", label: "Reportes", icon: TextSelectIcon, rolesPermitidos: ["admin", "admin2"] },
  { id: "calificaciones", label: "Calificaciones", icon: Edit, rolesPermitidos: ["admin", "admin2"] },
  { id: "inscripciones", label: "Inscripciones", icon: ClipboardList, rolesPermitidos: ["admin", "admin2"] },
  { id: "gestion_cambio", label: "Gestión de Cambio", icon: UserIcon, rolesPermitidos: [""] },
  { id: "estadisticas", label: "Estadisticas", icon: UserIcon, rolesPermitidos: ["desarrollador"] },
  { id: "auditoria", label: "Auditoria", icon: AlertCircleIcon, rolesPermitidos: ["admin", "admin2", "desarrollador"] },
];

export function Sidebar({ active, onSelect }: SidebarProps) {
  const [menuVisible, setMenuVisible] = useState(false);
  const [imgError, setImgError] = useState(false);
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userFromStorage = StorageNavegador.getItemWithExpiry("user") as User | null;
    setUser(userFromStorage);
    setImgError(false);
  }, []);

  const handleLogout = async () => {
    await AuthService.logout();
    router.push("/");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const avatarSrc = !imgError ? (user?.urlUserImg || user?.url_foto) : null;

  return (
    <aside className="w-64 h-screen flex flex-col justify-between bg-white border-r px-4 py-6">
      {/* Navegación */}
      <div className="overflow-y-auto">
        <h2 className="text-lg font-bold text-red-700 mb-6 px-2">Panel</h2>
        <nav className="space-y-1">
          {navItems
            .filter(item => user && item.rolesPermitidos.includes((user.rol || "").trim()))
            .map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (id === 'pagina_principal') {
                    router.push('/')
                  } else {
                    onSelect(id)
                  }
                }}
                className={`flex items-center gap-3 px-4 py-2 w-full rounded-md text-sm transition
                ${id === 'pagina_principal'
                    ? 'bg-gradient-to-r from-primary to-red-500 text-white font-bold shadow-lg border border-primary/60 hover:from-red-500 hover:to-primary'
                    : active === id
                      ? 'bg-red-50 text-red-600 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'}
              `}
              >
                <Icon size={18} className="shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            ))}
        </nav>
      </div>

      {/* Usuario administrador con menú */}
      <div className="relative border-t pt-4 px-2" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuVisible(!menuVisible)}
          className="w-full flex items-center gap-3 text-sm text-gray-800 hover:bg-gray-100 rounded-md px-2 py-2 transition-colors"
        >
          <div className="w-9 h-9 rounded-full shrink-0 overflow-hidden bg-red-50 flex items-center justify-center border border-red-100">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt="perfil"
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <UserIcon size={18} className="text-red-500" />
            )}
          </div>
          <div className="text-left flex-1 min-w-0">
            <p className="font-semibold truncate">{user?.username || "Usuario"}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email || user?.correo || ''}</p>
          </div>
        </button>

        {menuVisible && (
          <div className="absolute bottom-full mb-2 left-2 right-2 bg-white border rounded-md shadow-md z-50 overflow-hidden">
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <LogOut size={16} />
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
