/**
 * Domain service layer for Private Owner Command Center.
 * Phase 1: Returns clean empty datasets without fake statistics or hardcoded projects.
 */

export const commandCenterService = {
  async getOverviewSummary() {
    return {
      configured: false,
      totalProjects: null,
      activeWebsites: null,
      suspendedWebsites: null,
      integrationHealth: 'Not configured',
    };
  },

  async getProjects() {
    return {
      configured: false,
      items: [],
    };
  },

  async getProjectById(projectId) {
    return {
      configured: false,
      projectId,
      project: null,
    };
  },

  async getActivityLogs() {
    return {
      configured: false,
      items: [],
    };
  },

  async getSecurityPosture() {
    return {
      configured: false,
      googleAuthStatus: 'Not configured',
      twoFactorStatus: 'Not configured',
      sessionSecurityStatus: 'Phase 1 UI Shell',
    };
  },
};
