import { useState } from 'react';
import { Star, ThumbsUp, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label, TextArea } from '@/components/ui/Input';
import { reviews as allReviews } from '@/data/reviews';
import { cn } from '@/lib/utils';

interface ReviewsSectionProps {
  targetId: string;
  title?: string;
}

export function ReviewsSection({ targetId, title = 'Reviews' }: ReviewsSectionProps) {
  const reviews = allReviews.filter((r) => r.targetId === targetId);
  const [writing, setWriting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(5);

  const count = reviews.length;
  const avg = count
    ? Number((reviews.reduce((s, r) => s + r.rating, 0) / count).toFixed(1))
    : 0;

  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const matched = reviews.filter((r) => r.rating === stars).length;
    return {
      stars,
      pct: count ? (matched / count) * 100 : 0,
      n: matched,
    };
  });

  return (
    <section className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 sm:p-8">
      <div className="flex items-end justify-between gap-4 mb-6">
        <h2 className="text-2xl font-extrabold text-gray-900">{title}</h2>
        {!writing && !submitted && (
          <Button variant="outline" onClick={() => setWriting(true)}>
            Write a review
          </Button>
        )}
      </div>

      <div className="grid sm:grid-cols-[200px_1fr] gap-6 sm:gap-10 pb-6 border-b border-gray-100 mb-6">
        <div className="text-center sm:text-left">
          <p className="text-5xl font-extrabold text-gray-900 mb-1">{avg || '—'}</p>
          <div className="flex gap-0.5 justify-center sm:justify-start text-amber-500 mb-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  'w-4 h-4',
                  i < Math.round(avg) ? 'fill-current' : 'text-gray-200',
                )}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600">{count} reviews</p>
        </div>
        <div className="space-y-1.5">
          {breakdown.map((b) => (
            <div key={b.stars} className="flex items-center gap-3 text-sm">
              <span className="w-6 text-gray-600">{b.stars}★</span>
              <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all"
                  style={{ width: `${b.pct}%` }}
                />
              </div>
              <span className="w-6 text-right text-xs text-gray-500">{b.n}</span>
            </div>
          ))}
        </div>
      </div>

      {writing && !submitted && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
            setWriting(false);
          }}
          className="bg-brand-50/50 border border-brand-100 rounded-2xl p-5 mb-6"
        >
          <h3 className="font-display font-semibold mb-4">Share your experience</h3>
          <div className="mb-4">
            <Label>Your rating</Label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setRating(s)}
                  aria-label={`${s} stars`}
                >
                  <Star
                    className={cn(
                      'w-7 h-7 transition-colors',
                      s <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300',
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="mb-3">
            <Label htmlFor="rv-title">Title</Label>
            <Input id="rv-title" required placeholder="A short headline" />
          </div>
          <div className="mb-4">
            <Label htmlFor="rv-body">Review</Label>
            <TextArea id="rv-body" required placeholder="Tell others about your experience…" />
          </div>
          <div className="flex gap-2">
            <Button type="submit">Submit review</Button>
            <Button type="button" variant="ghost" onClick={() => setWriting(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      {submitted && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 mb-6 text-sm text-emerald-700 font-medium">
          🎉 Thanks for your review! It will appear once moderated.
        </div>
      )}

      {count === 0 ? (
        <p className="text-sm text-gray-500 py-6 text-center">
          No reviews yet — be the first to share your experience.
        </p>
      ) : (
        <ul className="space-y-5">
          {reviews.map((r) => (
            <li key={r.id} className="pb-5 border-b border-gray-100 last:border-0 last:pb-0">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold">
                  {r.author.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">
                    {r.author}
                    {r.verified && (
                      <span className="ml-2 inline-flex items-center gap-1 text-xs text-emerald-600 font-medium">
                        <ShieldCheck className="w-3 h-3" /> Verified buyer
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-500">{r.date}</p>
                </div>
                <div className="flex gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-3.5 h-3.5',
                        i < r.rating ? 'fill-current' : 'text-gray-200',
                      )}
                    />
                  ))}
                </div>
              </div>
              <h4 className="font-semibold mb-1">{r.title}</h4>
              <p className="text-sm text-gray-700 leading-relaxed mb-2">{r.body}</p>
              <button className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-brand-600">
                <ThumbsUp className="w-3.5 h-3.5" /> Helpful ({r.helpful})
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
