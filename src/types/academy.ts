import type { LucideIcon } from "lucide-react";

export type StudentSection = "overview" | "journey" | "notifications" | "history" | "certificates";
export type ClassroomSection = "theory" | "video" | "practice" | "assessment";
export type AdminSection =
  | "overview"
  | "students"
  | "levels"
  | "modules"
  | "lessons"
  | "publishing"
  | "assessments"
  | "videos"
  | "monitoring"
  | "finance"
  | "certificates"
  | "integrations";

export interface NavigationItem<T extends string = string> {
  id: T;
  label: string;
  icon: LucideIcon;
}

export interface DemoNotice {
  title: string;
  description: string;
  time: string;
  tone: "blue" | "cyan" | "amber";
}

export interface LearningItem {
  title: string;
  detail: string;
  state: "concluído" | "pendente" | "em recuperação";
}
