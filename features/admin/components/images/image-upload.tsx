"use client";

import { useState, useEffect } from "react";
import { uploadFiles } from "@/utils/uploadthing";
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
// MODIFIED: Added Loader2 for the saving state
import { Upload, X, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ImageUploadProps {
  eventId: number;
}

interface UploadedFile {
    url: string;
    key: string;
    size: number;
    name: string;
}

const ImageUpload = ({ eventId }: ImageUploadProps) => {
    const [files, setFiles] = useState<File[]>([]);
    const [uploadedFiles, setUploadedFiles] = useState<Map<string, UploadedFile>>(
        new Map(),
    );
  const [isUploading, setIsUploading] = useState(false);
    // ADDED: State to track database save operation
    const [isSaving, setIsSaving] = useState(false);

    // Helper function to generate unique file ID
    const getFileId = (file: File) =>
        `${file.name}-${file.size}-${file.lastModified}`;

    const failedOrPendingFiles = files.filter(
        (file) => !uploadedFiles.has(getFileId(file))
    ); //if isUploading is true, they are pending otherwise failed

    const duplicatesCount =
        files.length - (failedOrPendingFiles.length + uploadedFiles.size);

    console.log({
        failedOrPendingFiles,
        duplicatesCount,

    })


    // Sync removed files - keep uploadedFiles in sync with files
    useEffect(() => {
        const currentFileIds = new Set(files.map(getFileId));

        setUploadedFiles((prev) => {
            const next = new Map(prev);
            for (const [key] of prev) {
                if (!currentFileIds.has(key)) {
                    next.delete(key);
                }
            }
            return next;
        });
    }, [files]);

    const { executeAsync: executeUploadImages } = useAction(
        uploadEventImagesAction,
        {
            onSuccess: ({ data }) => {
                if (data?.success) {
                    toast.success(data.message || "Images uploaded successfully");
                } else {
                    toast.error(data?.message || "Failed to save images to database");
                }
            },
            onError: () => {
                toast.error("Failed to save images to database");
            },
        },
    );

    const onUpload = async (
        filesToUpload: File[],
        {
            onProgress,
            onSuccess,
            onError,
        }: {
            onProgress: (file: File, progress: number) => void;
            onSuccess: (file: File) => void;
            onError: (file: File, error: Error) => void;
        },
    ) => {
        setIsUploading(true);
        try {
            const res = await uploadFiles("eventImages", {
                files: filesToUpload,
                onUploadProgress: ({
                    file,
                    progress,
                }: {
                    file: File;
                    progress: number;
                }) => {
                    onProgress(file, progress);
                },
            });

            if (res.length !== filesToUpload.length) {
                console.warn(
                    `Upload mismatch: ${filesToUpload.length} files sent, ${res.length} received`,
                );
            }

            const newUploads = new Map<string, UploadedFile>();
            const successfulFiles: File[] = [];
            const failedFiles: Array<{ file: File; error: Error }> = [];

            filesToUpload.forEach((file, index) => {
                if (res[index]) {
                    const fileId = getFileId(file);
                    newUploads.set(fileId, {
                        url: res[index].url,
                        key: res[index].key,
                        size: res[index].size,
                        name: res[index].name,
                    });
                    successfulFiles.push(file);
                } else {
                    failedFiles.push({
                        file,
                        error: new Error("Upload failed - no response from server"),
                    });
                }
            });

            setUploadedFiles((prev) => {
                const next = new Map(prev);
                newUploads.forEach((value, key) => {
                    next.set(key, value);
                });
                return next;
            });

            successfulFiles.forEach((file) => onSuccess(file));
            failedFiles.forEach(({ file, error }) => onError(file, error));
        } catch (error) {
      console.error("Upload error:", error);
            filesToUpload.forEach((file) =>
                onError(
                    file,
                    error instanceof Error ? error : new Error("Upload failed"),
                ),
            );
        } finally {
      setIsUploading(false);
        }
    };

    // Component to display the list of files
    const FilesList = () => {
        const fileList = useFileUpload((state) => Array.from(state.files.keys()));

        return (
            <>
                {fileList.map((file, index) => (
                    <FileUploadItem
                      key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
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
        const handleSave = async () => {
            if (uploadedFiles.size === 0) return;

            // ADDED: Set saving state to true
            setIsSaving(true);
            try {
                const result = await executeUploadImages({
                    eventId,
                    files: Array.from(uploadedFiles.values()),
                });

              if (result?.data?.success) {
                  setUploadedFiles(new Map());
                  setFiles([]);
              }
          } catch (error) {
              console.error("Failed to save images:", error);
              toast.error("Failed to save images to database");
          } finally {
              // ADDED: Set saving state to false
              setIsSaving(false);
          }
      };

        if (files.length === 0) return null;

        const failedOrPendingFiles = files.filter(
            (file) => !uploadedFiles.has(getFileId(file))
        );
        const pendingCount = isUploading ? failedOrPendingFiles.length : 0;
        const failedCount = !isUploading ? failedOrPendingFiles.length : 0;

      return (
          // MODIFIED: Use flex-col and gap for layout
     <div className="flex flex-col items-center justify-center gap-4">
    {(!!failedOrPendingFiles.length || duplicatesCount > 0) && (
        <div className="flex flex-col items-center gap-2 w-full max-w-md">
            <div className="flex flex-wrap justify-center gap-2">
                          {isUploading && (
                    <Badge variant="secondary" className="text-xs">
                                  <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                                  Pending: {pendingCount || "Multiple"}
                    </Badge>
                )}
                {failedCount > 0 && (
                    <Badge variant="destructive" className="text-xs">
                        Failed: {failedCount}
                    </Badge>
                )}
                {duplicatesCount > 0 && (
                    <Badge variant="outline" className="text-xs">
                        Duplicates: {duplicatesCount}
                    </Badge>
                )}
            </div>
            {uploadedFiles.size > 0 && (
                <p className="text-xs text-muted-foreground text-center">
                    {uploadedFiles.size} successfully uploaded • Only these will be saved
                </p>
            )}
        </div>
    )}

    <Button
        onClick={handleSave}
        disabled={isUploading || isSaving}
        className="min-w-[200px] h-11 shadow-sm"
        size="lg"
    >
        {isSaving ? (
            <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
            </>
        ) : (
            <>
                Save {uploadedFiles.size} Image{uploadedFiles.size > 1 ? "s" : ""} to Database
            </>
        )}
    </Button>
</div>
      );
  };

  return (
    <div className="space-y-4">
      <FileUpload
              value={files}
              onValueChange={setFiles}
              onUpload={onUpload}
        maxFiles={10}
        maxSize={4 * 1024 * 1024} // 4MB
              accept="image/*"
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
                          <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                              Select Images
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