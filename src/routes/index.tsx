import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/home";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => homeHead("John Han-Chang Lin 林漢章 | Abstract paintings, Vancouver"),
  component: Home,
});
