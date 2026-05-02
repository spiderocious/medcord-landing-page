import type { GetStaticProps, NextPage } from 'next';

import { CtaSection } from '@/components/cta-section';
import { Hero } from '@/components/hero';
import { ModulesSection } from '@/components/modules-section';
import { PageFooter } from '@/components/page-footer';
import { PageHeader } from '@/components/page-header';
import { PrinciplesSection } from '@/components/principles-section';
import { Seo } from '@/components/seo';

interface HomeProps {
  /** Build timestamp surfaced via getStaticProps so the year in the footer
   * stays correct even when SSR is bypassed by edge caching. */
  builtAt: string;
}

const Home: NextPage<HomeProps> = () => {
  return (
    <>
      <Seo />
      <PageHeader />
      <main>
        <Hero />
        <ModulesSection />
        <PrinciplesSection />
        <CtaSection />
      </main>
      <PageFooter />
    </>
  );
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  return {
    props: {
      builtAt: new Date().toISOString(),
    },
  };
};

export default Home;
