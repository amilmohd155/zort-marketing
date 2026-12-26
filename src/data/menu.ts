import { IconType } from "react-icons";
import { FaInstagram, FaTiktok } from "react-icons/fa6";

type Base = {
  label: string;
  href: string;
};

type MenuItem =
  | (Base & {
      type: "internal";
    })
  | (Base & {
      type: "social";
      icon: IconType;
    });

export const menuItems: MenuItem[] = [
  {
    label: "Features",
    href: "#features",
    type: "internal",
  },
  {
    label: "How it works",
    href: "#how-it-works",
    type: "internal",
  },
  {
    label: "FAQ",
    href: "#faq",
    type: "internal",
  },
  {
    label: "Support",
    href: "#support",
    type: "internal",
  },
  {
    label: "Instagram",
    href: "/",
    type: "social",
    icon: FaInstagram,
  },
  {
    label: "TikTok",
    href: "/",
    type: "social",
    icon: FaTiktok,
  },
];
