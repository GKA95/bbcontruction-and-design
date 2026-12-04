/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MotionConfig } from 'motion/react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ArchitecturalDesignPage } from './pages/ArchitecturalDesignPage';
import { ProjectsGalleryPage } from './pages/ProjectsGalleryPage';
import { OurApproachPage } from './pages/OurApproachPage';
import { DiasporaEnquiriesPage } from './pages/DiasporaEnquiriesPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { RequestQuotationPage } from './pages/RequestQuotationPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';

const PageSwitch: React.FC = () => {
  const { currentPath } = useRouter();

  switch (currentPath) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/services':
      return <ServicesPage />;
    case '/architectural-design':
      return <ArchitecturalDesignPage />;
    case '/projects-gallery':
      return <ProjectsGalleryPage />;
    case '/our-approach':
      return <OurApproachPage />;
    case '/diaspora-enquiries':
      return <DiasporaEnquiriesPage />;
    case '/resources':
      return <ResourcesPage />;
    case '/faq':
      return <FaqPage />;
    case '/contact':
      return <ContactPage />;
    case '/request-quotation':
      return <RequestQuotationPage />;
    case '/privacy-policy':
      return <PrivacyPolicyPage />;
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <Layout>
          <PageSwitch />
        </Layout>
      </RouterProvider>
    </MotionConfig>
  );
}
