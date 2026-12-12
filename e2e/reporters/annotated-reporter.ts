import fs from 'fs';
import path from 'path';
import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';

type CaseRow = {
  id: string;
  title: string;
  file: string;
  project: string;
  status: string;
  durationMs: number;
  error?: string;
  screenshots: string[];
  annotations: string[];
  startedAt?: string;
  finishedAt?: string;
};

/**
 * Writes a console-friendly annotated JSON for kyconnect-test-console.
 * Captures every test's screenshots (pass + fail) and status.
 */
class AnnotatedReporter implements Reporter {
  private rows: CaseRow[] = [];
  private startedAt = new Date().toISOString();
  private outDir = path.join(process.cwd(), 'test-results');

  onBegin(_config: FullConfig, _suite: Suite) {
    fs.mkdirSync(this.outDir, { recursive: true });
    fs.mkdirSync(path.join(this.outDir, 'screenshots'), { recursive: true });
  }

  onTestEnd(test: TestCase, result: TestResult) {
    const shots: string[] = [];
    for (const a of result.attachments) {
      if (a.contentType?.startsWith('image/') && a.path) {
        const base = `${test.id.replace(/[^a-zA-Z0-9_-]/g, '_')}_${path.basename(a.path)}`;
        const dest = path.join(this.outDir, 'screenshots', base);
        try {
          fs.copyFileSync(a.path, dest);
          shots.push(`screenshots/${base}`);
        } catch {
          shots.push(a.path);
        }
      }
    }

    const annotations = [
      `status:${result.status}`,
      `retries:${result.retry}`,
      ...test.annotations.map((x) => `${x.type}:${x.description || ''}`),
    ];

    this.rows.push({
      id: test.id,
      title: test.title,
      file: path.relative(process.cwd(), test.location.file),
      project: test.parent.project()?.name || 'default',
      status: result.status,
      durationMs: result.duration,
      error: result.error?.message,
      screenshots: shots,
      annotations,
      startedAt: result.startTime?.toISOString?.() || undefined,
      finishedAt: new Date().toISOString(),
    });
  }

  onEnd(result: FullResult) {
    const payload = {
      generatedAt: new Date().toISOString(),
      runStartedAt: this.startedAt,
      runFinishedAt: new Date().toISOString(),
      status: result.status,
      totals: {
        total: this.rows.length,
        passed: this.rows.filter((r) => r.status === 'passed').length,
        failed: this.rows.filter((r) => r.status === 'failed').length,
        timedOut: this.rows.filter((r) => r.status === 'timedOut').length,
        skipped: this.rows.filter((r) => r.status === 'skipped').length,
      },
      cases: this.rows,
    };
    fs.writeFileSync(
      path.join(this.outDir, 'annotated-report.json'),
      JSON.stringify(payload, null, 2),
    );
  }
}

export default AnnotatedReporter;
