'use client';

import React from 'react';
import { ideaData } from '@/lib/baseline-calc/idea-data'; // We'll create this

interface CertRendererProps {
  data?: any;
  onMint?: () => void;
  isMinted?: boolean;
}

export default function CertRenderer({ data = ideaData, onMint, isMinted = false }: CertRendererProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white border-2 border-gray-900 shadow-2xl rounded-lg overflow-hidden print:shadow-none print:border print:rounded-none">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-black text-white px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xl">IA</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">IDEA AUTH CERTIFICATE</h1>
                <p className="text-gray-400 text-sm">Cryptographic Proof of Origin</p>
              </div>
            </div>
          </div>
          <div className="text-right text-sm">
            <div className="font-mono text-xs text-gray-400">CERT-ID</div>
            <div className="font-mono text-white">{data.certificate_id || 'idea-auth-20251219-p2p-energy-001'}</div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-emerald-50 border-b border-emerald-200 px-8 py-3 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-emerald-700">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="font-medium">SOULBOUND • NON-TRANSFERABLE</span>
        </div>
        <div className="text-emerald-600 font-mono text-xs">
          ANCHORED • {formatDate(data.as_of || '2025-12-19')}
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Idea Section */}
        <div>
          <div className="uppercase tracking-[3px] text-xs font-semibold text-gray-500 mb-2">IDEA</div>
          <h2 className="text-3xl font-bold text-gray-900 leading-tight tracking-tight">
            {data.idea?.title}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.idea?.categories?.map((cat: string, i: number) => (
              <span key={i} className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="prose prose-gray max-w-none">
          <p className="text-lg text-gray-700 leading-relaxed">
            {data.idea?.raw_text}
          </p>
        </div>

        {/* Scores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="text-xs uppercase tracking-widest text-gray-500">NOVELTY</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-bold tabular-nums text-gray-900">{data.idea?.novelty_score_0to100}</span>
              <span className="text-gray-400">/100</span>
            </div>
            <div className="mt-1 text-sm text-emerald-600 font-medium">Strong differentiation</div>
          </div>
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="text-xs uppercase tracking-widest text-gray-500">INFLUENCE</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-bold tabular-nums text-gray-900">{data.idea?.influence_score_0to100}</span>
              <span className="text-gray-400">/100</span>
            </div>
            <div className="mt-1 text-sm text-emerald-600 font-medium">High ecosystem impact</div>
          </div>
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="text-xs uppercase tracking-widest text-gray-500">ORIGINALITY & VALIDITY</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-bold tabular-nums text-gray-900">{data.idea?.originality_validity_score_0to100}</span>
              <span className="text-gray-400">/100</span>
            </div>
            <div className="mt-1 text-sm text-amber-600 font-medium">Solid with refinement opportunity</div>
          </div>
        </div>

        {/* Baseline Context */}
        <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="uppercase tracking-[3px] text-xs font-semibold text-gray-500 mb-2">BASELINE CONTEXT</div>
              <div className="text-lg font-semibold text-gray-900">Domain Frontier Positioning</div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-gray-900 tabular-nums">{data.baseline?.domain_frontier_score_0to100}</div>
              <div className="text-xs text-gray-500 -mt-1">/100</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-500 text-xs">SOCIETY SCORE</div>
              <div className="font-semibold text-xl tabular-nums">{data.baseline?.society_score_0to100}/100</div>
            </div>
            <div>
              <div className="text-gray-500 text-xs">METHOD</div>
              <div className="font-mono text-sm">{data.baseline?.method}</div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="text-xs uppercase tracking-widest text-gray-500 mb-2">EVIDENCE PROXIES</div>
            <div className="space-y-2 text-sm">
              {data.baseline?.evidence?.map((ev: any, idx: number) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <span className="font-medium text-gray-700">{ev.metric}:</span>{' '}
                    <span className="text-gray-600">{ev.proxy}</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 bg-white border rounded text-gray-500 whitespace-nowrap">{ev.confidence}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Blockchain Section */}
        <div className="border border-gray-900 rounded-lg p-6 bg-black text-white">
          <div className="uppercase tracking-[3px] text-xs font-semibold text-gray-400 mb-3">BLOCKCHAIN ANCHOR</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div>
              <div className="text-gray-400 text-xs">STRATEGY</div>
              <div className="font-medium">{data.blockchain?.anchoring_strategy}</div>
            </div>
            <div>
              <div className="text-gray-400 text-xs">TOKEN STANDARD</div>
              <div className="font-medium">{data.blockchain?.token_standard_hint}</div>
            </div>
            <div className="md:col-span-2">
              <div className="text-gray-400 text-xs mb-1">VERIFICATION FLOW</div>
              <div className="font-mono text-xs bg-gray-900 p-3 rounded border border-gray-800 leading-relaxed">
                {data.blockchain?.verification_flow}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            Issued by <span className="font-medium text-gray-700">Idea Auth Cert Service</span> • Stateless • Ephemeral
          </div>
          <div className="font-mono">
            {data.as_of} • v1.0
          </div>
        </div>
      </div>

      {/* Actions */}
      {onMint && !isMinted && (
        <div className="border-t bg-gray-50 px-8 py-5 flex justify-end">
          <button
            onClick={onMint}
            className="px-8 py-3 bg-black hover:bg-gray-800 active:bg-black transition-colors text-white font-semibold text-sm rounded-lg flex items-center gap-2"
          >
            MINT SOULBOUND CERTIFICATE
            <span className="text-lg leading-none">→</span>
          </button>
        </div>
      )}

      {isMinted && (
        <div className="border-t bg-emerald-50 px-8 py-5 text-center text-emerald-700 text-sm font-medium">
          ✓ CERTIFICATE MINTED • SOULBOUND TO YOUR WALLET • VERIFIABLE ON-CHAIN
        </div>
      )}
    </div>
  );
}
