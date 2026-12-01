import { defineCollection} from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod"

const projects = defineCollection({
    loader: glob({pattern: "**/*.{md,mdx}", base: "./src/content/projects"}),
    schema: ({image}) => 
        z.object({
            title: z.string(),
            summmary: z.string(),
            date: z.coerce.date(),
            stack: z.array(z.string()),
            status: z.enum(["done", "in-progress", "archived"]).default("done"),
            image: image().optional(),
            imageAlt: z.string().optional(),
            repo: z.url().optional(),
            demo: z.url().optional(),
            featured: z.boolean().default(false),
            draft: z.boolean().default(false),
        }),
});

export const collections = {projects}