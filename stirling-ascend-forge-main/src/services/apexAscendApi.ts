/**
 * Apex Ascend API Integration Service
 * 
 * This service provides a typed interface for interacting with the Apex Ascend backend.
 * Based on the provided SDK samples, this handles authentication, account management,
 * trading operations, and real-time data feeds.
 */

// Types based on the provided Apex Ascend SDK samples
export interface ApexCredentials {
  apiKey: string;
  privateKey: string;
  name: string;
  organization: string;
}

export interface Account {
  account_id: string;
  account_group_id: string;
  external_account_id?: string;
  state: 'OPEN' | 'PENDING' | 'CLOSED';
  parties: AccountParty[];
  investment_profile?: InvestmentProfile;
  trusted_contacts?: TrustedContact[];
}

export interface AccountParty {
  legal_natural_person_id?: string;
  legal_entity_id?: string;
  relation_type: 'PRIMARY_OWNER' | 'TRUSTEE' | 'BENEFICIAL_OWNER' | 'AUTH_TRUSTEE_REP';
  email_address: string;
  phone_number: {
    e164_number: string;
    extension?: string;
  };
  mailing_address: Address;
}

export interface Address {
  locality: string;
  region_code: string;
  postal_code: string;
  administrative_area: string;
  address_lines: string[];
}

export interface InvestmentProfile {
  account_goals: {
    investment_objective: string;
    liquidity_needs: string;
    risk_tolerance: string;
    time_horizon: string;
  };
  customer_profile: {
    annual_income_range_usd: string;
    federal_tax_bracket: string;
    investment_experience: string;
    liquid_net_worth_range_usd: string;
    total_net_worth_range_usd: string;
  };
}

export interface TrustedContact {
  given_name: string;
  family_name: string;
  middle_names?: string;
  email_address: string;
  phone_number: {
    e164_number: string;
    extension?: string;
  };
}

export interface Order {
  order_id: string;
  account_id: string;
  client_order_id: string;
  asset_type: 'EQUITY' | 'FIXED_INCOME';
  identifier_type: 'SYMBOL' | 'CUSIP';
  identifier: string;
  side: 'BUY' | 'SELL';
  order_type: 'MARKET' | 'LIMIT';
  quantity: { value: string };
  limit_price?: {
    price: { value: string };
    type?: 'PERCENTAGE_OF_PAR';
  };
  order_status: 'PENDING' | 'FILLED' | 'CANCELLED' | 'PARTIAL';
  time_in_force: 'DAY' | 'GTC';
  order_date: {
    year: number;
    month: number;
    day: number;
  };
}

export interface BankRelationship {
  name: string;
  account_id: string;
  bank_account: {
    routing_number: string;
    account_number: string;
    owner: string;
    type: 'CHECKING' | 'SAVINGS';
  };
  nickname: string;
  verification_method: 'MICRO_DEPOSIT' | 'PLAID';
  state: 'PENDING' | 'APPROVED' | 'CANCELLED';
}

export interface ACHTransfer {
  name: string;
  account_id: string;
  client_transfer_id: string;
  bank_relationship: string;
  amount: { value: string };
  memo?: string;
  state: {
    state: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'POSTPONED';
  };
}

/**
 * API Client for Apex Ascend Integration
 */
export class ApexAscendClient {
  private baseUrl: string;
  private accessToken: string | null = null;
  private apiKey: string;

  constructor(baseUrl: string = 'https://uat.apexapis.com', apiKey: string) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  /**
   * Generate access token using JWT authentication
   * Based on the GetTokenV1.py sample
   */
  async authenticate(credentials: ApexCredentials): Promise<string> {
    try {
      // In a real implementation, this would generate the JWS token
      // using the private key and make the authentication request
      const response = await fetch(`${this.baseUrl}/iam/v1/serviceAccounts:generateAccessToken`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'x-api-key': this.apiKey
        },
        body: JSON.stringify({
          jws: 'JWT_TOKEN_PLACEHOLDER' // Would be generated from private key
        })
      });

      if (!response.ok) {
        throw new Error(`Authentication failed: ${response.statusText}`);
      }

      const data = await response.json();
      this.accessToken = data.access_token;
      return this.accessToken;
    } catch (error) {
      console.error('Authentication error:', error);
      throw error;
    }
  }

  /**
   * Get authenticated headers for API requests
   */
  private getAuthHeaders(): HeadersInit {
    if (!this.accessToken) {
      throw new Error('Not authenticated. Call authenticate() first.');
    }

    return {
      'Authorization': `Bearer ${this.accessToken}`,
      'x-api-key': this.apiKey,
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    };
  }

  /**
   * Account Management APIs
   */
  async getAccount(accountId: string): Promise<Account> {
    const response = await fetch(`${this.baseUrl}/accounts/v1/accounts/${accountId}`, {
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error(`Failed to get account: ${response.statusText}`);
    }

    return response.json();
  }

  async createAccount(accountData: Partial<Account>): Promise<Account> {
    const response = await fetch(`${this.baseUrl}/accounts/v1/accounts`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(accountData)
    });

    if (!response.ok) {
      throw new Error(`Failed to create account: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Trading APIs
   */
  async createOrder(accountId: string, orderData: Partial<Order>): Promise<Order> {
    const response = await fetch(`${this.baseUrl}/trading/v1/accounts/${accountId}/orders`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      throw new Error(`Failed to create order: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Bank Relationship Management
   */
  async createBankRelationship(accountId: string, bankData: Partial<BankRelationship>): Promise<BankRelationship> {
    const response = await fetch(`${this.baseUrl}/transfers/v1/accounts/${accountId}/bankRelationships`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(bankData)
    });

    if (!response.ok) {
      throw new Error(`Failed to create bank relationship: ${response.statusText}`);
    }

    return response.json();
  }

  async getMicroDepositAmounts(bankRelationshipName: string): Promise<{ amount1: { value: string }, amount2: { value: string } }> {
    const response = await fetch(`${this.baseUrl}/transfers/v1/${bankRelationshipName}:getMicroDepositAmounts`, {
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      throw new Error(`Failed to get micro deposit amounts: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * ACH Transfer Operations
   */
  async createACHDeposit(accountId: string, transferData: Partial<ACHTransfer>): Promise<ACHTransfer> {
    const response = await fetch(`${this.baseUrl}/transfers/v1/accounts/${accountId}/achDeposits`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(transferData)
    });

    if (!response.ok) {
      throw new Error(`Failed to create ACH deposit: ${response.statusText}`);
    }

    return response.json();
  }

  async createACHWithdrawal(accountId: string, transferData: Partial<ACHTransfer>): Promise<ACHTransfer> {
    const response = await fetch(`${this.baseUrl}/transfers/v1/accounts/${accountId}/achWithdrawals`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(transferData)
    });

    if (!response.ok) {
      throw new Error(`Failed to create ACH withdrawal: ${response.statusText}`);
    }

    return response.json();
  }
}

/**
 * Webhook Event Handler
 * Based on the event_handler.py sample for real-time updates
 */
export interface ApexWebhookEvent {
  eventType: string;
  timestamp: string;
  data: any;
  signature: string;
}

export class ApexWebhookHandler {
  private clientSecret: string;

  constructor(clientSecret: string) {
    this.clientSecret = clientSecret;
  }

  /**
   * Validate webhook signature
   * Based on the validate_event_message function from the Python sample
   */
  validateEventMessage(payload: string, timestamp: string, signature: string): boolean {
    // Implementation would use HMAC SHA256 validation
    // as shown in the Python sample
    const hashInput = payload + '.' + timestamp;
    
    // In a real implementation, this would use crypto.subtle.sign
    // or a similar method to validate the HMAC signature
    console.log('Validating webhook signature for:', hashInput);
    
    return true; // Placeholder - implement proper validation
  }

  /**
   * Process incoming webhook events
   */
  processEvent(event: ApexWebhookEvent): void {
    console.log('Processing Apex webhook event:', event);
    
    // Real-time event processing logic would go here
    // This could trigger UI updates for cash movements, order status changes, etc.
  }
}

// Singleton instance for global use
export const apexClient = new ApexAscendClient(
  process.env.VITE_APEX_BASE_URL || 'https://uat.apexapis.com',
  process.env.VITE_APEX_API_KEY || ''
);