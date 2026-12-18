export interface ChannelAdapter {
  channel: string;
  publish(data: PublishData): Promise<PublishResult>;
  revoke?(tokens: ChannelTokens): Promise<void>;
}

export interface PublishData {
  content: string;
  mediaUrls?: string[];
  scheduledFor?: Date;
  accountId: string;
  tokens: ChannelTokens;
}

export interface PublishResult {
  success: boolean;
  externalId?: string;
  url?: string;
  error?: string;
}

export interface ChannelTokens {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: Date;
}

export class ChannelRegistry {
  private adapters = new Map<string, ChannelAdapter>();

  register(adapter: ChannelAdapter) {
    this.adapters.set(adapter.channel, adapter);
  }

  get(channel: string): ChannelAdapter | undefined {
    return this.adapters.get(channel);
  }

  list(): string[] {
    return Array.from(this.adapters.keys());
  }
}

export const channelRegistry = new ChannelRegistry();
