const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export type UploadFolder =
  | "general"
  | "usuarios"
  | "autoridades"
  | "eventos"
  | "requisitos"
  | "solicitudes";

class StorageService {
  /**
   * Sube un archivo al almacenamiento RustFS a través del Back-End.
   * @param file Archivo a subir
   * @param folder Carpeta lógica dentro de uploads/
   * @returns URL pública del endpoint de descarga del Back-End o null si falla
   */
  static async uploadFile(
    file: File,
    folder: UploadFolder = "general"
  ): Promise<string | null> {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    try {
      const response = await fetch(`${BACKEND_URL}/storage/upload`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        console.error("Error al subir archivo:", errorBody || response.statusText);
        return null;
      }

      const data = (await response.json()) as { key: string; url: string };
      return data.url || null;
    } catch (error) {
      console.error("Error al subir archivo:", error);
      return null;
    }
  }
}

export default StorageService;
