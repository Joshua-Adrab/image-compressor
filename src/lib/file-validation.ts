export const ALLOWED_FORMATS = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const;

const ALLOWED_FORMAT_SET: ReadonlySet<string> = new Set(ALLOWED_FORMATS);

export const validateFileType = (file: File): boolean => {
  return ALLOWED_FORMAT_SET.has(file.type.toLowerCase());
};

export const filterValidFiles = (files: FileList | File[]): File[] => {
  const validFiles: File[] = [];
  const invalidFiles: File[] = [];

  for (const file of Array.from(files)) {
    if (validateFileType(file)) {
      validFiles.push(file);
    } else {
      invalidFiles.push(file);
    }
  }

  if (invalidFiles.length > 0) {
    const invalidFileNames = invalidFiles.map((file) => file.name).join(", ");
    void import("sonner").then(({ toast }) => {
      toast.error(
        "Invalid file! Please upload only JPG, JPEG, PNG, or WEBP files.",
        {
          description: invalidFileNames,
          duration: 5000,
          position: "top-right",
        }
      );
    });
  }

  return validFiles;
};
