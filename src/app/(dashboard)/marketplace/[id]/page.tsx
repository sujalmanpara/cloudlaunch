"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Calendar, Tag, ExternalLink, Clock } from "lucide-react";
import { SAMPLE_SKILLS, SAMPLE_REVIEWS } from "@/lib/marketplace-data";
import { RatingStars } from "@/components/marketplace/rating-stars";
import { SkillGrid } from "@/components/marketplace/skill-grid";
import { InstallModal } from "@/components/marketplace/install-modal";

export default function SkillDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [installOpen, setInstallOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");

  const skill = SAMPLE_SKILLS.find((s) => s.id === id);
  if (!skill) {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-400 text-lg">Skill not found</p>
        <Link href="/marketplace" className="text-purple-400 hover:underline text-sm mt-2 inline-block">
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const reviews = SAMPLE_REVIEWS[id] || [];
  const related = SAMPLE_SKILLS.filter((s) => s.category === skill.category && s.id !== skill.id).slice(0, 4);

  return (
    <div className="space-y-8">
      <Link href="/marketplace" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Marketplace
      </Link>

      {/* Hero */}
      <div className="bg-gradient-to-r from-purple-600/10 to-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="text-6xl w-20 h-20 bg-zinc-800 rounded-2xl flex items-center justify-center flex-shrink-0">
            {skill.icon}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-1">{skill.name}</h1>
            <p className="text-zinc-400 mb-3">by {skill.author}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400 mb-4">
              <div className="flex items-center gap-1.5">
                <RatingStars rating={skill.rating} size="sm" showValue />
                <span className="text-zinc-500">({skill.reviewCount})</span>
              </div>
              <span className="flex items-center gap-1"><Download className="h-3.5 w-3.5" /> {skill.downloads.toLocaleString()}</span>
              <span className="flex items-center gap-1"><Tag className="h-3.5 w-3.5" /> v{skill.version}</span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> Updated {skill.updatedAt}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setInstallOpen(true)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-white px-6 py-3 rounded-xl text-sm font-medium transition-all"
              >
                <Download className="h-4 w-4" />
                {skill.price === 0 ? "Install — Free" : `Install — $${skill.price}/mo`}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-3">Description</h2>
            <p className="text-zinc-400 leading-relaxed">{skill.longDescription}</p>
          </div>

          {/* Features */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-3">Features</h2>
            <ul className="space-y-2">
              {skill.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-zinc-400 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Reviews */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Reviews ({reviews.length})</h2>
            {reviews.length > 0 ? (
              <div className="space-y-4 mb-6">
                {reviews.map((r) => (
                  <div key={r.id} className="border-b border-zinc-800 pb-4 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center text-xs font-medium text-zinc-400">
                          {r.userName[0]}
                        </div>
                        <span className="text-sm font-medium text-white">{r.userName}</span>
                      </div>
                      <RatingStars rating={r.rating} size="sm" />
                    </div>
                    <p className="text-sm text-zinc-400">{r.comment}</p>
                    <p className="text-xs text-zinc-600 mt-1">{r.createdAt}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-500 mb-6">No reviews yet. Be the first!</p>
            )}

            {/* Write Review */}
            <div className="border-t border-zinc-800 pt-4">
              <h3 className="text-sm font-medium text-white mb-3">Write a Review</h3>
              <RatingStars rating={reviewRating} size="lg" interactive onChange={setReviewRating} />
              <textarea
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your experience..."
                className="w-full mt-3 p-3 bg-zinc-800/50 border border-zinc-700 rounded-lg text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500/50 resize-none h-20"
              />
              <button className="mt-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm rounded-lg transition-colors">
                Submit Review
              </button>
            </div>
          </div>

          {/* Changelog */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-3">Changelog</h2>
            <div className="space-y-4">
              {skill.changelog.map((entry, i) => (
                <div key={i} className="relative pl-6 border-l border-zinc-700">
                  <div className="absolute -left-1.5 top-0.5 w-3 h-3 rounded-full bg-purple-500" />
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-white">v{entry.version}</span>
                    <span className="text-xs text-zinc-500">{entry.date}</span>
                  </div>
                  <ul className="space-y-1">
                    {entry.changes.map((c, j) => (
                      <li key={j} className="text-sm text-zinc-400">• {c}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Info</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-zinc-500">Category</dt>
                <dd className="text-zinc-300 capitalize">{skill.category}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Version</dt>
                <dd className="text-zinc-300">{skill.version}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Downloads</dt>
                <dd className="text-zinc-300">{skill.downloads.toLocaleString()}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Price</dt>
                <dd className="text-zinc-300">{skill.price === 0 ? "Free" : `$${skill.price}/mo`}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-500">Published</dt>
                <dd className="text-zinc-300">{skill.createdAt}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {skill.tags.map((tag) => (
                <span key={tag} className="text-xs bg-zinc-800 text-zinc-400 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Skills */}
      {related.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Related Skills</h2>
          <SkillGrid skills={related} />
        </div>
      )}

      <InstallModal skill={skill} open={installOpen} onClose={() => setInstallOpen(false)} />
    </div>
  );
}
