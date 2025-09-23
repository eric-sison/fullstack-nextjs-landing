import Nextjs from "@/components/svg/Nextjs";
import TailwindCSS from "@/components/svg/Tailwind";
import Shadcnui from "@/components/svg/Shadcn";
import Hono from "@/components/svg/Hono";
import DrizzleORM from "@/components/svg/Drizzle";
import PostgreSQL from "@/components/svg/Postgres";
import Vitest from "@/components/svg/Vitest";
import Playwright from "@/components/svg/Playwright";
import Docker from "@/components/svg/Docker";
import GitHub from "@/components/svg/Github";
import Link from "next/link";
import { DotBackground } from "@/components/DotBackground";

export default function Home() {
  return (
    <DotBackground>
      <div className="flex flex-col justify-center pt-20">
        {/* Hero Section */}
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-primary mb-6 text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
              A Production-Ready Next.js Boilerplate - this is a test
            </h1>
            <p className="text-muted-foreground mx-auto mb-8 max-w-2xl text-lg text-pretty sm:text-xl">
              A modern, fully-configured, and minimal Next.js starter template.
              Skip the setup and start building immediately!
            </p>

            <Link
              href="https://github.com/eric-sison/nextjs-boilerplate"
              target="__blank"
              className="bg-primary text-primary-foreground rounded-md px-4 py-2 font-semibold"
            >
              Get Started!
            </Link>
          </div>
        </section>

        {/* Built using label */}
        <section className="mb-6 flex items-center justify-center px-4">
          <h3 className="text-muted-foreground text-base sm:text-lg">
            Built using:
          </h3>
        </section>

        {/* Tech icons */}
        <section className="px-4 sm:px-8 md:px-16 lg:px-24">
          <ul className="grid grid-cols-3 justify-items-center gap-6 sm:grid-cols-4 md:grid-cols-5 lg:flex lg:flex-wrap lg:justify-center lg:gap-10">
            <li title="Next.js">
              <Nextjs className="size-10 sm:size-12" />
            </li>
            <li title="Tailwind CSS">
              <TailwindCSS className="size-10 sm:size-12" />
            </li>
            <li title="Shadcn UI">
              <Shadcnui className="size-10 invert sm:size-12 dark:invert-0" />
            </li>
            <li title="Hono.js">
              <Hono className="size-10 sm:size-12" />
            </li>
            <li title="Drizzle ORM">
              <DrizzleORM className="size-10 sm:size-12" />
            </li>
            <li title="Postgresql">
              <PostgreSQL className="size-10 sm:size-12" />
            </li>
            <li title="Vitest">
              <Vitest className="size-10 sm:size-12" />
            </li>
            <li title="Playwright">
              <Playwright className="size-10 sm:size-12" />
            </li>
            <li title="Docker">
              <Docker className="size-10 sm:size-12" />
            </li>
          </ul>
        </section>

        <footer className="fixed bottom-0 flex w-full justify-center py-7">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} —
            <Link
              title="Linkedin profile"
              target="__blank"
              href="https://www.linkedin.com/in/eric-sison-5b1235303/"
              className="hover:underline underline-offset-2 no-underline"
            >
              Eric C. Sison
            </Link>
          </p>
        </footer>
      </div>
    </DotBackground>
  );
}
