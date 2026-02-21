// Simulated Socratic AI responses keyed by topic keywords
export const socraticResponses = {
    default: [
        { type: 'question', text: "Before I answer directly — what do you already know about this topic? Walk me through your current understanding." },
        { type: 'hint', text: "Think about how this concept connects to what you've already mastered. What fundamentals might be relevant here?" },
        { type: 'info', text: "Interesting perspective! Let me guide you a bit further. What would happen if this mechanism failed?" },
    ],
    crispr: [
        { type: 'question', text: "Great question about CRISPR! First, tell me — what do you think the 'guide' in guide RNA (gRNA) actually *guides*?" },
        { type: 'hint', text: "Think about it like a GPS system. If gRNA provides the coordinates, what is the 'vehicle' that does the work?" },
        { type: 'answer', text: "Spot on! The Cas9 enzyme (the 'scissors') follows the gRNA's directions to the target DNA sequence, where it makes a precise double-strand break." },
    ],
    dna: [
        { type: 'question', text: "Excellent! Before I explain, can you identify which bases are purines and which are pyrimidines? Does that distinction affect pairing?" },
        { type: 'hint', text: "Remember Chargaff's rules: A always pairs with T, G always pairs with C. Why do you think this complementarity is essential?" },
        { type: 'answer', text: "Correct! This base-pair complementarity is what makes DNA replication so accurate — each strand serves as a template for a new strand." },
    ],
    transcription: [
        { type: 'question', text: "Before I explain transcription, tell me — why do you think cells don't use DNA directly to make proteins?" },
        { type: 'hint', text: "Consider: DNA is the 'master copy' stored safely in the nucleus. What are the advantages of making a temporary working copy (mRNA)?" },
        { type: 'answer', text: "Exactly! mRNA acts as a disposable messenger, protecting the original DNA and allowing the cell to regulate protein production dynamically." },
    ],
    bioethics: [
        { type: 'question', text: "Fascinating ethical territory! First — what do you think the key difference is between somatic gene therapy and germline editing?" },
        { type: 'hint', text: "One type of edit affects only the patient. The other affects *every subsequent generation*. How should that change our ethical calculus?" },
        { type: 'answer', text: "Precisely. Germline editing raises concerns about consent (future generations can't consent), equity (who has access?), and unforeseen consequences." },
    ]
};

export function getAIResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    let responseSet = socraticResponses.default;

    if (msg.includes('crispr') || msg.includes('cas9') || msg.includes('guide rna') || msg.includes('grna')) {
        responseSet = socraticResponses.crispr;
    } else if (msg.includes('dna') || msg.includes('base pair') || msg.includes('double helix') || msg.includes('nucleotide')) {
        responseSet = socraticResponses.dna;
    } else if (msg.includes('transcription') || msg.includes('mrna') || msg.includes('rna polymerase') || msg.includes('translation')) {
        responseSet = socraticResponses.transcription;
    } else if (msg.includes('ethic') || msg.includes('moral') || msg.includes('germline') || msg.includes('gene therapy')) {
        responseSet = socraticResponses.bioethics;
    }

    const picked = responseSet[Math.floor(Math.random() * responseSet.length)];
    return picked;
}
