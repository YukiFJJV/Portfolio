import { createBrowserRouter } from 'react-router';
import { HomePage } from '../pages/HomePage';
import { RouteErrorPage } from '../pages/RouteErrorPage';
import { Layout } from './Layout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'proyectos',
        lazy: async () => {
          const module = await import('../pages/ProjectsPage');
          return { Component: module.ProjectsPage };
        },
      },
      {
        path: 'titulos',
        lazy: async () => {
          const module = await import('../pages/TitlesPage');
          return { Component: module.TitlesPage };
        },
      },
      {
        path: 'titulos/:categoryId',
        lazy: async () => {
          const module = await import('../pages/TitleCategoryPage');
          return { Component: module.TitleCategoryPage };
        },
      },
      {
        path: '*',
        lazy: async () => {
          const module = await import('../pages/NotFoundPage');
          return { Component: module.NotFoundPage };
        },
      },
    ],
  },
]);
