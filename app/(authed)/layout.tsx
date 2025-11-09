import PublicHeader from "@/components/layout/header";
import PublicFooter from "@/components/layout/footer";

export default function AuthedLayout({ children }: { children: React.ReactNode }) {
    return (
        <div>
            <PublicHeader />
            {children}
            <PublicFooter />
        </div>
    );
}
