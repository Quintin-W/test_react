import { createBrowserRouter } from 'react-router-dom';
import { App } from './App';
import { ComponentsPage } from '../pages/ComponentsPage';
import { DataPlaygroundPage } from '../pages/DataPlaygroundPage';
import { HomePage } from '../pages/HomePage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'components',
        element: <ComponentsPage />,
      },
      {
        path: 'data-playground',
        element: <DataPlaygroundPage />,
      },
    ],
  },
]);
