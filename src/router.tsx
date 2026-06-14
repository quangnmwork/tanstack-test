import { createRouteMask, createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

// Mask: khi navigate đến /photos/$photoId/modal
//       URL hiện trên thanh địa chỉ là /photos/$photoId
const photoModalMask = createRouteMask({
  routeTree,
  from: '/photos/$photoId/modal',
  to: '/photos/$photoId',
  params: true,
})

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    routeMasks: [photoModalMask],
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
