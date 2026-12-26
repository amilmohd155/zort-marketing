import Link from "next/link";
import { Button } from "../ui/button";
import { menuItems } from "@/data";

const MobileNav = ({ onClick }: { onClick?: () => void }) => {
  return (
    <div className="border-b">
      <ul className="wrap flex flex-col pb-4">
        {menuItems
          .filter((item) => item.type === "internal")
          .map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="active:text-primary block py-3"
                onClick={onClick}
              >
                {item.label}
              </Link>
            </li>
          ))}
        <li>
          <Button asChild size="pill" className="w-full">
            <Link
              href="/"
              rel="noopener noreferrer"
              target="_blank"
              onClick={onClick}
            >
              Get the app
            </Link>
          </Button>
        </li>
      </ul>
    </div>
  );
};

export default MobileNav;
