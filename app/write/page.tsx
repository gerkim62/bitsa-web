import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";
import { unauthorized } from "next/navigation";


export default async function page() {
    const isAuthenticated = !!(await getServerSessionWithCaching())?.session
    if (!isAuthenticated) {
        throw unauthorized();
    }
    return (
        <div>page</div>
    )
}