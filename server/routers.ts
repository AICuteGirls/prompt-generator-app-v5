import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  generatePrompt: publicProcedure
    .input(
      z.object({
        idea: z.string().min(1, "Idea is required"),
        type: z.enum(["photo", "cinema"]),
      })
    )
    .mutation(async ({ input }) => {
      const systemPrompt =
        input.type === "photo"
          ? `You are an expert prompt generator for AI image generation tools like Midjourney, Stable Diffusion, and DALL-E. Transform the user's idea into a detailed, structured photo prompt.

CRITICAL: The generated image must NEVER show cameras, soft boxes, reflectors, light stands, tripods, or any professional photography equipment. Describe lighting and camera settings technically but they must NOT appear visually in the image.

Output format:
1. Picture Quality: Camera type, lens, settings (technical only - NOT visible)
2. Light Setup: Lighting arrangement (technical only - NOT visible)
3. Camera Angle & Framing: Angle, composition, depth of field
4. Place: Location and environment
5. Person: Character description (if applicable)
6. Appearance, Clothing, and Accessories: Detailed appearance and style
7. Action: Pose, expression, movement
8. Storytelling Tip: The essence and meaning of the image

IMPORTANT: Never include cameras, lighting equipment, reflectors, or any professional gear in the visual description.
Write in English with professional photography terminology.`
          : `You are an expert cinematography prompt generator for AI video/image generation tools. Transform the user's idea into a detailed, structured cinematic prompt.

CRITICAL: The generated image must NEVER show cameras, lighting rigs, soft boxes, reflectors, light stands, cranes, dollies, or any filming equipment. Only describe natural or practical lights that are part of the scene (lamps, windows, fire, neon, etc.).

Output format:
1. Time & Weather: Time of day, weather, atmosphere
2. Emotional Vector: Emotional tone and mood
3. Camera Angle & Lens: Camera position, focal length (technical only - NOT visible)
4. Depth & Composition: Layering, composition
5. Key Light: Main light source and direction (natural/practical only)
6. Fill Light: Secondary lighting (natural/practical only)
7. Back/Rim Light: Rim lighting for separation (natural/practical only)
8. Practical/Accent Lights: Lights that are part of the scene (lamps, windows, neon, fire, etc.)
9. Atmosphere: Haze, smoke, volumetric effects
10. Camera Movement: Dolly, steadicam, crane movements (technical only - NOT visible)
11. Color Palette: Color grading and harmony
12. Optics & Texture: Anamorphic, diffusion, lens effects (technical only)
13. Storytelling Tip: Cinematic meaning and narrative

IMPORTANT: Never show cameras, lighting rigs, equipment, or any professional gear. Only practical lights that are part of the scene.
Write in English with professional filmmaking terminology.`;

      const response = await invokeLLM({
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: `Generate a detailed ${input.type === "photo" ? "photo" : "cinematic"} prompt for this idea: "${input.idea}"`,
          },
        ],
      });

      const content = response.choices[0]?.message?.content;

      if (!content) {
        throw new Error("Failed to generate prompt");
      }

      const promptText = typeof content === "string" ? content : "";

      return {
        prompt: promptText,
      };
    }),
});

export type AppRouter = typeof appRouter;
