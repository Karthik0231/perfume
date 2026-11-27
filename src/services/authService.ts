import type { UserProfile } from '@/store/useAuthStore';

const delay = (ms = 550) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock authentication service layer structured for drop-in replacement
 * with a real REST/GraphQL backend (OTP email verification & Google OAuth).
 */
export const authService = {
  async login(email: string, password: string): Promise<UserProfile> {
    await delay();
    if (!email.includes('@') || password.length < 4) {
      throw new Error('Please enter a valid email and password.');
    }
    const name = email.split('@')[0].replace(/[._-]/g, ' ');
    return {
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email,
    };
  },

  async sendVerificationCode(email: string, fullName: string): Promise<{ sentTo: string }> {
    await delay();
    if (!fullName.trim() || !email.includes('@')) {
      throw new Error('Please provide your full name and a valid email address.');
    }
    return { sentTo: email };
  },

  async verifyAndCreateAccount(
    email: string,
    fullName: string,
    code: string
  ): Promise<UserProfile> {
    await delay();
    if (!/^\d{6}$/.test(code.trim())) {
      throw new Error('Please enter the 6-digit verification code.');
    }
    return { name: fullName.trim(), email };
  },

  async sendResetCode(email: string): Promise<{ sentTo: string }> {
    await delay();
    if (!email.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    return { sentTo: email };
  },

  async verifyResetCode(code: string): Promise<boolean> {
    await delay(400);
    if (!/^\d{6}$/.test(code.trim())) {
      throw new Error('Enter the 6-digit reset code.');
    }
    return true;
  },

  async updatePassword(newPassword: string, confirmPassword: string): Promise<boolean> {
    await delay();
    if (newPassword.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }
    if (newPassword !== confirmPassword) {
      throw new Error('Passwords do not match.');
    }
    return true;
  },

  async continueWithGoogle(): Promise<UserProfile> {
    await delay(450);
    return {
      name: 'Coastal Guest',
      email: 'guest@kundaroma.com',
    };
  },
};
