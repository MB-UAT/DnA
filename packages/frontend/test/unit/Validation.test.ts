import { validateEmail, validateMobileNumber } from '../../src/utils/Validation';

describe('validateEmail', () => {
  it('accepts an address with uppercase letters and a plus tag', () => {
    expect(validateEmail('Analyst+Reports@Example.COM')).not.toBeNull();
  });

  it.each(['analyst.example.com', 'analyst@example', 'analyst name@example.com'])(
    'rejects the malformed address %s',
    (email) => {
      expect(validateEmail(email)).toBeNull();
    },
  );
});

describe('validateMobileNumber', () => {
  it('accepts international digits prefixed by a plus sign', () => {
    expect(validateMobileNumber('+491234567890')).toBe(true);
  });

  it('allows an empty optional value', () => {
    expect(validateMobileNumber('')).toBe(true);
  });

  it.each(['491234567890', '+49 1234567890', '+49abc'])('rejects the malformed number %s', (number) => {
    expect(validateMobileNumber(number)).toBe(false);
  });
});
