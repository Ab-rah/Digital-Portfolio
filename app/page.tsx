import PortfolioClient from "@/components/site/PortfolioClient";
import { readProjects } from "@/lib/projects";

// Always read the projects file fresh — admin edits should show up on the
// next page load without a rebuild or redeploy.
export const dynamic = "force-dynamic";

export default function Home() {
  const projects = readProjects();
  return <PortfolioClient projects={projects} />;
}
