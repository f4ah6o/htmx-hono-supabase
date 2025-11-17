import type { FC } from 'hono/jsx';
import type { BenchmarkResult } from '../types';
import { Layout } from './layout';

interface BenchmarkPageProps {
  hyperdriveAvailable: boolean;
}

export const BenchmarkPage: FC<BenchmarkPageProps> = ({ hyperdriveAvailable }) => {
  return (
    <Layout title="Benchmark - Contact App">
      <h1>Database Connection Benchmark</h1>
      <p class="subtitle">Compare direct Supabase connections vs. Hyperdrive-accelerated connections</p>

      {!hyperdriveAvailable && (
        <div style="background: #fff3cd; padding: 15px; border-radius: 4px; margin-bottom: 20px; border-left: 4px solid #ffc107;">
          <strong>Note:</strong> Hyperdrive is not configured. Only direct connection benchmarks are available.
          To enable Hyperdrive, configure it in your Cloudflare dashboard and update wrangler.toml.
        </div>
      )}

      <div style="margin-bottom: 20px;">
        <button
          class="btn btn-primary"
          hx-post="/benchmark/run"
          hx-target="#benchmark-results"
          hx-indicator="#benchmark-indicator"
        >
          Run Benchmark
        </button>
        <a href="/" class="btn btn-secondary" style="margin-left: 10px;">Back to Contacts</a>
        <span id="benchmark-indicator" class="htmx-indicator loading" style="margin-left: 15px;">
          Running benchmarks...
        </span>
      </div>

      <div id="benchmark-results">
        <p style="color: #7f8c8d;">Click "Run Benchmark" to start performance testing.</p>
      </div>
    </Layout>
  );
};

interface BenchmarkResultsProps {
  results: BenchmarkResult[];
  averages: {
    direct: number;
    hyperdrive?: number;
  };
}

export const BenchmarkResults: FC<BenchmarkResultsProps> = ({ results, averages }) => {
  const directResults = results.filter(r => r.method === 'direct');
  const hyperdriveResults = results.filter(r => r.method === 'hyperdrive');

  const improvement = averages.hyperdrive
    ? ((averages.direct - averages.hyperdrive) / averages.direct * 100).toFixed(1)
    : null;

  return (
    <div>
      <h2 style="margin-top: 20px;">Benchmark Results</h2>

      <div class="stats" style="margin-top: 20px; display: block;">
        <h3 style="margin-bottom: 10px;">Summary</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
          <div>
            <strong>Direct Connection:</strong><br/>
            Average: {averages.direct.toFixed(2)}ms
          </div>
          {averages.hyperdrive && (
            <>
              <div>
                <strong>Hyperdrive Connection:</strong><br/>
                Average: {averages.hyperdrive.toFixed(2)}ms
              </div>
              <div style={`color: ${parseFloat(improvement!) > 0 ? '#2ecc71' : '#e74c3c'}`}>
                <strong>Performance:</strong><br/>
                {parseFloat(improvement!) > 0 ? `${improvement}% faster` : `${Math.abs(parseFloat(improvement!))}% slower`} with Hyperdrive
              </div>
            </>
          )}
        </div>
      </div>

      <h3 style="margin-top: 30px;">Detailed Results</h3>

      <table style="margin-top: 15px;">
        <thead>
          <tr>
            <th>Method</th>
            <th>Operation</th>
            <th>Duration (ms)</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result, idx) => (
            <tr>
              <td>
                <span style={`padding: 3px 8px; border-radius: 3px; font-size: 12px; background: ${result.method === 'direct' ? '#3498db' : '#2ecc71'}; color: white;`}>
                  {result.method.toUpperCase()}
                </span>
              </td>
              <td>{result.operation}</td>
              <td>{result.duration.toFixed(2)}</td>
              <td>
                {result.success ? (
                  <span style="color: #2ecc71;">✓ Success</span>
                ) : (
                  <span style="color: #e74c3c;">✗ Failed: {result.error}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style="margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 4px;">
        <h4>About the Benchmark</h4>
        <p style="margin-top: 10px; font-size: 14px; color: #555;">
          This benchmark tests various database operations (SELECT, COUNT, INSERT, UPDATE, DELETE)
          using both direct connections and Hyperdrive-accelerated connections. Hyperdrive provides
          connection pooling and query caching, which can significantly improve performance,
          especially for read-heavy workloads.
        </p>
        {!hyperdriveResults.length && (
          <p style="margin-top: 10px; font-size: 14px; color: #e74c3c;">
            Hyperdrive is not configured. Configure it to see comparison results.
          </p>
        )}
      </div>
    </div>
  );
};
