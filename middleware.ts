import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, req) => {
    const { userId, redirectToSignIn } = await auth();

    if (isProtectedRoute(req) && !userId) {
        // If route is protected and user is not logged in → redirect
        return redirectToSignIn({ returnBackUrl: req.url });
    }

    // Continue normally if signed in or not a protected route
    return;
});

export const config = {
    matcher: [
        // Skip Next.js internals and static files
        "/((?!_next|.*\\..*).*)",
        // Always run for API routes
        "/(api|trpc)(.*)",
    ],
};
