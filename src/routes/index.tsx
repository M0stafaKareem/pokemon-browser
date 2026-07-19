import { Navigate, createBrowserRouter } from 'react-router'
import { AppLayout } from '../components/Layout'
import { PaginationPage } from '../pages/PaginationPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      { index: true, element: <Navigate to="/pagination" replace /> },
      { path: 'pagination', Component: PaginationPage },
      { path: '*', element: <Navigate to="/pagination" replace /> },
    ],
  },
])
