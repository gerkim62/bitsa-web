import Link from 'next/link';
import { siFacebook, siGithub, siInstagram, siX } from 'simple-icons';

export default function PublicFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-card border-t">
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-lg font-bold text-foreground mb-4">About BITSA</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            The IT Students Association at UEAB, dedicated to connecting, inspiring, and supporting the next generation of tech leaders.
                        </p>
                        <div className="flex gap-3">
                            <SocialLink icon={siFacebook} href="https://facebook.com/gerison.kimathiwakipkona" />
                            <SocialLink icon={siX} href="https://x.com/dev_gerison" />
                            <SocialLink icon={siInstagram} href="https://instagram.com/gerisonkimathi" />
                            <SocialLink icon={siGithub} href="https://github.com/gerkim62" />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold text-foreground mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <FooterLink href="/" label="Home" />
                            <FooterLink href="/blog" label="Blog" />
                            <FooterLink href="/events" label="Events" />
                            <FooterLink href="/gallery" label="Gallery" />
                            <FooterLink href="/about" label="About Us" />
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="text-lg font-bold text-foreground mb-4">Resources</h3>
                        <ul className="space-y-2">
                            <FooterLink href="/membership" label="Membership" />
                            <FooterLink href="/leadership" label="Leadership" />
                            <FooterLink href="/constitution" label="Constitution" />
                            <FooterLink href="/faq" label="FAQ" />
                            <FooterLink href="/support" label="Support" />
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-border my-8"></div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                    <p className="flex items-center gap-1">
                        © {currentYear} BITSA. Made  by developer.gerison
                    </p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-foreground transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-foreground transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, label }: { href: string; label: string }) {
    return (
        <li>
            <Link
                href={href}
                className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group"
            >
                <span className="group-hover:translate-x-1 transition-transform">{label}</span>
            </Link>
        </li>
    );
}

function SocialLink({ icon, href }: { icon: { path: string; hex: string }; href: string }) {
    return (
        <a
            href={href}
            className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center group"
            target="_blank"
            rel="noopener noreferrer"
        >
            <span className="group-hover:scale-110 transition-transform">
                <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="currentColor"
                >
                    <path d={icon.path} />
                </svg>
            </span>
        </a>
    );
}