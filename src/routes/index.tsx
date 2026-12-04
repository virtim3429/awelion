import { createFileRoute } from "@tanstack/react-router";
import { AwelionHomePage } from "@/components/awelion-home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AwelionTech | Custom Software, AI Automation & ERP Development Company" },
      {
        name: "description",
        content:
          "AwelionTech is a technology and digital transformation partner building custom software, AI automation, ERP/CRM and cloud solutions for growing businesses worldwide.",
      },
      {
        property: "og:title",
        content: "AwelionTech | Custom Software, AI Automation & ERP Development Company",
      },
      {
        property: "og:description",
        content:
          "AwelionTech is a technology and digital transformation partner building custom software, AI automation, ERP/CRM and cloud solutions for growing businesses worldwide.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <AwelionHomePage />;
}
