export interface Reminder {
  id: number;
  title: string;
  message: string;
  cronExpression: string;
  isActive: boolean;
  createdAt: string;
  moodEntryId: number;
}
