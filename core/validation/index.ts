import { z, type ZodTypeAny } from 'zod';

export function validateWithSchema<TSchema extends ZodTypeAny>(schema: TSchema, input: unknown) {
	const result = schema.safeParse(input);
	if (!result.success) {
		return { success: false as const, errors: result.error.flatten() };
	}
	return { success: true as const, data: result.data as z.infer<TSchema> };
}
