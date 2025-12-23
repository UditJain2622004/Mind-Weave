import { startOfWeek, subDays, format } from "date-fns";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface Memory {
  id: string;
  content: string; // The raw or summarized thought
  type: "thought" | "conversation";
  emotion: "happy" | "sad" | "anxious" | "neutral" | "excited" | "frustrated";
  timestamp: string;
  summary?: string;
}

export interface MoodEntry {
  date: string;
  score: number; // 1-10
  label: string;
}

export const MOCK_USER: User = {
  id: "u1",
  name: "Alex",
  email: "alex@example.com",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
};

export const MOCK_MEMORIES: Memory[] = [
  {
    id: "m1",
    content: "I've been feeling really overwhelmed at work lately. The deadlines just keep piling up and I don't feel like I have any support.",
    type: "thought",
    emotion: "anxious",
    timestamp: subDays(new Date(), 1).toISOString(),
    summary: "Feeling overwhelmed by work deadlines and lack of support.",
  },
  {
    id: "m2",
    content: "Had a great call with mom today. We talked for hours about her garden. It made me miss home.",
    type: "thought",
    emotion: "happy",
    timestamp: subDays(new Date(), 2).toISOString(),
    summary: "Enjoyed a long conversation with mom about gardening; feeling nostalgic.",
  },
  {
    id: "m3",
    content: "Why is it so hard to stay consistent with the gym? I go once and then skip a week.",
    type: "conversation",
    emotion: "frustrated",
    timestamp: subDays(new Date(), 3).toISOString(),
    summary: "Struggling with gym consistency.",
  },
  {
    id: "m4",
    content: "I finally finished that painting I started last month! It turned out better than I expected.",
    type: "thought",
    emotion: "excited",
    timestamp: subDays(new Date(), 5).toISOString(),
    summary: "Completed a painting successfully.",
  }
];

export const MOCK_MOOD_HISTORY: MoodEntry[] = Array.from({ length: 7 }).map((_, i) => {
  const date = subDays(new Date(), 6 - i);
  return {
    date: format(date, "EEE"),
    score: Math.floor(Math.random() * 4) + 6, // Random score 6-10
    label: "Good"
  };
});
