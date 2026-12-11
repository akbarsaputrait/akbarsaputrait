import cors from "@elysiajs/cors";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import "dotenv/config";
import { Elysia } from "elysia";
import { createContext } from "./lib/context";
import { appRouter } from "./routers";

const app = new Elysia()
	.use(
		cors({
			origin: process.env.CORS_ORIGIN || "",
			methods: ["GET", "OPTIONS"],
		}),
	)
	.all("/trpc/*", async (context) => {
		const res = await fetchRequestHandler({
			endpoint: "/trpc",
			router: appRouter,
			req: context.request,
			createContext: () => createContext({ context }),
		});
		return res;
	})
	.get("/", () => "OK");

export default {
	async fetch(request: Request) {
		const resp = await new Elysia({ aot: false }).use(app).handle(request);
		return resp;
	},
};
