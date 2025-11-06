import PublicFooter from "@/components/layout/footer";
import PublicHeader from "@/components/layout/header";

export default function PublicLayout({
    children
}: LayoutProps<"/">) {
    return (
        <div>
            <PublicHeader />
            {children}
            <PublicFooter />
        </div>
    )
}