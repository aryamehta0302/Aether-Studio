import { z } from 'zod';

const featureFlagSchema = z.object({
  enableCommandPalette: z.boolean().default(true),
  enableThemeToggle: z.boolean().default(true),
  enableNotifications: z.boolean().default(true),
  enableExperimentalAi: z.boolean().default(false)
});

export type FeatureFlags = z.infer<typeof featureFlagSchema>;

export function getFeatureFlags(env: Record<string, string | undefined> = process.env): FeatureFlags {
  return featureFlagSchema.parse({
    enableCommandPalette: env.NEXT_PUBLIC_ENABLE_COMMAND_PALETTE !== 'false',
    enableThemeToggle: env.NEXT_PUBLIC_ENABLE_THEME_TOGGLE !== 'false',
    enableNotifications: env.NEXT_PUBLIC_ENABLE_NOTIFICATIONS !== 'false',
    enableExperimentalAi: env.NEXT_PUBLIC_ENABLE_EXPERIMENTAL_AI === 'true'
  });
}

export const featureFlags = getFeatureFlags();
