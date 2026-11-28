import "server-only";
import { prisma } from "./prisma";
import { DEFAULT_CONTENT, type PortfolioProject, type SiteContent } from "./site-copy";

export async function getSiteData(): Promise<{
  content: SiteContent;
  projects: PortfolioProject[];
}> {
  try {
    const [rows, dbProjects] = await Promise.all([
      prisma.content.findMany(),
      prisma.project.findMany({
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      }),
    ]);

    const content: SiteContent = { ...DEFAULT_CONTENT };
    for (const row of rows) {
      if (Object.hasOwn(content, row.key)) {
        const previousDefaults: Record<string, string> = {
          brandName: "techpromts",
          contactEmail: "hello@techpromts.com",
          footerTagline: "Designed & engineered by techpromts.",
        };
        content[row.key as keyof SiteContent] = previousDefaults[row.key] === row.value
          ? DEFAULT_CONTENT[row.key as keyof SiteContent]
          : row.value;
      }
    }

    const projects: PortfolioProject[] = dbProjects.map((project) => ({
      id: project.id,
      name: project.name,
      url: project.url,
      description: project.description,
      imageUrl: project.imageUrl,
      sortOrder: project.sortOrder,
      category: project.category === "own" ? "own" : "client",
    }));

    return { content, projects };
  } catch (error) {
    console.error("Falling back to default site data:", error);
    return { content: { ...DEFAULT_CONTENT }, projects: [] };
  }
}
