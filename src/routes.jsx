import Layout from './Layout'
import HomePage from './pages/HomePage'
import BlogIndex from './pages/BlogIndex'
import BlogPost from './pages/BlogPost'
import NotFound from './pages/NotFound'
import { posts, categories } from './lib/blog'

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'blog', element: <BlogIndex /> },
      {
        path: 'blog/category/:category',
        element: <BlogIndex />,
        getStaticPaths: () => categories.map((c) => `blog/category/${c.slug}`),
      },
      {
        path: 'blog/:slug',
        element: <BlogPost />,
        getStaticPaths: () => posts.map((p) => `blog/${p.slug}`),
      },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
