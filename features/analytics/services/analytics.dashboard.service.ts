import { dashboardRepository } from '../repositories/dashboard.repository';

export class AnalyticsDashboardService {
  async getDashboard(dashboardId: string) {
    return dashboardRepository.findById(dashboardId);
  }
}

export const analyticsDashboardService = new AnalyticsDashboardService();
