import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { HomePage } from '../pages/HomePage';
import { SolutionsPage } from '../pages/SolutionsPage';
import { IntegrationsPage } from '../pages/IntegrationsPage';
import { PricingPage } from '../pages/PricingPage';
import { DocsPage } from '../pages/DocsPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ROUTES } from './routes.config';

export function AppRoutes() {
  return (
    <MainLayout>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.SOLUTIONS} element={<SolutionsPage />} />
        <Route path={ROUTES.INTEGRATIONS} element={<IntegrationsPage />} />
        <Route path={ROUTES.PRICING} element={<PricingPage />} />
        <Route path={ROUTES.DOCS} element={<DocsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </MainLayout>
  );
}
