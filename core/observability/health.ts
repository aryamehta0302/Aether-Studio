export class HealthCheckService {
  async checkLiveness(): Promise<boolean> {
    return true; // Simple ping
  }

  async checkReadiness(): Promise<{ status: string; database: boolean }> {
    // Check DB connections, Redis, external APIs here
    return { status: 'ready', database: true };
  }
}

export const healthCheckService = new HealthCheckService();
