// Pre-populated data from the provided specification for demo purposes
// In production this would come from API analysis + baseline calculation

export const ideaData = {
  as_of: "2025-12-19",
  idea: {
    title: "Decentralized Peer-to-Peer Energy Trading Protocol",
    raw_text: "A protocol leveraging IoT smart meters and blockchain to enable direct, real-time energy sales between prosumers and consumers, bypassing central utility intermediaries. Utilizes Zero-Knowledge Proofs to verify grid stability contributions.",
    categories: ["Energy Tech", "Blockchain", "Smart Grid"],
    novelty_score_0to100: 75,
    influence_score_0to100: 85,
    originality_validity_score_0to100: 70,
  },
  baseline: {
    society_score_0to100: 38,
    domain_frontier_score_0to100: 65,
    method: "weighted_proxies_v1",
    weights: {
      energy: 25,
      compute: 25,
      algorithms: 15,
      materials: 15,
      networks: 10,
      quantum: 10,
    },
    evidence: [
      { metric: "Energy", proxy: "Renewables mix high, Fusion pilots > Q1", confidence: "med-high" },
      { metric: "Compute", proxy: "2nm standard, Neuromorphic emerging", confidence: "high" },
      { metric: "AI", proxy: "Reasoning agents >90% reliability", confidence: "high" },
    ],
  },
  certificate: {
    markdown_template_ref: "idea_certificate.md",
    metadata_schema_ref: "idea_auth_metadata.json",
  },
  service: {
    recommended_stack: "Next.js 15 (App Router) + TypeScript + Tailwind",
    endpoints: ["POST /api/idea/preview", "POST /api/idea/certificate"],
    data_model: "Stateless / Ephemeral",
    privacy_notes: "No DB persistence of user ideas. Logs metadata only.",
  },
  blockchain: {
    anchoring_strategy: "IPFS Metadata + ERC-721/SBT Mint",
    token_standard_hint: "Soulbound (SBT) preferred for authorship",
    verification_flow: "Text -> Hash -> Chain Lookup -> IPFS Metadata -> Hash Compare",
  },
  funnel: {
    landing_outline: "Hero: Prove You Had It First. Benefits: Defensive Pub, Context Aware, Crypto-Native.",
    micro_funnel_steps: ["Input Idea", "Preview Context", "Mint Cert"],
    social_snippets: ["2025-12-19 Tech Score: 38/100. Certify your idea now."],
  },
};

export type IdeaData = typeof ideaData;

// Simple mock baseline calculator for new ideas (demo only)
export function calculateBaseline(ideaText: string) {
  // In real system this would call weighted_proxies model
  // Here we return the fixed demo values for consistency with the spec
  const length = ideaText.length;
  const complexityBonus = Math.min(Math.floor(length / 20), 15);

  return {
    society_score_0to100: Math.max(30, 38 + Math.floor(complexityBonus / 2)),
    domain_frontier_score_0to100: Math.min(95, 65 + complexityBonus),
    method: "weighted_proxies_v1 (demo)",
    weights: ideaData.baseline.weights,
    evidence: ideaData.baseline.evidence,
    note: "Scores are illustrative. Production version uses advanced frontier modeling.",
  };
}
