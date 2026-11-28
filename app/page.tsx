import { PublicSite } from "@/components/public-site";
import { getSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { content, projects } = await getSiteData();
  return <PublicSite content={content} projects={projects} />;
}
