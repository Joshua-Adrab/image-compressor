import { toast } from "sonner";
import { isTauri } from "./platform";

interface SaveBlobOptions {
  blob: Blob;
  defaultFileName: string;
  filterName: string;
  extensions: string[];
  savedMessage: string;
  downloadedMessage: string;
  errorMessage: string;
}

const getImageExtensions = (
  blob: Blob,
  fileName?: string
): { extension: string; filterExtensions: string[] } => {
  const dotIndex = fileName?.lastIndexOf(".") ?? -1;
  const nameExt =
    fileName && dotIndex !== -1
      ? fileName.slice(dotIndex + 1).toLowerCase()
      : "";
  const mimeExt = blob.type.split("/")[1]?.toLowerCase() ?? "";
  const extension = nameExt || (mimeExt === "jpeg" ? "jpg" : mimeExt) || "jpg";

  const filterExtensions =
    extension === "jpg" || extension === "jpeg" ? ["jpg", "jpeg"] : [extension];

  return { extension, filterExtensions };
};

const saveBlob = async ({
  blob,
  defaultFileName,
  filterName,
  extensions,
  savedMessage,
  downloadedMessage,
  errorMessage,
}: SaveBlobOptions) => {
  try {
    if (isTauri()) {
      const [{ save }, { writeFile }] = await Promise.all([
        import("@tauri-apps/plugin-dialog"),
        import("@tauri-apps/plugin-fs"),
      ]);

      const filePath = await save({
        defaultPath: defaultFileName,
        filters: [{ name: filterName, extensions }],
      });

      if (!filePath) {
        toast.info("Download canceled.");
        return;
      }

      const arrayBuffer = await blob.arrayBuffer();
      await writeFile(filePath, new Uint8Array(arrayBuffer));
      toast.success(savedMessage);
    } else {
      const objectUrl = URL.createObjectURL(blob);
      const downloadLink = document.createElement("a");
      downloadLink.href = objectUrl;
      downloadLink.download = defaultFileName;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      toast.success(downloadedMessage);
    }
  } catch (err) {
    console.error(err);
    toast.error(errorMessage);
  }
};

export const downloadZip = async (zipFile: Blob | null) => {
  if (!zipFile) {
    toast.error("No zip file available.");
    return;
  }

  await saveBlob({
    blob: zipFile,
    defaultFileName: "compressed_images.zip",
    filterName: "ZIP",
    extensions: ["zip"],
    savedMessage: "ZIP saved successfully!",
    downloadedMessage: "ZIP downloaded successfully!",
    errorMessage: "Failed to download ZIP.",
  });
};

export const downloadSingleImage = async (blob: Blob, fileName?: string) => {
  const { extension, filterExtensions } = getImageExtensions(blob, fileName);
  const defaultFileName = fileName || `compressed_image.${extension}`;

  await saveBlob({
    blob,
    defaultFileName,
    filterName: "Images",
    extensions: filterExtensions,
    savedMessage: "Image saved successfully!",
    downloadedMessage: "Image downloaded successfully!",
    errorMessage: "Failed to download image.",
  });
};
