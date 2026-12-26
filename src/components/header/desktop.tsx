import { menuItems } from "@/data";
import Link from "next/link";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const DesktopNav = ({ className }: { className?: string }) => {
  return (
    <nav className={cn("hidden min-[900px]:block", className)}>
      <ul className="flex flex-row items-center gap-x-7">
        {menuItems
          .filter((item) => item.type === "internal")
          .map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="hover:text-primary inline-flex min-h-11 items-center transition-colors"
              >
                {item.label}
              </Link>
            </li>
          ))}
        <li>
          <Button asChild size="pill">
            <Link href="/" rel="noopener noreferrer" target="_blank">
              Get the app
            </Link>
          </Button>
        </li>
      </ul>
    </nav>
  );
};

export default DesktopNav;
