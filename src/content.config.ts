import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const research = defineCollection({
    loader: glob({
        base: "./src/content/research",
        pattern: "**/*.yaml",
    }),

    schema: z.object({
        title: z.string(),
        author: z.string(),
        date: z.string(),
        pdf: z.string(),
    }),
});

// Nueva Colección Teaching
const teaching = defineCollection({
    loader: glob({
        base: "./src/content/teaching", 
        pattern: "**/*.yaml",          
    }),
    schema: z.object({
        title: z.string(),
        author: z.string(),
        date: z.string(),
        pdf: z.string(),
    }),
});

const profile = defineCollection({
    loader: glob({
        base: "./src/content/about/",
        pattern: "**/*.md"
    }),
    schema: z.object({
        email: z.string(),
        name: z.string(),
        orcid: z.string(),
        cv: z.string()
    })
});

export const collections = {
    research,
    teaching,
    profile
};