import PublicFooter from "@/components/layout/footer";

export default function PublicLayout({
    children
}: LayoutProps<"/">) {
    return (
        <div>
            {children}
            <PublicFooter />
        </div>
    )
}