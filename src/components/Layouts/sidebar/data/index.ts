import * as Icons from "../icons";
import { NavigationData } from "@/types/navigation";

export const NAV_DATA: NavigationData = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "RAN Configuration",
        url: "/ran-config",
        icon: Icons.HomeIcon,
        items: [],
      },
      {
        title: "Shared: gNB + 5G Core",
        url: "/sharedCore",
        icon: Icons.Calendar,
        items: [],
      },
      {
        title: "UERANSIM + 5G Core",
        url: "/ueransim",
        icon: Icons.User,
        items: [],
      },
      {
        title: "RFSIM + 5G Core",
        url: "/rfsim",
        icon: Icons.User,
        items: [],
      },
      {
        title: "Network Slicing",
        url: "/network-slicing",
        icon: Icons.NetworkIcon,
        items: [],
      },
    ],
  },
];
