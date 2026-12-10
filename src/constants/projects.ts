export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  status?: string;
}

export const projects: Project[] = [
  {
    id: "delivery-map",
    title: "Delivery map",
    description:
      "A module of a restaurant management app: one panel for staff and couriers, with orders on a map, courier self-assignment and delivery history.",
    stack: ["React.js", "TypeScript", "Next.js", "PostgreSQL", "Prisma", "Leaflet"],
    status: "in progress",
  },
  {
    id: "vehicle-stop-tracking",
    title: "Vehicle stop tracking",
    description:
      "Detects vehicles in road footage, tracks each one across frames and logs when it stops inside a chosen area.",
    stack: ["Python", "OpenCV", "YOLOv8", "DeepSORT"],
    status: "thesis",
  },
];
