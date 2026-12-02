import ImagePreviewCard from "@/components/image-preview-card";
import { downloadSingleImage } from "@/lib/download";
import type { CompressedImage } from "@/types/image-compressor";
import { PhotoProvider } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

interface CompressedImagesGridProps {
  compressedImages: CompressedImage[];
  onRemoveImage: (id: string) => void;
}

const CompressedImagesGrid = ({
  compressedImages,
  onRemoveImage,
}: CompressedImagesGridProps) => {
  if (compressedImages.length === 0) {
    return null;
  }

  return (
    <PhotoProvider>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {compressedImages.map((image, i) => (
          <div
            key={image.id}
            className="animate-fadeInFast"
            style={{ animationDelay: `${Math.min(i * 45, 270)}ms` }}
          >
            <ImagePreviewCard
              onSingleFileDownload={downloadSingleImage}
              onRemove={onRemoveImage}
              {...image}
            />
          </div>
        ))}
      </div>
    </PhotoProvider>
  );
};

export default CompressedImagesGrid;
