import { sanitizeSignUpRole } from './auth.config';

describe('sanitizeSignUpRole', () => {
  it('defaults any signup role to PARTICIPANT', () => {
    expect(sanitizeSignUpRole(undefined)).toBe('PARTICIPANT');
    expect(sanitizeSignUpRole('ADMIN')).toBe('PARTICIPANT');
    expect(sanitizeSignUpRole('PARTICIPANT')).toBe('PARTICIPANT');
  });
});
