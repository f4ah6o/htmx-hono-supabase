import type { Sql } from 'postgres';
import type { BenchmarkResult } from '../types';

/**
 * Benchmark service to compare database connection performance
 */
export class BenchmarkService {
  /**
   * Run a single benchmark operation
   */
  private async runOperation(
    sql: Sql,
    operation: string,
    method: 'direct' | 'hyperdrive'
  ): Promise<BenchmarkResult> {
    const start = performance.now();

    try {
      switch (operation) {
        case 'SELECT all contacts':
          await sql`SELECT * FROM contacts`;
          break;

        case 'COUNT contacts':
          await sql`SELECT COUNT(*) FROM contacts`;
          break;

        case 'SELECT with WHERE':
          await sql`SELECT * FROM contacts WHERE id > 0 LIMIT 10`;
          break;

        case 'INSERT test contact':
          const email = `benchmark-${Date.now()}@example.com`;
          await sql`
            INSERT INTO contacts (first_name, last_name, email)
            VALUES ('Benchmark', 'Test', ${email})
          `;
          break;

        case 'UPDATE test contact':
          await sql`
            UPDATE contacts
            SET phone = '555-BENCH'
            WHERE email LIKE 'benchmark-%@example.com'
          `;
          break;

        case 'DELETE test contact':
          await sql`
            DELETE FROM contacts
            WHERE email LIKE 'benchmark-%@example.com'
          `;
          break;

        default:
          throw new Error(`Unknown operation: ${operation}`);
      }

      const duration = performance.now() - start;

      return {
        method,
        operation,
        duration,
        success: true,
      };
    } catch (error) {
      const duration = performance.now() - start;

      return {
        method,
        operation,
        duration,
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  /**
   * Run full benchmark suite
   */
  async runBenchmark(
    directSql: Sql,
    hyperdriveSql?: Sql
  ): Promise<BenchmarkResult[]> {
    const operations = [
      'SELECT all contacts',
      'COUNT contacts',
      'SELECT with WHERE',
      'INSERT test contact',
      'UPDATE test contact',
      'DELETE test contact',
    ];

    const results: BenchmarkResult[] = [];

    // Run direct connection benchmarks
    for (const operation of operations) {
      const result = await this.runOperation(directSql, operation, 'direct');
      results.push(result);
    }

    // Run hyperdrive connection benchmarks if available
    if (hyperdriveSql) {
      for (const operation of operations) {
        const result = await this.runOperation(hyperdriveSql, operation, 'hyperdrive');
        results.push(result);
      }
    }

    return results;
  }

  /**
   * Calculate average duration for each method
   */
  calculateAverages(results: BenchmarkResult[]): {
    direct: number;
    hyperdrive?: number;
  } {
    const directResults = results.filter(r => r.method === 'direct' && r.success);
    const hyperdriveResults = results.filter(r => r.method === 'hyperdrive' && r.success);

    const directAvg = directResults.reduce((sum, r) => sum + r.duration, 0) / directResults.length;
    const hyperdriveAvg = hyperdriveResults.length > 0
      ? hyperdriveResults.reduce((sum, r) => sum + r.duration, 0) / hyperdriveResults.length
      : undefined;

    return {
      direct: directAvg,
      hyperdrive: hyperdriveAvg,
    };
  }
}
