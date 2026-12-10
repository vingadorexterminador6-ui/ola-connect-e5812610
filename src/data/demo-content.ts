import {
  Activity, Award, Bell, BookOpen, CalendarDays, ClipboardCheck, Clapperboard,
  CreditCard, FileText, GraduationCap, LayoutDashboard, Layers3, Megaphone,
  ShieldCheck, Users, Video,
} from "lucide-react";
import type { AdminSection, ClassroomSection, DemoNotice, NavigationItem, StudentSection } from "@/types/academy";

export const studentNavigation: NavigationItem<StudentSection>[] = [
  { id: "overview", label: "Visão geral", icon: LayoutDashboard },
  { id: "journey", label: "O meu percurso", icon: GraduationCap },
  { id: "notifications", label: "Notificações", icon: Bell },
  { id: "history", label: "Histórico", icon: Activity },
  { id: "certificates", label: "Certificados", icon: Award },
];

export const classroomNavigation: NavigationItem<ClassroomSection>[] = [
  { id: "theory", label: "Explicação teórica", icon: BookOpen },
  { id: "video", label: "Vídeo-aula", icon: Video },
  { id: "practice", label: "Exercícios práticos", icon: ClipboardCheck },
  { id: "assessment", label: "Avaliação obrigatória", icon: ShieldCheck },
];

export const adminNavigation: NavigationItem<AdminSection>[] = [
  { id: "overview", label: "Visão geral", icon: LayoutDashboard },
  { id: "students", label: "Estudantes", icon: Users },
  { id: "levels", label: "Níveis", icon: Layers3 },
  { id: "modules", label: "Módulos", icon: BookOpen },
  { id: "lessons", label: "Aulas", icon: Clapperboard },
  { id: "publishing", label: "Publicações", icon: CalendarDays },
  { id: "assessments", label: "Exercícios e avaliações", icon: ClipboardCheck },
  { id: "videos", label: "Curadoria de vídeos", icon: Video },
  { id: "monitoring", label: "Monitorização académica", icon: Activity },
  { id: "finance", label: "Gestão financeira", icon: CreditCard },
  { id: "certificates", label: "Certificados", icon: Award },
  { id: "integrations", label: "Estado das integrações", icon: ShieldCheck },
];

export const upcomingClasses = [
  { day: "12", month: "DEZ", title: "Introdução ao Marketing Digital", time: "09:30", level: "Inicial" },
  { day: "14", month: "DEZ", title: "Fundamentos de Gestão", time: "14:00", level: "Inicial" },
  { day: "16", month: "DEZ", title: "Estratégias de Comunicação", time: "10:00", level: "Inicial" },
];

export const demoNotices: DemoNotice[] = [
  { title: "Nova aula disponível", description: "Introdução ao Marketing Digital · Módulo 02", time: "Hoje, 08:42", tone: "blue" },
  { title: "Aula agendada", description: "Fundamentos de Gestão · Sexta-feira, 14:00", time: "Ontem, 17:20", tone: "cyan" },
  { title: "Lembrete de avaliação", description: "A avaliação do Módulo 01 está pendente.", time: "10 Dez, 09:00", tone: "amber" },
];

export const integrationStatus = [
  ["Supabase", "Aguardando configuração"],
  ["M-Pesa", "Aguardando configuração"],
  ["e-Mola", "Aguardando configuração"],
  ["YouTube Data API", "Aguardando configuração"],
  ["Cron Jobs", "Aguardando configuração"],
] as const;

export const adminMetrics = [
  { label: "Estudantes demonstrativos", value: "1.284", note: "Registos de exemplo", icon: Users },
  { label: "Aulas preparadas", value: "36", note: "Conteúdo de demonstração", icon: BookOpen },
  { label: "Níveis académicos", value: "03", note: "Inicial · Médio · Profissional", icon: GraduationCap },
  { label: "Integrações", value: "0 / 5", note: "Aguardam configuração", icon: ShieldCheck },
] as const;

export const demoStudents = [
  { initials: "AM", name: "Ana Miguel", email: "ana.miguel@exemplo.demo", level: "Inicial", progress: 68, status: "Em curso" },
  { initials: "JC", name: "João Carlos", email: "joao.carlos@exemplo.demo", level: "Médio", progress: 42, status: "Em curso" },
  { initials: "FM", name: "Fátima Mussa", email: "fatima.mussa@exemplo.demo", level: "Inicial", progress: 83, status: "Em curso" },
  { initials: "DM", name: "Daniel Matola", email: "daniel.matola@exemplo.demo", level: "Profissional", progress: 27, status: "Pendente" },
];

export const lessonStatuses = [
  { title: "Introdução ao Marketing Digital", status: "Concluído" },
  { title: "Fundamentos de Gestão", status: "Pendente" },
  { title: "Estratégias de Comunicação", status: "Em recuperação" },
] as const;
