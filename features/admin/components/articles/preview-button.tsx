import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

interface PreviewButtonProps {
  slug: string;
}

const PreviewButton = ({ slug }: PreviewButtonProps) => {
  return (
    <Link href={`/blog/${slug}?source=admin`} target="_blank">
      <Button variant="outline" size="sm">
        <ExternalLink className="w-4 h-4 mr-2" />
        Preview
      </Button>
    </Link>
  );
};

export default PreviewButton;