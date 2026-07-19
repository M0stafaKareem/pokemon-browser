import { Navigate, createBrowserRouter } from 'react-router'
import { AppLayout } from '../components/Layout'
import { PaginationPage } from '../pages/PaginationPage'
import { LoadMorePage } from '../pages/LoadMorePage'
import { InfiniteScrollPage } from '../pages/InfiniteScrollPage'
import { PokemonDetailPage } from '../pages/PokemonDetailPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      { index: true, element: <Navigate to="/pagination" replace /> },
      { path: 'pagination', Component: PaginationPage },
      { path: 'load-more', Component: LoadMorePage },
      { path: 'infinite-scroll', Component: InfiniteScrollPage },
      { path: 'pokemon/:id', Component: PokemonDetailPage },
      { path: '*', element: <Navigate to="/pagination" replace /> },
    ],
  },
])
