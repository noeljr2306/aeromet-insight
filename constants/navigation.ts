import {
  LayoutDashboard,
  CloudRain,
  MapPinned,
  BarChart3,
  FileText,
  Settings,
} from "lucide-react";

export const navigation = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Observations",
    href: "/observations",
    icon: CloudRain,
  },
  {
    title: "Stations",
    href: "/stations",
    icon: MapPinned,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: FileText,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
  {
    title: "Operations",
    href: "/operations",
    icon: LayoutDashboard,
  },
  {
    title: "Weather Map",
    href: "/map",
    icon: MapPinned,
  },
];
