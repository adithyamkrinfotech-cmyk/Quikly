import { IntegrationUnavailableError } from './IntegrationUnavailableError';

export async function loadReferralProgram() {
  throw new IntegrationUnavailableError('Referral program');
}

export async function loadReferralStats() {
  throw new IntegrationUnavailableError('Referral progress');
}

export async function loadReferralInvites() {
  throw new IntegrationUnavailableError('Referral activity');
}

export async function sendReferralReminder(inviteId) {
  if (!inviteId) {
    throw new Error('Invite identifier is required to send a reminder.');
  }
  throw new IntegrationUnavailableError('Referral reminder');
}
