/**
 * User and Account Types for Stirlingshire Platform
 */

export enum UserRole {
  ADMIN = 'ADMIN',
  BROKER = 'BROKER',
  TRADER = 'TRADER',
  CLIENT = 'CLIENT',
  COMPLIANCE = 'COMPLIANCE',
}

export enum AccountStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  CLOSED = 'CLOSED',
}

export enum AccountType {
  INDIVIDUAL = 'INDIVIDUAL',
  JOINT = 'JOINT',
  CORPORATE = 'CORPORATE',
  IRA = 'IRA',
  TRUST = 'TRUST',
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  twoFactorEnabled: boolean;
}

export interface Account {
  id: string;
  userId: string;
  accountNumber: string;
  accountType: AccountType;
  status: AccountStatus;
  accountName: string;
  openedAt: Date;
  closedAt?: Date;
  buyingPower: number;
  cashBalance: number;
  marginBalance: number;
  totalEquity: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  userId: string;
  dateOfBirth: Date;
  taxId?: string;
  citizenship: string;
  address: Address;
  employmentStatus?: string;
  annualIncome?: number;
  netWorth?: number;
  investmentExperience?: string;
  riskTolerance?: string;
}

export interface Address {
  street1: string;
  street2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}
