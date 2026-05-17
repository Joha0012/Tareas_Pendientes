export type Priority = 'low' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  project: string;
  createdAt: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  avatarUrl: string;
}
