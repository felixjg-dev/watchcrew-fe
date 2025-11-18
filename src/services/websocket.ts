import { Client, type StompSubscription } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { WS_BASE_URL } from './api/config';
import { getAuthToken } from './api/client';
import type { Message } from './api/types';

type MessageCallback = (message: Message) => void;

class WebSocketService {
  private client: Client | null = null;
  private connected = false;
  private subscriptions: Map<string, StompSubscription> = new Map();

  connect(userId: string, onMessageReceived?: MessageCallback): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.connected) {
        resolve();
        return;
      }

      this.client = new Client({
        webSocketFactory: () => new SockJS(WS_BASE_URL) as WebSocket,
        connectHeaders: {
          Authorization: `Bearer ${getAuthToken()}`,
        },
        debug: (str) => {
          console.log('[WebSocket Debug]:', str);
        },
        reconnectDelay: 5000,
        heartbeatIncoming: 4000,
        heartbeatOutgoing: 4000,
      });

      this.client.onConnect = () => {
        console.log('[WebSocket] Connected');
        this.connected = true;

        // Subscribe to user's message queue
        if (this.client && onMessageReceived) {
          const subscription = this.client.subscribe(
            `/user/${userId}/queue/messages`,
            (message) => {
              try {
                const parsedMessage: Message = JSON.parse(message.body);
                onMessageReceived(parsedMessage);
              } catch (error) {
                console.error('[WebSocket] Error parsing message:', error);
              }
            }
          );
          this.subscriptions.set('messages', subscription);
        }

        resolve();
      };

      this.client.onStompError = (frame) => {
        console.error('[WebSocket] STOMP Error:', frame.headers['message']);
        console.error('[WebSocket] Details:', frame.body);
        reject(new Error(frame.headers['message']));
      };

      this.client.onWebSocketError = (error) => {
        console.error('[WebSocket] WebSocket Error:', error);
        reject(error);
      };

      this.client.activate();
    });
  }

  sendMessage(toUserId: string, content: string): void {
    if (!this.client || !this.connected) {
      throw new Error('WebSocket not connected');
    }

    this.client.publish({
      destination: '/app/chat.send',
      body: JSON.stringify({
        toUserId,
        content,
      }),
    });
  }

  subscribeToTopic(topic: string, callback: (data: unknown) => void): void {
    if (!this.client || !this.connected) {
      throw new Error('WebSocket not connected');
    }

    const subscription = this.client.subscribe(`/topic/${topic}`, (message) => {
      try {
        const data = JSON.parse(message.body);
        callback(data);
      } catch (error) {
        console.error('[WebSocket] Error parsing topic message:', error);
      }
    });

    this.subscriptions.set(topic, subscription);
  }

  unsubscribe(key: string): void {
    const subscription = this.subscriptions.get(key);
    if (subscription) {
      subscription.unsubscribe();
      this.subscriptions.delete(key);
    }
  }

  disconnect(): void {
    if (this.client) {
      // Unsubscribe from all subscriptions
      for (const subscription of this.subscriptions.values()) {
        subscription.unsubscribe();
      }
      this.subscriptions.clear();

      this.client.deactivate();
      this.client = null;
      this.connected = false;
      console.log('[WebSocket] Disconnected');
    }
  }

  isConnected(): boolean {
    return this.connected;
  }
}

export const webSocketService = new WebSocketService();
