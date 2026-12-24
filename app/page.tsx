import { CaiLogo } from "@/components/cai-logo"
import { Generator } from "@/components/generator/generator"

const REPO_URL = "https://github.com/canadian-ai/og-image-generator"

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export default function Page() {
  return (
    <div className="min-h-dvh">
      <header className="border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <CaiLogo className="size-7" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold leading-tight">OG Image Generator</span>
              <span className="text-xs leading-tight text-muted-foreground">Canadian AI brand tools</span>
            </div>
          </div>
          <nav aria-label="Related tools" className="flex items-center gap-4 text-sm text-muted-foreground">
            <a className="hover:text-foreground" href="https://github.com/canadian-ai/favicon-generator">
              Favicon Generator
            </a>
            <a
              className="inline-flex items-center gap-1.5 hover:text-foreground"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the source code on GitHub"
            >
              <GitHubMark className="size-4" />
              <span>GitHub</span>
            </a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
        <div className="mb-8 flex max-w-2xl flex-col gap-3">
          <h1 className="font-serif text-4xl font-bold leading-tight text-balance md:text-5xl">
            Social cards, rendered and reviewed before they ship.
          </h1>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Pick a preset, write the copy, choose a font and logo, and Takumi renders a 1200×630 PNG right in your browser. Connect a GitHub
            token to commit it to a branch, check exactly what will land, then open the pull request.
          </p>
        </div>
        <Generator />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-8">
          <span>
            Open source from Canadian AI.{" "}
            <a
              className="underline underline-offset-4 hover:text-foreground"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View the code on GitHub
            </a>
          </span>
          <a className="hover:text-foreground" href="https://canadian-ai.ca" target="_blank" rel="noopener noreferrer">
            Canadian AI
          </a>
        </div>
      </footer>
    </div>
  )
}
