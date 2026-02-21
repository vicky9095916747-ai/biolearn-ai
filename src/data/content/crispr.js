export const crisprModule = {
    id: "BIO-MOD-042",
    title: "CRISPR-Cas9 Gene Editing",
    prerequisites: ["DNA Structure", "RNA Function", "Restriction Enzymes"],
    summary: "CRISPR-Cas9 is a genome editing tool derived from bacterial immune systems. It determines *where* to cut DNA using a guide RNA (gRNA) and *how* to cut it using the Cas9 enzyme.",
    sections: [
        {
            id: "intro",
            title: "The Molecular Scissors",
            content: "Imagine a pair of molecular scissors (Cas9) that can be programmed to cut any specific sequence of DNA. This programming is done by a 'guide' molecule (gRNA) that matches the target DNA sequence.",
            analogy: "Think of Cas9 as a guided missile system. The warhead is the enzyme, but it needs GPS coordinates (gRNA) to find the target bunker (gene)."
        },
        {
            id: "mechanism",
            title: "Mechanism of Action",
            content: "1. gRNA binds to Cas9.\n2. Complex scans DNA for PAM sequence.\n3. gRNA hybridizes with target DNA.\n4. Cas9 induces a double-strand break."
        }
    ],
    quiz: [
        {
            id: 1,
            tier: "CONCEPTUAL",
            question: "What is the primary function of the guide RNA (gRNA)?",
            options: [
                "To cut the DNA",
                "To synthesize new DNA",
                "To guide Cas9 to the specific DNA sequence",
                "To repair double-strand breaks"
            ],
            correctAnswer: 2,
            feedback: {
                correct: "Correct! The gRNA acts as the GPS.",
                incorrect: "Remember, Cas9 is the clutter/scissor. The RNA provides the address."
            }
        },
        {
            id: 2,
            tier: "ANALYTICAL",
            question: "A researcher designs a gRNA with 5 mismatches. Efficiency drops to 5%. Why?",
            options: [
                "Cas9 ran out of energy",
                "Mismatches prevent stable binding of gRNA to DNA",
                "The cell rejected the gRNA",
                "The PAM sequence was missing"
            ],
            correctAnswer: 1,
            feedback: {
                correct: "Excellent. Specificity is key for binding energy.",
                incorrect: "Think about how Velcro works. If hooks don't align, it won't stick."
            }
        },
        {
            id: 3,
            tier: "EXPERIMENTAL",
            question: "You observe off-target effects in *E. coli*. How do you improve specificity?",
            options: [
                "Increase Cas9 concentration",
                "Use a High-Fidelity Cas9 variant",
                "Extend incubation time",
                "Remove the gRNA"
            ],
            correctAnswer: 1,
            feedback: {
                correct: "Spot on. HiFi variants are engineered to hold DNA less tightly, reducing off-target binding.",
                incorrect: "Increasing concentration often *increases* off-target effects!"
            }
        }
    ]
};
