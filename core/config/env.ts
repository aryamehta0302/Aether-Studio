import { z } from 'zod';

const environmentSchema = z.object({
	NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
	NEXT_PUBLIC_APP_NAME: z.string().default('Aether Studio'),
	NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
	DATABASE_URL: z.string().default(''),
	NEXTAUTH_URL: z.string().url().default('http://localhost:3000'),
	NEXTAUTH_SECRET: z.string().default(''),
	GOOGLE_CLIENT_ID: z.string().default(''),
	GOOGLE_CLIENT_SECRET: z.string().default(''),
	NEXT_PUBLIC_SUPABASE_URL: z.string().default(''),
	NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().default(''),
	SUPABASE_SERVICE_ROLE_KEY: z.string().default(''),
	GEMINI_API_KEY: z.string().default(''),
	LLAMA_API_KEY: z.string().default(''),
	PHI_API_KEY: z.string().default('')
});

export type Environment = z.infer<typeof environmentSchema>;

export function getEnvironment(): Environment {
	return environmentSchema.parse({
		NODE_ENV: process.env.NODE_ENV,
		NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
		NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
		DATABASE_URL: process.env.DATABASE_URL,
		NEXTAUTH_URL: process.env.NEXTAUTH_URL,
		NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
		GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
		GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
		NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
		NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
		SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
		GEMINI_API_KEY: process.env.GEMINI_API_KEY,
		LLAMA_API_KEY: process.env.LLAMA_API_KEY,
		PHI_API_KEY: process.env.PHI_API_KEY
	});
}

export const environment = getEnvironment();
