import type { NextPage } from 'next';

import { CtaSection } from '@/components/cta-section';
import { Hero } from '@/components/hero';
import { ModulesSection } from '@/components/modules-section';
import { PageFooter } from '@/components/page-footer';
import { PageHeader } from '@/components/page-header';
import { PrinciplesSection } from '@/components/principles-section';
import { Seo } from '@/components/seo';
import { WalkthroughSection } from '@/components/walkthrough-section';

const Home: NextPage = () => {
  return (
    <>
      <Seo />
      <PageHeader />
      <main>
        <Hero />
        <ModulesSection />
        <PrinciplesSection />
        <WalkthroughSection />
        <CtaSection />
      </main>
      <PageFooter />
    </>
  );
};

export default Home;
