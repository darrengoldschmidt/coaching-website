import { Brain, Target, Lightbulb, Calendar, Shield, Zap, Eye } from 'lucide-react';

/**
 * Human Systems Framework — 5-Layer Dependency Structure
 * Single source of truth for all framework module and layer data across the site
 *
 * Layer 1 (Foundation)  → Diagnose accurately
 * Layer 2 (Identity)    → Build the internal stance
 * Layer 3 (Response)    → Choose your regulation tool
 * Layer 4 (Rehearsal)   → Install new behavior
 * Layer 5 (Infrastructure) → Sustain the practice
 */

export const frameworkLayers = [
    {
        id: 1,
        name: "Foundation",
        subtitle: "Diagnosis",
        description: "Learn to identify what you're actually feeling and why. The prerequisite for every other skill.",
    },
    {
        id: 2,
        name: "Identity",
        subtitle: "Self-Worth",
        description: "Build the internal stance that keeps you grounded when pressure hits.",
    },
    {
        id: 3,
        name: "Response Tools",
        subtitle: "Active Regulation",
        description: "Choose how to respond: cognitive reframing, emotional force, or humor, depending on what the situation needs.",
    },
    {
        id: 4,
        name: "Rehearsal",
        subtitle: "Behavioral Installation",
        description: "Translate insight into automatic behavior through structured mental rehearsal.",
    },
    {
        id: 5,
        name: "Infrastructure",
        subtitle: "Consistency",
        description: "Ensure your emotional work actually happens through schedule design and daily calibration.",
    },
];

export const frameworkModules = [
    {
        slug: "why-behind-why",
        title: "Why Behind the Why",
        shortDescription: "Peel emotional layers to find the real trigger and calm yourself fast.",
        microDescription: "Find the real trigger fast",
        articlePath: "/articles/why-behind-why",
        icon: Brain,
        layer: 1,
    },
    {
        slug: "why-chain",
        title: "The Why Chain",
        shortDescription: "Dismantle irrational fear by turning vague anxiety into clear, workable meaning.",
        microDescription: "Dismantle irrational fear systematically",
        articlePath: "/articles/why-chain",
        icon: Zap,
        layer: 1,
    },
    {
        slug: "holding-of-yourself",
        title: "Holding of Yourself",
        shortDescription: "Build self-worth and confidence by adopting the stance: I'm bigger than that.",
        microDescription: "I'm bigger than that",
        articlePath: "/articles/holding-of-yourself",
        icon: Shield,
        layer: 2,
    },
    {
        slug: "reframe-playbook",
        title: "The Reframe Playbook",
        shortDescription: "Build a toolbox of reframing methods to respond to emotional thoughts and restore regulation.",
        microDescription: "Emotional thought response toolbox",
        articlePath: "/articles/reframe-playbook",
        icon: Target,
        layer: 3,
    },
    {
        slug: "counter-emotion",
        title: "Counter-Emotion",
        shortDescription: "Use emotional energy strategically to overcome rumination, temptation, and self-sabotage.",
        microDescription: "Strategic emotional energy use",
        articlePath: "/articles/counter-emotion",
        icon: Target,
        layer: 3,
    },
    {
        slug: "humor-regulation",
        title: "Humor Regulation",
        shortDescription: "Shrink fear, anger, and shame by reducing emotional weight through constructive mockery.",
        microDescription: "Shrink fear through mockery",
        articlePath: "/articles/humor-regulation",
        icon: Lightbulb,
        layer: 3,
    },
    {
        slug: "visualization",
        title: "Visualization",
        shortDescription: "Mentally rehearse difficult situations so your nervous system responds with regulated behavior instead of automatic reactions.",
        microDescription: "Rehearse before pressure hits",
        articlePath: "/articles/visualization",
        icon: Eye,
        layer: 4,
    },
    {
        slug: "schedule-contemplation",
        title: "Schedule Contemplation",
        shortDescription: "Build a living schedule that aligns with priorities and reduces decision fatigue.",
        microDescription: "Living schedules that adapt",
        articlePath: "/articles/schedule-contemplation",
        icon: Calendar,
        layer: 5,
    },
];
