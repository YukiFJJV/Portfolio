import { createBrowserRouter } from 'react-router';
import { Layout } from './Layout';
import { HomePage } from '@/features/profile';
import { NotFoundPage } from '@/features/not-found';
import { ProjectDetailPage, ProjectsPage } from '@/features/projects';
import { TitleCategoryPage, TitlesPage } from '@/features/titles';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'proyectos', element: <ProjectsPage /> },
      { path: 'proyectos/:projectId', element: <ProjectDetailPage /> },
      { path: 'titulos', element: <TitlesPage /> },
      { path: 'titulos/:categoryId', element: <TitleCategoryPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
