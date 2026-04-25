import React from 'react';

const posts = [
  {
    title: 'How DevAgent Builds Full-Stack Apps Autonomously',
    excerpt: 'An inside look at our System 2 reasoning engine and how it orchestrates multiple specialized agents.',
    date: 'Feb 24, 2026',
    author: 'Engineering Team',
    category: 'Architecture'
  },
  {
    title: 'Solving the "CORS Bottleneck" in AI Coding',
    excerpt: 'How we taught our agent to automatically detect and fix cross-origin resource sharing issues.',
    date: 'Feb 20, 2026',
    author: 'AI Research',
    category: 'Product Updates'
  },
  {
    title: 'Why We Chose Daytona for Our Execution Layer',
    excerpt: 'Exploring the security and scalability benefits of isolated, ephemeral sandboxes.',
    date: 'Feb 15, 2026',
    author: 'Infrastructure',
    category: 'Engineering'
  }
];

export default function BlogPage() {
  return (
    <div className="bg-black py-24 sm:py-32 min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Platform Updates & Insights</h2>
          <p className="mt-2 text-lg leading-8 text-gray-400">The latest news from the frontier of autonomous software engineering.</p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="flex flex-col items-start bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-brand-500/50 transition-all">
              <div className="flex items-center gap-x-4 text-xs">
                <time className="text-gray-500">{post.date}</time>
                <span className="relative z-10 rounded-full bg-brand-500/10 px-3 py-1.5 font-medium text-brand-400">{post.category}</span>
              </div>
              <div className="group relative">
                <h3 className="mt-3 text-lg font-semibold leading-6 text-white group-hover:text-brand-400">
                  <a href="#">
                    <span className="absolute inset-0" />
                    {post.title}
                  </a>
                </h3>
                <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-400">{post.excerpt}</p>
              </div>
              <div className="mt-8 flex items-center gap-x-4 border-t border-white/5 pt-6 w-full">
                <div className="text-sm leading-6">
                  <p className="font-semibold text-white">{post.author}</p>
                  <p className="text-gray-500">Platform Core</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
