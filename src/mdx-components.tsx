import type { MDXComponents } from 'mdx/types';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Allows customizing built-in components, e.g. to add styling.
    h1: ({ children }) => <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-6">{children}</h1>,
    h2: ({ children }) => <h2 className="text-2xl font-bold text-white uppercase tracking-tight mb-4 mt-8">{children}</h2>,
    p: ({ children }) => <p className="text-gray-400 leading-relaxed mb-4">{children}</p>,
    ul: ({ children }) => <ul className="list-disc pl-6 mb-4 space-y-2 text-gray-400">{children}</ul>,
    code: ({ children }) => <code className="bg-white/5 border border-white/10 px-1.5 py-0.5 rounded font-mono text-brand-400 text-sm">{children}</code>,
    pre: ({ children }) => <pre className="bg-black p-6 rounded-xl border border-white/10 overflow-x-auto mb-6 font-mono text-xs">{children}</pre>,
    ...components,
  };
}
