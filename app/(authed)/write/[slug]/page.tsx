import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";
import { unauthorized } from "next/navigation";
import { getArticleBySlug } from "@/features/articles/server/get-article-by-slug";
import EditPage from "@/features/articles/components/edit-page";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function page({ params }: PageProps) {
    const { slug } = await params;

    const isAuthenticated = !!(await getServerSessionWithCaching())?.session;
    if (!isAuthenticated) {
        throw unauthorized();
    }

    const result = await getArticleBySlug({ slug });

    if (!result.data?.success || !result.data?.payload) {
        throw unauthorized();
    }

    return <EditPage article={result.data.payload} />;
}