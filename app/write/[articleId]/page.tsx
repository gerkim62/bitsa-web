import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";
import { unauthorized } from "next/navigation";
import { getArticleById } from "@/features/articles/server/get-article-by-id";
import EditPage from "@/features/articles/components/EditPage";

interface PageProps {
    params: Promise<{ articleId: string }>;
}

export default async function page({ params }: PageProps) {
    const { articleId } = await params;
    const articleIdNum = parseInt(articleId, 10);

    if (isNaN(articleIdNum)) {
        throw unauthorized();
    }

    const isAuthenticated = !!(await getServerSessionWithCaching())?.session;
    if (!isAuthenticated) {
        throw unauthorized();
    }

    const result = await getArticleById({ id: articleIdNum });

    if (!result.data?.success || !result.data?.payload) {
        throw unauthorized();
    }

    return <EditPage article={result.data.payload} />;
}