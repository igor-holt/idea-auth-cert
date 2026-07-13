'use client';

import React, { useState } from 'react';
import CertRenderer from '@/components/cert-renderer/CertRenderer';
import { ideaData } from '@/lib/baseline-calc/idea-data';

interface PreviewData {
  as_of: string;
  idea: any;
  baseline: any;
  service?: any;
  blockchain?: any;
  note?: string;
}

interface CertificateData {
  certificate_id: string;
  issued_at: string;
  idea: any;
  baseline: any;
  blockchain: any;
  metadata?: any;
  verification_url?: string;
}

export default function IdeaAuthCertLanding() {
  const [step, setStep] = useState<'input' | 'preview' | 'certificate'>('input');
  const [title, setTitle] = useState(ideaData.idea.title);
  const [rawText, setRawText] = useState(ideaData.idea.raw_text);
  const [previewData, setPreviewData] = useState<PreviewData | null>(null);
  const [certificateData, setCertificateData] = useState<CertificateData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMinted, setIsMinted] = useState(false);
  const [walletAddress, setWalletAddress] = useState('0xDemoUser...Soulbound');
  const [activeTab, setActiveTab] = useState<'visual' | 'markdown' | 'metadata'>('visual');

  // Memory feature: in-memory store of previously minted certificates (client-side only)
  // This fulfills "Memory on" while keeping the core service stateless/ephemeral as specified
  const [memory, setMemory] = useState<CertificateData[]>([]);

  const handlePreview = async () => {
    if (!rawText.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/idea/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, raw_text: rawText }),
      });
      const data = await res.json();
      setPreviewData(data);
      setStep('preview');
    } catch (err) {
      console.error(err);
      // Fallback to local data for demo
      setPreviewData({
        ...ideaData,
        note: "Using offline demo data (API call simulated)",
      } as any);
      setStep('preview');
    }
    setIsLoading(false);
  };

  const handleMintCertificate = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/idea/certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          raw_text: rawText,
          wallet_address: walletAddress,
        }),
      });
      const data = await res.json();
      setCertificateData(data);
      setMemory(prev => [data, ...prev].slice(0, 5)); // Keep last 5 in memory
      setStep('certificate');
      setIsMinted(true);
    } catch (err) {
      console.error(err);
      // Fallback demo certificate
      const fallbackCert = {
        certificate_id: `idea-auth-demo-${Date.now()}`,
        issued_at: new Date().toISOString(),
        idea: {
          title,
          raw_text: rawText,
          categories: ideaData.idea.categories,
          scores: {
            novelty: ideaData.idea.novelty_score_0to100,
            influence: ideaData.idea.influence_score_0to100,
            originality_validity: ideaData.idea.originality_validity_score_0to100,
          },
        },
        baseline: ideaData.baseline,
        blockchain: {
          ...ideaData.blockchain,
          verification_hash: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
          simulated_mint: true,
          soulbound_to: walletAddress,
        },
      } as any;
      setCertificateData(fallbackCert);
      setMemory(prev => [fallbackCert, ...prev].slice(0, 5));
      setStep('certificate');
      setIsMinted(true);
    }
    setIsLoading(false);
  };

  const resetFlow = () => {
    setStep('input');
    setPreviewData(null);
    setCertificateData(null);
    setIsMinted(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Top Nav */}
      <nav className="border-b border-white/10 bg-zinc-950/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-black font-bold text-lg tracking-tighter">IA</span>
            </div>
            <div>
              <div className="font-semibold tracking-tight">Idea Auth Cert</div>
              <div className="text-[10px] text-white/50 -mt-1">PROVE YOU HAD IT FIRST</div>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#how" className="hover:text-white/80 transition-colors">How it works</a>
            <a href="#verify" className="hover:text-white/80 transition-colors">Verify</a>
            <button 
              onClick={resetFlow}
              className="px-4 py-1.5 text-xs border border-white/30 hover:bg-white/5 rounded-full transition-colors"
            >
              Start Over
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 text-xs tracking-[2px] mb-6 border border-white/10">
          DECENTRALIZED • STATELESS • CRYPTO-NATIVE
        </div>
        
        <h1 className="text-7xl font-bold tracking-tighter leading-none mb-4">
          Prove You Had It First.
        </h1>
        <p className="max-w-2xl mx-auto text-2xl text-white/70 tracking-tight">
          Cryptographic timestamp + Soulbound authorship certificate for your ideas.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-10">
          <button 
            onClick={() => document.getElementById('funnel')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white text-black font-semibold rounded-2xl text-lg hover:bg-white/90 active:scale-[0.985] transition-all"
          >
            Certify Your Idea →
          </button>
          <button 
            onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border border-white/40 hover:bg-white/5 rounded-2xl text-lg transition-all"
          >
            See the Demo
          </button>
        </div>

        <div className="mt-8 text-xs text-white/40 tracking-widest">
          POWERED BY NEXT.JS 15 • IPFS • SOULBOUND TOKENS
        </div>
      </div>

      {/* Benefits / Positioning */}
      <div className="border-y border-white/10 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 text-center">
          {[
            { icon: "🛡️", title: "Defensive Publication", desc: "Immutable cryptographic proof of priority and authorship" },
            { icon: "📊", title: "Context-Aware Scoring", desc: "Baseline frontier positioning using weighted domain proxies" },
            { icon: "🔗", title: "Crypto-Native", desc: "Soulbound tokens + IPFS metadata for verifiable on-chain claims" },
          ].map((b, i) => (
            <div key={i} className="space-y-3">
              <div className="text-4xl">{b.icon}</div>
              <div className="font-semibold text-xl tracking-tight">{b.title}</div>
              <p className="text-white/60 text-sm max-w-xs mx-auto">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* MICRO FUNNEL */}
      <div id="funnel" className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <div className="uppercase tracking-[4px] text-xs text-white/50 mb-2">MICRO FUNNEL</div>
          <div className="text-4xl font-bold tracking-tighter">Input → Preview → Mint</div>
        </div>

        {/* Stepper */}
        <div className="flex justify-center mb-10">
          {['Input Idea', 'Preview Context', 'Mint Cert'].map((label, idx) => {
            const s = idx + 1;
            const currentStepNum = step === 'input' ? 1 : step === 'preview' ? 2 : 3;
            return (
              <div key={idx} className="flex items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-mono border-2 transition-all
                  ${currentStepNum >= s ? 'bg-white text-black border-white' : 'border-white/30 text-white/40'}`}>
                  {s}
                </div>
                {idx < 2 && <div className={`w-16 h-px mx-2 ${currentStepNum > s ? 'bg-white' : 'bg-white/20'}`} />}
              </div>
            );
          })}
        </div>

        {/* INPUT STEP */}
        {step === 'input' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8 md:p-10">
              <div className="mb-6">
                <label className="block text-xs tracking-widest text-white/50 mb-2">IDEA TITLE</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-black border border-white/20 focus:border-white/60 rounded-2xl px-6 py-4 text-xl placeholder:text-white/30 focus:outline-none transition-colors"
                  placeholder="Decentralized Peer-to-Peer Energy Trading Protocol"
                />
              </div>

              <div>
                <label className="block text-xs tracking-widest text-white/50 mb-2">RAW IDEA TEXT</label>
                <textarea
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  rows={8}
                  className="w-full bg-black border border-white/20 focus:border-white/60 rounded-3xl px-6 py-5 text-[15px] leading-relaxed placeholder:text-white/30 focus:outline-none font-light resize-y transition-colors"
                  placeholder="Describe your idea in detail..."
                />
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={handlePreview}
                  disabled={isLoading || !rawText.trim()}
                  className="px-10 py-4 bg-white disabled:bg-white/60 text-black font-semibold rounded-2xl flex items-center gap-3 active:scale-[0.985] transition-all disabled:cursor-not-allowed"
                >
                  {isLoading ? 'ANALYZING...' : 'PREVIEW CONTEXT & SCORES'}
                  <span className="text-xl">→</span>
                </button>
              </div>
              <p className="text-center text-[10px] text-white/40 mt-4 tracking-widest">
                STATELESS • NO DATA PERSISTED • DEMO USES REFERENCE MODEL
              </p>
            </div>
          </div>
        )}

        {/* PREVIEW STEP */}
        {step === 'preview' && previewData && (
          <div className="space-y-8">
            <div className="text-center">
              <div className="inline-block px-4 py-1 bg-emerald-500/10 text-emerald-400 text-xs tracking-[2px] rounded-full mb-3">ANALYSIS COMPLETE</div>
              <h2 className="text-4xl font-bold tracking-tighter">Context-Aware Preview</h2>
              <p className="text-white/60 mt-2">Your idea positioned against current technology and societal frontiers</p>
            </div>

            {/* Scores */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {[
                { label: 'NOVELTY', score: previewData.idea.novelty_score_0to100, note: 'Strong differentiation' },
                { label: 'INFLUENCE', score: previewData.idea.influence_score_0to100, note: 'High ecosystem impact' },
                { label: 'ORIGINALITY', score: previewData.idea.originality_validity_score_0to100, note: 'Solid foundation' },
              ].map((s, i) => (
                <div key={i} className="bg-zinc-900 border border-white/10 rounded-3xl p-7">
                  <div className="text-xs tracking-[3px] text-white/50">{s.label}</div>
                  <div className="mt-3 flex items-end gap-2">
                    <span className="text-7xl font-bold tabular-nums tracking-tighter">{s.score}</span>
                    <span className="text-white/40 text-2xl mb-2">/100</span>
                  </div>
                  <div className="text-emerald-400 text-sm mt-1">{s.note}</div>
                </div>
              ))}
            </div>

            {/* Baseline */}
            <div className="max-w-5xl mx-auto bg-zinc-900 border border-white/10 rounded-3xl p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-xs tracking-[3px] text-white/50">BASELINE FRONTIER SCORE</div>
                  <div className="text-5xl font-bold tabular-nums tracking-tighter mt-1">{previewData.baseline.domain_frontier_score_0to100}</div>
                </div>
                <div className="text-right text-sm text-white/60">
                  Society: <span className="font-mono text-white">{previewData.baseline.society_score_0to100}/100</span><br />
                  Method: <span className="font-mono">{previewData.baseline.method}</span>
                </div>
              </div>

              <div className="text-xs uppercase tracking-widest text-white/50 mb-3">KEY PROXIES</div>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                {previewData.baseline.evidence.map((ev: any, idx: number) => (
                  <div key={idx} className="bg-black/40 rounded-2xl p-4 border border-white/5">
                    <div className="font-medium text-white/90">{ev.metric}</div>
                    <div className="text-white/60 text-xs mt-1 leading-snug">{ev.proxy}</div>
                    <div className="text-[10px] text-white/40 mt-2">{ev.confidence}</div>
                  </div>
                ))}
              </div>
            </div>

            {previewData.note && (
              <p className="text-center text-xs text-amber-400/70">{previewData.note}</p>
            )}

            <div className="flex justify-center gap-4 pt-4">
              <button onClick={resetFlow} className="px-8 py-3 border border-white/30 rounded-2xl hover:bg-white/5 transition-colors">← Edit Idea</button>
              <button 
                onClick={handleMintCertificate} 
                disabled={isLoading}
                className="px-10 py-3 bg-white text-black font-semibold rounded-2xl flex items-center gap-2 active:bg-white/90 disabled:opacity-60"
              >
                {isLoading ? 'GENERATING CERTIFICATE...' : 'MINT SOULBOUND CERTIFICATE →'}
              </button>
            </div>
          </div>
        )}

        {/* CERTIFICATE STEP */}
        {step === 'certificate' && certificateData && (
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="text-center">
              <div className="text-emerald-400 text-sm tracking-[3px] mb-2">CERTIFICATE ISSUED</div>
              <h2 className="text-5xl font-bold tracking-tighter">Your Idea is Now Proven.</h2>
            </div>

            {/* Tabs */}
            <div className="flex justify-center border-b border-white/10">
              {(['visual', 'markdown', 'metadata'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`px-8 py-3 text-sm font-medium border-b-2 transition-all ${activeTab === t ? 'border-white text-white' : 'border-transparent text-white/50 hover:text-white/80'}`}
                >
                  {t === 'visual' && 'VISUAL CERTIFICATE'}
                  {t === 'markdown' && 'MARKDOWN'}
                  {t === 'metadata' && 'BLOCKCHAIN METADATA'}
                </button>
              ))}
            </div>

            {/* Visual Renderer */}
            {activeTab === 'visual' && (
              <CertRenderer 
                data={certificateData} 
                onMint={handleMintCertificate} 
                isMinted={isMinted} 
              />
            )}

            {/* Markdown Tab */}
            {activeTab === 'markdown' && (
              <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8 font-mono text-sm overflow-auto max-h-[600px] relative">
                <button 
                  onClick={() => copyToClipboard(`# ${certificateData.idea.title}\n\n${certificateData.idea.raw_text}\n\n...`)}
                  className="absolute top-6 right-6 text-xs px-3 py-1 bg-white/10 hover:bg-white/20 rounded"
                >
                  COPY
                </button>
                <pre className="whitespace-pre-wrap text-white/80 leading-relaxed">
{`# IDEA AUTHENTICITY CERTIFICATE

**Certificate ID:** ${certificateData.certificate_id}
**Issued:** ${new Date(certificateData.issued_at).toLocaleDateString()}

## IDEA
**${certificateData.idea.title}**

${certificateData.idea.raw_text}

## SCORES
- Novelty: ${certificateData.idea.scores?.novelty || ideaData.idea.novelty_score_0to100}/100
- Influence: ${certificateData.idea.scores?.influence || ideaData.idea.influence_score_0to100}/100
- Originality & Validity: ${certificateData.idea.scores?.originality_validity || ideaData.idea.originality_validity_score_0to100}/100

## BASELINE
Society: ${certificateData.baseline.society_score_0to100}/100
Domain Frontier: ${certificateData.baseline.domain_frontier_score_0to100}/100

## BLOCKCHAIN
${JSON.stringify(certificateData.blockchain, null, 2)}
`}
                </pre>
              </div>
            )}

            {/* Metadata Tab */}
            {activeTab === 'metadata' && (
              <div className="bg-black border border-white/10 rounded-3xl p-8 font-mono text-xs overflow-auto max-h-[500px]">
                <pre className="text-emerald-400/90 whitespace-pre-wrap">
                  {JSON.stringify(certificateData, null, 2)}
                </pre>
                <button 
                  onClick={() => copyToClipboard(JSON.stringify(certificateData, null, 2))}
                  className="mt-4 text-xs px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg"
                >
                  COPY JSON METADATA
                </button>
              </div>
            )}

            {/* Verification Flow */}
            <div id="verify" className="max-w-3xl mx-auto pt-8 border-t border-white/10">
              <div className="text-center mb-6">
                <div className="text-xs tracking-[3px] text-white/50">VERIFICATION FLOW</div>
                <div className="font-semibold mt-1">Text → Hash → On-Chain Lookup → IPFS → Integrity Check</div>
              </div>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                {certificateData.blockchain.verification_flow?.split(' -> ').map((step: string, i: number) => (
                  <div key={i} className="px-4 py-2 bg-white/5 rounded-full border border-white/10 font-mono">{step}</div>
                ))}
              </div>
              <p className="text-center text-[10px] text-white/40 mt-6 max-w-md mx-auto">
                In production this would query a smart contract + IPFS gateway. 
                The Soulbound Token is permanently bound to the submitter's wallet.
              </p>
            </div>

            <div className="text-center pt-6">
              <button onClick={resetFlow} className="text-sm text-white/60 hover:text-white underline underline-offset-4">
                Certify another idea →
              </button>
            </div>

            {/* Memory Panel - "Memory on" feature */}
            {memory.length > 0 && (
              <div className="max-w-4xl mx-auto mt-12 border border-white/10 rounded-3xl p-8 bg-zinc-900/50">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-xs tracking-[3px] text-emerald-400">MEMORY ON</div>
                    <div className="text-2xl font-semibold tracking-tight">Session Memory ({memory.length})</div>
                  </div>
                  <button 
                    onClick={() => setMemory([])} 
                    className="text-xs px-4 py-2 border border-white/20 hover:bg-white/5 rounded-full"
                  >
                    Clear Memory
                  </button>
                </div>
                <div className="space-y-3">
                  {memory.map((mem, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => {
                        setCertificateData(mem);
                        setStep('certificate');
                        setActiveTab('visual');
                      }}
                      className="flex items-center justify-between bg-black/40 hover:bg-white/5 border border-white/10 rounded-2xl px-6 py-4 cursor-pointer transition-all group"
                    >
                      <div>
                        <div className="font-medium text-white/90 group-hover:text-white">{mem.idea.title}</div>
                        <div className="text-xs text-white/50 font-mono mt-0.5">{mem.certificate_id}</div>
                      </div>
                      <div className="text-right text-xs text-white/40">
                        {new Date(mem.issued_at).toLocaleDateString()}<br />
                        <span className="text-emerald-400/70">Load →</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-white/40 mt-4 text-center">Client-side only • Respects stateless production design • Clears on refresh</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* HOW IT WORKS */}
      <div id="how" className="border-t border-white/10 bg-zinc-900/70 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-xs tracking-[4px] text-white/50">THE PROTOCOL</div>
            <h3 className="text-4xl font-bold tracking-tighter mt-2">How Idea Auth Cert Works</h3>
          </div>

          <div className="space-y-8 text-lg">
            {[
              ["1. Submit", "Enter your idea title and description. The system performs a stateless analysis using frontier-weighted proxies (energy, compute, AI, materials, networks, quantum)."],
              ["2. Preview", "Instantly receive novelty, influence, and originality scores plus baseline societal and domain-frontier context. Understand where your idea sits in the current technology landscape."],
              ["3. Mint", "Generate a Soulbound Token (SBT) anchored to IPFS. The certificate includes cryptographic hash, metadata, and verifiable proof of authorship at a specific point in time."],
              ["4. Verify", "Anyone can validate the claim using the on-chain record + IPFS content hash comparison. Perfect for defensive publication, prior art, or collaboration provenance."],
            ].map(([title, desc], i) => (
              <div key={i} className="flex gap-6">
                <div className="font-mono text-4xl text-white/20 w-12 flex-shrink-0">{title.split('.')[0]}</div>
                <div>
                  <div className="font-semibold tracking-tight mb-1">{title}</div>
                  <p className="text-white/70 text-[15px] leading-snug">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-xs text-white/40">
        <div>Idea Auth Cert • Stateless Ephemeral Service • Recommended Stack: Next.js 15 + TypeScript + Tailwind</div>
        <div className="mt-1">Demo built from reference specification • 2025-12-19 idea data</div>
        <div className="mt-4 text-[10px]">This is a functional demonstration. Real deployment would integrate live IPFS pinning and EVM-compatible SBT contracts.</div>
      </footer>
    </div>
  );
}
