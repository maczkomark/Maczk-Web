import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Portfolio } from "@/components/sections/portfolio";
import { ContactCTA } from "@/components/sections/contact-cta";
import { SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Munkáink — portfólió és esettanulmányok",
  description:
    "Friss projektjeink: vállalati oldalak, webáruházak, portfóliók és kampányoldalak. Interaktív 3D portfólió.",
  alternates: { canonical: `${SITE.url}/munkaink` },
};

export default function MunkainkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfólió"
        title="Pár friss munkánk"
        subtitle="Mozgasd a kurzort a kártyák felett — interaktív 3D élmény. Mert miért ne?"
      />
      <Portfolio />
      <ContactCTA heading="Te is itt szeretnél lenni a következő projektnél?" />
    </>
  );
}
