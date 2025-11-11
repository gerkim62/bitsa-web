"use client";

import { useState } from "react";
import { useUploadThing } from "@/utils/uploadthing";
import { toast } from "sonner";
import { useAction } from "next-safe-action/hooks";
import { uploadEventImagesAction } from "../../actions/images/upload-event-images";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadTrigger,
  FileUploadList,
  FileUploadItem,
  FileUploadItemPreview,
  FileUploadItemMetadata,
  FileUploadItemProgress,
  FileUploadItemDelete,
  useFileUpload,
} from "@/components/ui/file-upload";
import { Button } from "@/components/ui/button";
import { Upload, X } from "lucide-react";

interface ImageUploadProps {
  eventId: number;
}

const ImageUpload = ({ eventId }: ImageUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);

  const { execute: executeUploadImages } = useAction(uploadEventImagesAction, {
    onSuccess: ({ data }) => {
      if (data?.success) {
        toast.success(data.message || "Images uploaded successfully");
      } else {
        toast.error(data?.message || "Failed to save images to database");
      }
      setIsUploading(false);
    },
    onError: () => {
      toast.error("Failed to save images to database");
      setIsUploading(false);
    },
  });

  const { startUpload } = useUploadThing("eventImages", {
      onClientUploadComplete: async (res) => {
      const files = res.map((file) => ({
        url: file.url,
        key: file.key,
        size: file.size,
        name: file.name,
      }));

      executeUploadImages({
        eventId,
        files,
      });
    },
    onUploadError: (error) => {
      console.error("Upload error:", error);
      toast.error("Upload failed");
      setIsUploading(false);
    },
  });

    // Component to display the list of files
    const FilesList = () => {
        const files = useFileUpload((state) => Array.from(state.files.keys()));

        return (
            <>
                {files.map((file, index) => (
                    <FileUploadItem
                        key={`${file.name}-${file.size}-${index}`}
                        value={file}
                    >
                        <FileUploadItemPreview />
                        <FileUploadItemMetadata />
                        <FileUploadItemProgress />
                        <FileUploadItemDelete asChild>
                            <Button variant="ghost" size="sm">
                                <X className="h-4 w-4" />
                            </Button>
                        </FileUploadItemDelete>
                    </FileUploadItem>
                ))}
            </>
        );
    };

    // Component to display upload controls
    const UploadControls = () => {
        const selectedFiles = useFileUpload((state) => Array.from(state.files.values()));
        const selectedFilesCount = selectedFiles.length;

        const handleManualUpload = async () => {
            if (selectedFiles.length === 0) return;

        setIsUploading(true);
          await startUpload(selectedFiles.map(fileState => fileState.file));
      };

      if (selectedFilesCount === 0) return null;

      return (
          <div className="flex justify-center">
              <Button
                  onClick={handleManualUpload}
                  disabled={isUploading}
                  className="min-w-[120px]"
              >
                  {isUploading ? (
                      <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Uploading...
                      </>
                  ) : (
                      <>
                          <Upload className="h-4 w-4 mr-2" />
                          Upload {selectedFilesCount} Image{selectedFilesCount > 1 ? 's' : ''}
                      </>
                  )}
              </Button>
          </div>
      );
  };

  return (
    <div className="space-y-4">
      <FileUpload
        maxFiles={10}
        maxSize={4 * 1024 * 1024} // 4MB
              accept="image/*"
        disabled={isUploading}
              multiple={true}
      >
        <FileUploadDropzone className="border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors">
          <div className="flex flex-col items-center justify-center space-y-2 text-center">
            <Upload className="h-8 w-8 text-muted-foreground" />
            <div className="space-y-1">
              <p className="text-sm font-medium">
                Drop images here or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                Supports PNG, JPG, GIF up to 4MB each (max 10 files)
              </p>
            </div>
            <FileUploadTrigger asChild>
              <Button variant="outline" size="sm" disabled={isUploading}>
                <Upload className="h-4 w-4 mr-2" />
                {isUploading ? "Uploading..." : "Select Images"}
              </Button>
            </FileUploadTrigger>
          </div>
        </FileUploadDropzone>

        <FileUploadList>
                  <FilesList />
              </FileUploadList>

              <UploadControls />
      </FileUpload>
    </div>
  );
};

export default ImageUpload;