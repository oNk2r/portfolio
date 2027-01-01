"use client";

import GitHubActivity from "@/components/ui/github-activity";
import siteConfig from "@/config/site";

export default function GithubContribution() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="w-full max-w-2xl mx-auto py-5 overflow-hidden">
      <div className="border border-dashed border-neutral-300 dark:border-neutral-800 px-3 sm:px-5 py-4 bg-transparent">
        <GitHubActivity
          showMonths={true}
          showFooter={true}
          year={currentYear}
          username={siteConfig.githubUsername || "oNk2r"}
          accent={[
            "var(--heat-0)",
            "var(--heat-1)",
            "var(--heat-2)",
            "var(--heat-3)",
            "var(--heat-4)",
          ]}
          className="w-full"
        />
      </div>
    </section>
  );
}
