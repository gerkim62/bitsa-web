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
      // UploadThing upload completed, now save to database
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

  const handleUpload = async (files: File[]) => {
    if (files.length === 0) return;

    setIsUploading(true);
    await startUpload(files);
  };

  return (
    <div className="space-y-4">
      <FileUpload
        maxFiles={10}
        maxSize={4 * 1024 * 1024} // 4MB
        accept="image/*"
        onUpload={handleUpload}
        disabled={isUploading}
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
          {/*
            useFileUpload hook must be called from inside FileUpload context.
            Move usage into a small child component so the hook runs after
            the FileUpload provider is mounted.
          */}
          {
            (() => {
              const FilesList = () => {
                const fileKeys = Array.from(useFileUpload((state) => state.files.keys()));

                return (
                  <>
                    {fileKeys.map((fileKey) => (
                      <FileUploadItem key={String(fileKey)} value={fileKey}>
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

              return <FilesList />;
            })()
          }
        </FileUploadList>
      </FileUpload>
    </div>
  );
};

export default ImageUpload;