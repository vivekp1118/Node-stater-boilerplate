import express, { Router } from "express";
import type { Router as ExpressRouter } from "express";
import institutionRoutes from "../modules/institution/institution.routes";

// Uncomment and ensure these are valid TypeScript modules
// import userRoutes from "../src/services/user/user.routes";
// import blogRoutes from "../src/services/blog/blog.routes";

const router: Router = express.Router();

interface RouteDefinition {
    path: string;
    route: ExpressRouter;
}

// If `userRoutes` and `blogRoutes` are Express routers, type will match
const defaultRoutes: RouteDefinition[] = [
    {
        path: "/institutions",
        route: institutionRoutes,
    },
];

defaultRoutes.forEach(({ path, route }: RouteDefinition) => {
    router.use(path, route);
});

export default router;