import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isBackendConfigured = Boolean(url && anonKey);
export const supabase = isBackendConfigured
  ? createClient(url!, anonKey!)
  : null;

export type Lead = {
  id: string;
  name: string;
  phone: string;
  age: number | null;
  level: string;
  availability: string;
  message: string | null;
  status: string;
  created_at: string;
};

export type Student = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  level: string;
  status: string;
  notes: string | null;
  created_at: string;
};

export type Lesson = {
  id: string;
  student_id: string | null;
  title: string;
  starts_at: string;
  duration_minutes: number;
  status: string;
  notes: string | null;
};

export type Payment = {
  id: string;
  student_id: string;
  description: string;
  amount: number;
  due_date: string;
  paid_at: string | null;
  status: string;
};