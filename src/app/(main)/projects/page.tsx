import { isMongoConfigured } from "@/config/db";
import MongoConfigurationNotice from "@/components/layout/MongoConfigurationNotice";
import type { Metadata } from "next";
import PageContainer from "@/components/layout/PageContainer";
import PageTitle from "@/components/layout/PageTitle";
import ProjectsCatalog from "@/components/projects/ProjectsCatalog";
import { getPortfolioEntries } from "@/lib/portfolio-content";

export const metadata: Metadata = { title: "Projects · Pankaj Suthar" };
export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const entries = await getPortfolioEntries(["project"]).catch((error) => {
    console.error("Could not load project entries", error);
    return [];
  });

  return (
    <PageContainer>
      <PageTitle title="Projects" />
      {!isMongoConfigured && <MongoConfigurationNotice />}
      {entries.length > 0 && (
        <section className="managed-projects" aria-labelledby="independent-projects">
          <h2 id="independent-projects">Building independently</h2>
          <ul>
            {entries.map((entry) => (
              <li key={String(entry._id)}>
                <h3>{entry.url ? <a href={entry.url}>{entry.title} <span aria-hidden="true">↗</span></a> : entry.title}</h3>
                <p>{entry.description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <ProjectsCatalog />
    </PageContainer>
  );
}
