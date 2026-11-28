import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createContactMessage, listContactMessages } from "./db";
import {
  clearAdminSession,
  hasAdminSession,
  isAdminPasswordValid,
  setAdminSession,
} from "./adminAuth";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

const adminSessionProcedure = publicProcedure.use(({ ctx, next }) => {
  if (!hasAdminSession(ctx.req)) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: "Admin login required" });
  }

  return next();
});

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().trim().min(1).max(120),
          email: z.string().trim().email().max(320),
          message: z.string().trim().min(1).max(5000),
        })
      )
      .mutation(async ({ input }) => {
        await createContactMessage(input);
        return { success: true } as const;
      }),
  }),
  admin: router({
    login: publicProcedure
      .input(z.object({ password: z.string().min(1) }))
      .mutation(({ input, ctx }) => {
        if (!isAdminPasswordValid(input.password)) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Mot de passe incorrect",
          });
        }

        setAdminSession(ctx.res, ctx.req);
        return { success: true } as const;
      }),
    me: adminSessionProcedure.query(() => ({ authenticated: true })),
    messages: adminSessionProcedure.query(() => listContactMessages()),
    logout: publicProcedure.mutation(({ ctx }) => {
      clearAdminSession(ctx.res, ctx.req);
      return { success: true } as const;
    }),
  }),
});

export type AppRouter = typeof appRouter;
