export const studentProfile = {
    id: "ST-99281",
    name: "Alex Rivera",
    currentFocus: "Molecular Genetics",
    overallMastery: 0.65,
    learningVelocity: "High",
    retentionIndex: 0.82,
    knowledgeGraph: [
        {
            id: "topic-1",
            topic: "Central Dogma",
            mastery: 1.0,
            status: "MASTERED",
            x: 300, y: 300 // Coordinates for graph visualization
        },
        {
            id: "topic-2",
            topic: "DNA Structure",
            mastery: 0.95,
            status: "MASTERED",
            x: 150, y: 450
        },
        {
            id: "topic-3",
            topic: "Transcription",
            mastery: 0.88,
            status: "MASTERED",
            x: 450, y: 450
        },
        {
            id: "topic-4",
            topic: "CRISPR-Cas9",
            mastery: 0.4,
            status: "IN_PROGRESS",
            weakness: "Experimental Design",
            nextAction: "Review: Off-target effects",
            x: 600, y: 300
        },
        {
            id: "topic-5",
            topic: "Bioethics",
            mastery: 0.0,
            status: "LOCKED",
            prereqMissing: "CRISPR-Cas9",
            x: 750, y: 150
        }
    ],
    radarData: [
        { subject: 'Recall', A: 120, fullMark: 150 },
        { subject: 'Analysis', A: 98, fullMark: 150 },
        { subject: 'Experiment', A: 65, fullMark: 150 },
        { subject: 'Synthesis', A: 85, fullMark: 150 },
        { subject: 'Ethics', A: 45, fullMark: 150 },
    ]
};
