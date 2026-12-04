import {
  Cable,
  Cctv,
  Network,
  Radio,
  Sparkles,
} from "lucide-react";

export const solutionOverview = [
    {
        id: "security",
        number: "01",
        label: "Security",
        title: "Security & Surveillance",
        summary:
            "CCTV, intrusion, access control, biometrics and perimeter — layered as one defensive system with clear monitoring and response paths.",
        points: [
            "IP CCTV & video analytics",
            "Access control & biometrics",
            "Intrusion alarm systems",
            "Boom barriers & perimeter",
            "Video door phones",
            "Central monitoring / VMS",
        ],
        icon: Cctv,
    },
    {
        id: "communication",
        number: "02",
        label: "Communication",
        title: "Communication Systems",
        summary:
            "Voice and announcement infrastructure for daily operations — EPABX / IP PBX, intercom, PA and conferencing under one design.",
        points: [
            "EPABX / IP PBX",
            "Public address (PA)",
            "Intercom systems",
            "Video conferencing",
            "Nurse call (healthcare)",
            "Paging & zones",
        ],
        icon: Radio,
    },
    {
        id: "av",
        number: "03",
        label: "Audio Visual",
        title: "Audio Visual Systems",
        summary:
            "Boardrooms, auditoriums, digital signage and video walls — image, sound and control engineered for reliability and simple operation.",
        points: [
            "Boardroom & meeting AV",
            "Video walls & LED",
            "Digital signage",
            "Switching & control",
            "Audio reinforcement",
            "Presentation systems",
        ],
        icon: Sparkles,
    },
    {
        id: "networking",
        number: "04",
        label: "Networking",
        title: "Networking Infrastructure",
        summary:
            "The backbone under every ELV layer — structured cabling, switching and wireless sized for cameras, voice, AV and automation traffic.",
        points: [
            "Structured cabling",
            "Enterprise switching",
            "Wi-Fi survey & design",
            "Rack & backbone",
            "PoE planning",
            "Network security basics",
        ],
        icon: Network,
    },
    {
        id: "automation",
        number: "05",
        label: "Automation",
        title: "Building Automation",
        summary:
            "Lighting, climate and scene control for homes, offices and mixed-use — integrated with security and AV where the brief demands it.",
        points: [
            "Home automation",
            "Lighting control",
            "Climate integration",
            "Scene & schedule logic",
            "Central dashboards",
            "Occupancy-driven control",
        ],
        icon: Cable,
    },
];
