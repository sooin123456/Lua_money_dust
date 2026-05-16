import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("features/home/screens/home.tsx"),
  route("/robots.txt", "core/screens/robots.ts"),
  route("/sitemap.xml", "core/screens/sitemap.ts"),
] satisfies RouteConfig;
