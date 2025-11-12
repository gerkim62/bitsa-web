import Image from "next/image";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";
import { Credenza, CredenzaContent, CredenzaHeader, CredenzaTitle, CredenzaBody, CredenzaTrigger } from "@/components/credenza";
import { Separator } from "@/components/ui/separator";
import { deleteEventImageAction } from "../../actions/images/delete-event-image";
import { Trash2, Eye, ImageIcon } from "lucide-react";
import Pagination from "@/shared/pagination/component";
import { formatDate, formatDateTime } from "@/lib/formaters";

interface ImageFile {
  id: number;
  name: string;
  sizeBytes: number;
  key: string;
  url: string;
  storageProvider: string;
  createdAt: Date;
  updatedAt: Date;
}

interface ImageGridProps {
  images: ImageFile[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  } | null;
  searchParams: Record<string, string | string[] | undefined>;
}

const ImageGrid = ({ images, pagination, searchParams }: ImageGridProps) => {
  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <ImageIcon className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No images uploaded yet
        </h3>
        <p className="text-muted-foreground max-w-md">
          Upload some images for this event using the upload area above.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Images Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination {...pagination} existingSearchParams={searchParams} />
        </div>
      )}
    </div>
  );
};

interface ImageCardProps {
  image: ImageFile;
}

const ImageCard = ({ image }: ImageCardProps) => {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  return (
    <div className="group border rounded overflow-hidden">
      <div className="p-0">
        <div className="relative aspect-square">
          <Image
            src={image.url}
            alt={image.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />

          {/* Desktop: Hover overlay */}
          <div className="hidden md:flex absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center gap-2">
            <ImagePreviewDialog image={image}>
              <Button variant="secondary" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </ImagePreviewDialog>

            <ActionButton
              action={deleteEventImageAction.bind(null, { imageId: image.id })}
              requireAreYouSure
              areYouSureDescription={`This will permanently delete the image "${image.name}". This action cannot be undone.`}
              yesText="Yes, delete"
              variant="destructive"
              size="sm"
            >
              <Trash2 className="h-4 w-4" />
            </ActionButton>
          </div>

          {/* Mobile: Always visible action buttons */}
          <div className="md:hidden absolute top-2 right-2 flex gap-2">
            <ImagePreviewDialog image={image}>
              <Button variant="secondary" size="icon" className="h-8 w-8 bg-white/90 hover:bg-white">
                <Eye className="h-4 w-4" />
              </Button>
            </ImagePreviewDialog>

            <ActionButton
              action={deleteEventImageAction.bind(null, { imageId: image.id })}
              requireAreYouSure
              areYouSureDescription={`This will permanently delete the image "${image.name}". This action cannot be undone.`}
              yesText="Yes, delete"
              variant="destructive"
              size="icon"
              className="h-8 w-8"
            >
              <Trash2 className="h-4 w-4" />
            </ActionButton>
          </div>
        </div>

        <Separator />

        {/* Image info */}
        <div className="p-3">
          <p className="text-sm font-medium truncate" title={image.name}>
            {image.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatFileSize(image.sizeBytes)}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatDate(image.createdAt)}
          </p>
        </div>
      </div>
    </div>
  );
};

interface ImagePreviewDialogProps {
  children: React.ReactNode;
  image: ImageFile;
}

const ImagePreviewDialog = ({ children, image }: ImagePreviewDialogProps) => {
  return (
    <Credenza>
      <CredenzaTrigger asChild>
        {children}
      </CredenzaTrigger>
      <CredenzaContent className="max-w-4xl">
        <CredenzaHeader>
          <CredenzaTitle>{image.name}</CredenzaTitle>
        </CredenzaHeader>
        <CredenzaBody className="pb-6 sm:pb-0">
          <div className="relative aspect-video w-full">
            <Image
              src={image.url}
              alt={image.name}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <p><strong>Size:</strong> {(image.sizeBytes / 1024 / 1024).toFixed(2)} MB</p>
            <p><strong>Uploaded:</strong> {formatDateTime(image.createdAt)}</p>
          </div>
        </CredenzaBody>
      </CredenzaContent>
    </Credenza>
  );
};

export default ImageGrid;