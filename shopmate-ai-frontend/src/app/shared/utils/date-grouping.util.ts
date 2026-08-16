import { Conversation } from '../../core/models/chat.model';

export interface ConversationGroup {
  label: string;
  items: Conversation[];
}

export function groupConversationsByRecency(conversations: Conversation[]): ConversationGroup[] {
  const sorted = [...conversations].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfYesterday = new Date(startOfToday);
  startOfYesterday.setDate(startOfYesterday.getDate() - 1);
  const sevenDaysAgo = new Date(startOfToday);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const buckets: Record<string, Conversation[]> = {
    Today: [],
    Yesterday: [],
    'Previous 7 Days': [],
    Older: [],
  };

  for (const conversation of sorted) {
    if (conversation.updatedAt >= startOfToday) {
      buckets['Today'].push(conversation);
    } else if (conversation.updatedAt >= startOfYesterday) {
      buckets['Yesterday'].push(conversation);
    } else if (conversation.updatedAt >= sevenDaysAgo) {
      buckets['Previous 7 Days'].push(conversation);
    } else {
      buckets['Older'].push(conversation);
    }
  }

  return Object.entries(buckets)
    .filter(([, items]) => items.length > 0)
    .map(([label, items]) => ({ label, items }));
}
