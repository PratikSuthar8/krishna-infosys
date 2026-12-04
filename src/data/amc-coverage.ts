import {
  ClipboardCheck,
  FileText,
  Headphones,
  Package,
  RefreshCw,
  Shield,
  Timer,
  Wrench,
} from "lucide-react";

export const amcCoverageModules = [
    {
        title: "Preventive maintenance",
        detail:
            "Scheduled health checks on cameras, access panels, recorders, PA and network nodes before faults become downtime.",
        icon: ClipboardCheck,
    },
    {
        title: "Corrective response",
        detail:
            "Priority ticket handling with defined response windows — including 24-hour corrective action on critical systems.",
        icon: Timer,
    },
    {
        title: "On-site engineering",
        detail:
            "Trained technicians for diagnosis, replacement and re-commissioning — not remote-only ticket ping-pong.",
        icon: Wrench,
    },
    {
        title: "Spares & continuity",
        detail:
            "Genuine OEM materials and planned spares strategy so repairs do not wait on ad-hoc procurement.",
        icon: Package,
    },
    {
        title: "Device traceability",
        detail:
            "Serial-level logs, install dates and service history so every asset stays accountable across its life.",
        icon: FileText,
    },
    {
        title: "OEM escalation",
        detail:
            "Manufacturer-backed escalation paths when warranty or complex module-level support is required.",
        icon: Shield,
    },
    {
        title: "System health reviews",
        detail:
            "Periodic reviews of recording retention, access rules, firmware posture and backup readiness.",
        icon: RefreshCw,
    },
    {
        title: "Single service desk",
        detail:
            "One accountable channel across security, communication, AV and networking — not vendor-by-vendor chasing.",
        icon: Headphones,
    },
];
