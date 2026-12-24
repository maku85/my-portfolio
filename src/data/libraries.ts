export interface Library {
  name: string;
  installCommand: string;
  description: string;
  link: string;
}

export const libraries: Library[] = [
  {
    name: "orvaxis",
    installCommand: "npm install orvaxis",
    description:
      "Structured, observable and testable execution runtime for Node.js APIs: routing, policies, middleware, typed contracts and tracing, with Express and Fastify adapters.",
    link: "https://github.com/maku85/orvaxis",
  },
  {
    name: "mongoose-lens",
    installCommand: "npm install mongoose-lens",
    description:
      "Slow query interceptor and index advisor for Mongoose 8+. Automatically runs explain() on slow queries, detects COLLSCAN/SORT stages, and suggests optimal indexes following the ESR rule.",
    link: "https://github.com/maku85/mongoose-lens",
  },
  {
    name: "mongoose-currency-convert",
    installCommand: "npm install mongoose-currency-convert",
    description:
      "Mongoose 7/8/9 plugin that converts currency amounts on save and update, with pluggable exchange-rate providers, caching and stale-value protection.",
    link: "https://github.com/maku85/mongoose-currency-convert",
  },
  {
    name: "mongoose-currency-convert-ecb",
    installCommand: "npm install mongoose-currency-convert-ecb",
    description: "ECB currency rate provider for mongoose-currency-convert.",
    link: "https://github.com/maku85/mongoose-currency-convert-ecb",
  },
  {
    name: "mongoose-atomic-counter",
    installCommand: "npm install mongoose-atomic-counter",
    description:
      "Mongoose 8/9 plugin for atomic auto-increment and sequence fields: scoped counters, yearly/monthly/daily reset, formatted numbers, insertMany and transactions.",
    link: "https://github.com/maku85/mongoose-atomic-counter",
  },
  {
    name: "mongoose-mpath",
    installCommand: "npm install mongoose-mpath",
    description:
      "Mongoose plugin for tree hierarchy using the materialized path pattern. Created by Viktor Persson in 2017, maintained by me since 2026.",
    link: "https://github.com/maku85/mongoose-mpath",
  },
  {
    name: "awilix-graph",
    installCommand: "npm install awilix-graph",
    description:
      "CLI and library to inspect an Awilix DI container and generate visual dependency graphs (Mermaid, DOT, JSON, HTML).",
    link: "https://github.com/maku85/awilix-graph",
  },
  {
    name: "stripe-test-utils",
    installCommand: "npm install stripe-test-utils",
    description:
      "Type-checked Stripe webhook event fixtures and lifecycle scenarios (subscriptions, invoices, payments), plus signed payloads, for testing webhook handlers.",
    link: "https://github.com/maku85/stripe-test-utils",
  },
];
