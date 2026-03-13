import logo from "@/assets/logo.png";
import { Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Coach D" className="h-8 w-8" />
            <span className="font-display text-lg uppercase tracking-wider text-foreground">
              Coach <span className="text-primary">D</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            {[
              {
                icon: Instagram,
                href: "https://www.instagram.com/dulesharrrrrr.___",
              },
              { icon: Twitter, href: "https://x.com/DulesharR83189" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>

          <p className="font-body text-sm text-muted-foreground">
            © {new Date().getFullYear()} dev_nilesh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
