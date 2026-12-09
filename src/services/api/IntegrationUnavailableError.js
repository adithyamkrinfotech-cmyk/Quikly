export class IntegrationUnavailableError extends Error {
  constructor(feature) {
    super(`${feature} service is not configured.`);
    this.name = 'IntegrationUnavailableError';
  }
}
