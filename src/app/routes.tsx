import { Navigate, createBrowserRouter } from 'react-router'
import { AppLayout } from '@/app/Layout'
import { InfiniteScrollPage } from '@/features/infinite-scroll/InfiniteScrollPage'
import { LoadMorePage } from '@/features/load-more/LoadMorePage'
import { PaginationPage } from '@/features/pagination/PaginationPage'
import { PokemonDetailPage } from '@/features/pokemon-detail/PokemonDetailPage'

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
