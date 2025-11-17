# Contact App - htmx + Hono + Supabase

A modern contact management application built with htmx, Hono, and Supabase, deployed on Cloudflare Workers.

## Tech Stack

- **[htmx](https://htmx.org/)** - High power tools for HTML, enabling modern UX with server-side rendering
- **[Hono](https://hono.dev/)** - Ultrafast web framework for the Edges
- **[Supabase](https://supabase.com/)** - Open source Firebase alternative with PostgreSQL
- **[Cloudflare Workers](https://workers.cloudflare.com/)** - Serverless execution environment
- **[Hyperdrive](https://developers.cloudflare.com/hyperdrive/)** - Database connection pooling and caching for improved performance

## Features

- ✅ Full CRUD operations for contacts (Create, Read, Update, Delete)
- ✅ Server-side rendering with htmx for dynamic UI updates
- ✅ Serverless deployment on Cloudflare Workers
- ✅ Supabase PostgreSQL database with connection pooling
- ✅ Hyperdrive support for optimized database connections
- ✅ Benchmark tools to compare direct vs. Hyperdrive connections

## Architecture

```
┌─────────────┐      ┌──────────────────┐      ┌────────────────┐
│   Browser   │─────>│ Cloudflare       │─────>│   Supabase     │
│   (htmx)    │<─────│ Workers (Hono)   │<─────│   PostgreSQL   │
└─────────────┘      └──────────────────┘      └────────────────┘
                             │
                             ├─ Direct Connection
                             └─ Hyperdrive (Pooled + Cached)
```

## Getting Started

### Prerequisites

- Node.js 18+
- Cloudflare account
- Supabase account
- Wrangler CLI (`npm install -g wrangler`)

### Installation

```bash
npm install
```

### Configuration

1. Create a Supabase project and note your database credentials
2. Set up Hyperdrive in Cloudflare dashboard (optional but recommended)
3. Configure your `wrangler.toml` with the necessary bindings
4. Set up environment variables:

```bash
# .dev.vars (for local development)
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
DATABASE_URL=postgresql://user:password@host:5432/database
```

### Database Setup

Run the SQL migration to create the contacts table:

```sql
-- See schema.sql
```

### Development

```bash
npm run dev
```

### Deployment

```bash
npm run deploy
```

## Benchmarking

The app includes built-in benchmarking tools to compare:
- Direct Supabase connections
- Hyperdrive-accelerated connections

Access the benchmark dashboard at `/benchmark` to run performance tests.

## References

- [hono-htmx Example](https://github.com/yusukebe/hono-htmx)
- [Cloudflare Workers + Supabase Integration](https://developers.cloudflare.com/workers/databases/third-party-integrations/supabase/)
- [Cloudflare Hyperdrive Documentation](https://developers.cloudflare.com/hyperdrive/)
- [Original Contact App (htmx example)](https://github.com/bigskysoftware/contact-app)

## License

See [LICENSE](./LICENSE) file for details.
