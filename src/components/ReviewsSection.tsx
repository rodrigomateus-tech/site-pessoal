import { ArrowUpRight, Quote, Star } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { GOOGLE_REVIEWS, SITE, type GoogleReview } from "@/data/site";

interface ReviewsSectionProps {
  reviews?: readonly GoogleReview[];
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function ReviewsSection({ reviews = GOOGLE_REVIEWS }: ReviewsSectionProps) {
  if (reviews.length === 0) {
    return null;
  }

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  return (
    <section id="avaliacoes" className="scroll-mt-20 px-5 py-16 md:py-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1 text-primary" aria-label="Nota 5 no Google">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-4 fill-primary" aria-hidden="true" />
                ))}
              </div>
              <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                {averageRating.toFixed(1)} no Google · Avaliações verificadas
              </span>
            </div>
            <h2 className="mt-3 font-display text-4xl leading-none font-extrabold tracking-tight md:text-5xl">
              O que os clientes dizem
            </h2>
          </div>

          <a
            href={SITE.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-md border-2 border-edge bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-hard transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            Ver no Google <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-xl border-2 border-edge bg-card p-6 shadow-hard"
            >
              <div className="flex items-center justify-between gap-3">
                <div
                  className="flex items-center gap-1 text-primary"
                  aria-label={`${review.rating} de 5 estrelas`}
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`size-4 ${starIdx < review.rating ? "fill-primary" : "opacity-30"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <Quote className="size-5 text-primary/40" aria-hidden="true" />
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                “{review.text}”
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-md border border-edge bg-primary/15 font-mono text-xs font-bold text-primary">
                  {getInitials(review.author)}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold">{review.author}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">{review.meta}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
