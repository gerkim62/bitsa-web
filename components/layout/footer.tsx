import { Facebook, Github, Heart, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';

export default function PublicFooter() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-card border-t">
            <div className="max-w-6xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-lg font-bold text-foreground mb-4">About BITSA</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            The IT Students Association at UEAB, dedicated to connecting, inspiring, and supporting the next generation of tech leaders.
                        </p>
                        <div className="flex gap-3">
                            <SocialLink icon={<Facebook className="w-4 h-4" />} href="#" />
                            <SocialLink icon={<Twitter className="w-4 h-4" />} href="#" />
                            <SocialLink icon={<Instagram className="w-4 h-4" />} href="#" />
                            <SocialLink icon={<Linkedin className="w-4 h-4" />} href="#" />
                            <SocialLink icon={<Github className="w-4 h-4" />} href="#" />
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

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold text-foreground mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <ContactItem
                                icon={<Mail className="w-4 h-4" />}
                                text="bitsa@ueab.ac.ke"
                            />
                            <ContactItem
                                icon={<Phone className="w-4 h-4" />}
                                text="+254 700 000 000"
                            />
                            <ContactItem
                                icon={<MapPin className="w-4 h-4" />}
                                text="UEAB, Nairobi, Kenya"
                            />
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-border my-8"></div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                    <p className="flex items-center gap-1">
                        © {currentYear} BITSA. Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by IT Students
                    </p>
                    <div className="flex gap-6">
                        <a href="/privacy" className="hover:text-foreground transition-colors">
                            Privacy Policy
                        </a>
                        <a href="/terms" className="hover:text-foreground transition-colors">
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, label }: { href: string; label: string }) {
    return (
        <li>
            <a
                href={href}
                className="text-muted-foreground hover:text-primary transition-colors text-sm inline-flex items-center group"
            >
                <span className="group-hover:translate-x-1 transition-transform">{label}</span>
            </a>
        </li>
    );
}

function SocialLink({ icon, href }: { icon: React.ReactNode; href: string }) {
    return (
        <a
            href={href}
            className="w-9 h-9 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center group"
            target="_blank"
            rel="noopener noreferrer"
        >
            <span className="group-hover:scale-110 transition-transform">
                {icon}
            </span>
        </a>
    );
}

function ContactItem({ icon, text }: { icon: React.ReactNode; text: string }) {
    return (
        <li className="flex items-start gap-3 text-sm">
            <span className="text-primary mt-0.5">
                {icon}
            </span>
            <span className="text-muted-foreground">
                {text}
            </span>
        </li>
    );
}