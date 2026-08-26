import {
  PlusCircle,
  Users,
  BarChart2,
  ClipboardList,
  FileText,
  Send,
  ChartPie,
  Calendar,
  Sheet,
} from "lucide-react";

export const Responses_states_Cards = [
  {
    id: "totalSurveys",
    icon: ClipboardList,
    bgClass: "ds-total-bg",
    iconClass: "ds-total-icon",
  },
  {
    id: "draftSurveys",
    icon: FileText,
    bgClass: "ds-draft-bg",
    iconClass: "ds-draft-icon",
  },
  {
    id: "LastedResponse",
    icon: Calendar,
    bgClass: "ds-publish-bg",
    iconClass: "ds-publish-icon",
  },
  {
    id: "SheetReady",
    icon: Sheet,
    bgClass: "ds-res-bg",
    iconClass: "ds-res-icon",
  },
];

export const ADMIN_STAT_CARDS = [
  {
    id: "totalSurveys",
    icon: ClipboardList,
    bgClass: "ds-total-bg",
    iconClass: "ds-total-icon",
  },
  {
    id: "draftSurveys",
    icon: FileText,
    bgClass: "ds-draft-bg",
    iconClass: "ds-draft-icon",
  },
  {
    id: "publishedSurveys",
    icon: Send,
    bgClass: "ds-publish-bg",
    iconClass: "ds-publish-icon",
  },
  {
    id: "totalResponses",
    icon: ChartPie,
    bgClass: "ds-res-bg",
    iconClass: "ds-res-icon",
  },
  {
    id: "totalUsers",
    icon: Users,
    bgClass: "ds-action-blue-bg",
    iconClass: "ds-action-blue-icon",
  },
];

export const ADMIN_QUICK_ACTIONS = [
  {
    id: 1,
    label: "dashboard.stats.create",
    icon: PlusCircle,
    bgClass: "ds-action-teal-bg",
    iconClass: "ds-action-teal-icon",
    href: "/dashboard/create",
    description: "dashboard.stats.createDesc",
  },
  {
    id: 2,
    label: "dashboard.stats.manage",
    icon: Users,
    bgClass: "ds-action-blue-bg",
    iconClass: "ds-action-blue-icon",
    href: "/admin/dashboard/manageUsers",
    description: "dashboard.stats.manageDesc",
  },
  {
    id: 3,
    label: "dashboard.stats.view",
    icon: BarChart2,
    bgClass: "ds-action-green-bg",
    iconClass: "ds-action-green-icon",
    href: "/dashboard/responses",
    description: "dashboard.stats.viewDesc",
  },
  // {
  //   id: 4,
  //   label: "dashboard.stats.export",
  //   icon: Download,
  //   bgClass: "ds-action-purple-bg",
  //   iconClass: "ds-action-purple-icon",
  //   href: "/admin/dashboard/export",
  //   description: "dashboard.stats.exportDesc",
  // },
];
