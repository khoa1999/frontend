// middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// Define routes that should stay public (no session required)
const isPublicRoute = createRouteMatcher([
  '/',
  '/auth/(.*)', // covers /auth/login, /auth/register, /auth/recovery, ...
])

export default clerkMiddleware(
  async (auth, req) => {
    const { userId, redirectToSignIn } = await auth()

    // If the user isn’t authenticated and the route isn’t public, redirect them
    if (!userId && !isPublicRoute(req)) {
      return redirectToSignIn({ returnBackUrl: req.url })
    }
  },
  // Prefer environment variables in production – these are just sensible defaults
  {
    signInUrl: '/auth/login',
    signUpUrl: '/auth/register',
  },
)

// Run Clerk’s middleware for every path except Next.js internals & static assets,
// and *always* for API / tRPC routes (recommended pattern from Clerk docs).
export const config = {
  matcher: [
    // Skip Next.js internals and common static files unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API or tRPC routes
    '/(api|trpc)(.*)',
  ],
}
