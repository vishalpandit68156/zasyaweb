import type { Metadata } from 'next';
import RoadmapEstimator from '@/components/RoadmapEstimator';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Project Roadmap Estimator — Build Your Software Roadmap',
  description: 'Select the modules you need and get a practical starting plan for your MVP, SaaS, AI workflow, automation, ecommerce, or website project. No signup needed.',
  alternates: { canonical: 'https://zasyasolutions.com/estimate/' },
};

export default function EstimatePage() {
  return (
    <>
      <PageHero
        eyebrow="Project Estimator"
        title="Estimate your first"
        accent="build milestone."
        sub="Get a practical starting range for budget and timeline based on your project type, stage, and required modules. Built for planning, not vanity pricing."
        breadcrumbs={[{ label: 'Estimate' }]}
      />
      <section className="section-sm">
        <RoadmapEstimator embedded />
      </section>
    </>
  );
}
