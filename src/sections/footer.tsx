import { DownloadButton } from "@/components/buttons";
import { TermsTrigger } from "@/components/modals/terms.trigger";
import { menuItems } from "@/data";
import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer>
      <div className="wrap text-muted-foreground border-t pt-12 pb-8 text-sm">
        <div className="grid grid-cols-2 gap-8 min-[900px]:grid-cols-[1.6fr_1fr_1fr_auto]">
          <div className="col-span-2 flex flex-col items-start gap-2 min-[900px]:col-span-1">
            <Image
              src="/logo.png"
              width={787}
              height={317}
              alt="Zort"
              className="h-auto w-18"
            />
            <span>A GIS Analytics app</span>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start">
            <strong className="text-foreground mb-2 text-[15px]">
              Explore
            </strong>
            {menuItems
              .filter((item) => item.type === "internal")
              .map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-foreground inline-flex min-h-11 min-w-11 items-center min-[900px]:min-h-8"
                >
                  {item.label}
                </Link>
              ))}
          </nav>
          <div className="flex flex-col items-start gap-2">
            <strong className="text-foreground text-[15px]">Follow us</strong>
            <div className="flex gap-3">
              {menuItems
                .filter((item) => item.type === "social")
                .map(({ label, href, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:border-primary hover:bg-primary flex size-11 items-center justify-center rounded-full border text-lg transition active:scale-96"
                  >
                    <Icon aria-hidden="true" />
                  </Link>
                ))}
            </div>
          </div>
          <div className="flex flex-col items-start gap-2">
            <strong className="text-foreground text-[15px]">Get the app</strong>
            <DownloadButton className="h-12 w-auto" />
          </div>
        </div>
        <div className="mt-8 flex flex-col items-start gap-1 border-t pt-2">
          <TermsTrigger />
          <p>© 2026 ZORT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
