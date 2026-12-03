import type { ProjectFormValues } from "@/types/project"

export const defaultProjectFormValues: ProjectFormValues = {
    title: "",
    status: "Planning",
    category: "web",

    description: "",
    fullDescription: "",

    technologies: [],

    image: "",

    liveUrl: "",
    serviceType: "",
    githubUrl: "",

    gradient: "from-primary/20 to-primary/5",

    timeline: "",
    teamSize: "",
    launchDate: "",

    challenges: [""],
    solutions: [""],
    impact: [""],
    objectives: [""],

    stackExplanation: {
        ai: "",
        frontend: "",
        backend: "",
        infrastructure: "",
        mobile: "",
        security: "",
        data: "",
        search: "",
        communication: "",
        payments: "",
        video: "",
        cdn: "",
        integrations: "",
    },

    keyFeatures: [""],

    featured: false,

    metrics: {
        users: "",
        revenue: "",
        transactions: "",
        performance: "",
        growth: "",
        savings: "",
        satisfaction: "",
    },

    teamBreakdown: [
        {
            role: "",
            count: 1,
        },
    ],

    detailedTimeline: [
        {
            phase: "",
            duration: "",
            description: "",
        },
    ],

    clientTestimonial: {
        quote: "",
        author: "",
        role: "",
        company: "",
        avatar: "",
    },

    tags: [],

    industry: "",

    projectUrl: "",
    caseStudyUrl: "",
    videoUrl: "",

    screenshots: [],

    awards: [],
    client: "",
    location: "",
    duration: ""
}