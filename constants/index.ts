import {
  ClockIcon,
  CloudIcon,
  StarIcon,
  TableIcon,
  TrashIcon,
} from "lucide-react";

export const nav_links = [
  {
    label: "My Drive",
    icon: TableIcon,
    path: "/dashboard",
  },
  {
    label: "Starred",
    icon: StarIcon,
    path: "/dashboard/starred",
  },
  {
    label: "Recent",
    icon: ClockIcon,
    path: "/dashboard/recent",
  },
  {
    label: "Trash",
    icon: TrashIcon,
    path: "/dashboard/trash",
  },
  {
    label: "Storage",
    icon: CloudIcon,
    path: "/dashboard/storage",
  },
];
