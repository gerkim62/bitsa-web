import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Credenza, CredenzaContent, CredenzaTrigger, CredenzaHeader, CredenzaTitle, CredenzaBody } from "@/components/credenza";
import { formatDateTime } from "@/lib/formaters";
import Pagination from "@/shared/pagination/component";
import { FileText, User, CheckCircle, Clock, XCircle, Info, ChevronDown, BarChart3 } from "lucide-react";
import ChangeStatusDialog from "./change-status-dialog";
import Link from "next/link";

interface Article {
  id: number;
  slug: string;
  title: string;
  body: string;
  tags: string[];
  status: "DRAFT" | "PUBLISHED" | "PENDING_REVIEW" | "REJECTED";
  createdAt: Date;
  updatedAt: Date;
  author: {
    name: string;
    email: string;
  };
}

interface ArticlesAdminTableProps {
  articles: Article[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  searchParams: Record<string, string | string[] | undefined>;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "PUBLISHED":
      return "bg-green-100 text-green-800 border-green-200";
    case "PENDING_REVIEW":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "REJECTED":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getStatusIcon = (status: string) => {
    switch (status) {
        case "PUBLISHED":
            return <CheckCircle className="w-3 h-3" />;
        case "PENDING_REVIEW":
            return <Clock className="w-3 h-3" />;
        case "REJECTED":
            return <XCircle className="w-3 h-3" />;
        default:
            return null;
    }
};

// Dialog component for showing article details and preview
const ArticleDetailsDialog = ({ article }: { article: Article }) => (
    <Credenza>
        <CredenzaTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
                <Info className="w-4 h-4" />
                Details & Preview
            </Button>
        </CredenzaTrigger>
        <CredenzaContent className="max-h-[90vh] sm:h-auto sm:max-w-2xl">
            <CredenzaHeader>
        <CredenzaTitle className="flex items-center justify-between flex-wrap gap-2">
                    <span>{article.title}</span>
                    <ChangeStatusDialog
                        articleId={article.id}
                        currentStatus={article.status}
                        articleTitle={article.title}
                    >
                        <Badge className={`${getStatusColor(article.status)} flex items-center gap-1 w-fit cursor-pointer hover:opacity-80 hover:shadow-md transition-all duration-200 border-2 hover:border-primary/50 py-1 px-3`}>
                            {getStatusIcon(article.status)}
                            {article.status.replace("_", " ")}
                            <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                        </Badge>
                    </ChangeStatusDialog>
                </CredenzaTitle>
            </CredenzaHeader>
            <CredenzaBody className="flex-1 overflow-y-auto pb-6 sm:pb-0 space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Slug: {article.slug}</span>
                </div>

                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                        <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                        <p className="text-sm font-medium">{article.author.name}</p>
                        <p className="text-xs text-muted-foreground">{article.author.email}</p>
                    </div>
                </div>

                <div>
                    <p className="text-sm font-medium mb-2">Tags</p>
                    <div className="flex flex-wrap gap-1">
                        {article.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                            </Badge>
                        ))}
                        {article.tags.length === 0 && (
                            <p className="text-sm text-muted-foreground">No tags assigned</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="font-medium mb-1">Created</p>
                        <p className="text-muted-foreground">{formatDateTime(article.createdAt)}</p>
                    </div>
                    <div>
                        <p className="font-medium mb-1">Updated</p>
                        <p className="text-muted-foreground">{formatDateTime(article.updatedAt)}</p>
                    </div>
                </div>

                <div className="border-t pt-4">
                    <p className="text-sm font-medium mb-2">Preview</p>
                    <Link
                        href={`/blog/${article.slug}?source=admin`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:text-primary/80 underline flex items-center gap-1"
                    >
                        View article page
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </Link>
                </div>
            </CredenzaBody>
        </CredenzaContent>
    </Credenza>
);

const ArticlesAdminTable = ({ articles, pagination, searchParams }: ArticlesAdminTableProps) => {
  return (
    <div className="space-y-6">
      {/* Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Article</TableHead>
              <TableHead>Author</TableHead>
                          <TableHead>Status</TableHead>
              <TableHead className="w-[200px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {articles.length === 0 ? (
              <TableRow>
                              <TableCell colSpan={4} className="text-center py-12">
                  <div className="flex flex-col items-center gap-3">
                    <FileText className="h-12 w-12 text-muted-foreground" />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">No articles found</h3>
                      <p className="text-sm text-muted-foreground">
                        Try adjusting your filters
                      </p>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              articles.map((article) => (
                <TableRow key={article.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <FileText className="h-4 w-4 text-primary" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-foreground truncate max-w-xs">
                          {article.title}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {article.slug}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                        <User className="h-3 w-3 text-muted-foreground" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate max-w-xs">
                          {article.author.name}
                        </div>
                        <div className="text-xs text-muted-foreground truncate max-w-xs">
                          {article.author.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <ChangeStatusDialog
                      articleId={article.id}
                      currentStatus={article.status}
                      articleTitle={article.title}
                    >
                      <Badge className={`${getStatusColor(article.status)} flex items-center gap-1 w-fit cursor-pointer hover:opacity-80 hover:shadow-md transition-all duration-200 border-2 hover:border-primary/50 py-1 px-3`}>
                        {getStatusIcon(article.status)}
                        {article.status.replace("_", " ")}
                        <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                      </Badge>
                    </ChangeStatusDialog>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <ArticleDetailsDialog article={article} />
                      {article.status === 'PUBLISHED' && (
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/article-analytics/${article.slug}?source=admin`}>
                            <BarChart3 className="h-4 w-4 mr-1" />
                            Analytics
                          </Link>
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex justify-center">
          <Pagination {...pagination} existingSearchParams={searchParams} />
        </div>
      )}
    </div>
  );
};

export default ArticlesAdminTable;