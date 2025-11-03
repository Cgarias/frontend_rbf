import { useState } from "react";
import useDrivePicker from "react-google-drive-picker";

export default function useGoogleDrivePicker(clientId: string, developerKey: string) {
  const [openPicker, authResponse] = useDrivePicker();
  const [selectedFile, setSelectedFile] = useState<any>(null);

  const handleOpenPicker = () => {
    openPicker({
      clientId,
      developerKey,
      token: authResponse?.access_token,
      viewId: "DOCS", // 👈 Solo tus archivos de Google Docs
      showUploadView: true, // permite subir nuevos archivos
      showUploadFolders: true,
      supportDrives: false, // no muestra unidades compartidas
      multiselect: false,
      customScopes: [
        "https://www.googleapis.com/auth/drive.file",
        "https://www.googleapis.com/auth/drive.readonly",
      ],
      callbackFunction: (data) => {
        if (data.action === "picked") {
          const file = data.docs[0];
          setSelectedFile(file);
          console.log("✅ Archivo seleccionado:", file);
        }
      },
    });
  };

  return { openPicker: handleOpenPicker, selectedFile };
}
