import { NextRequest, NextResponse } from 'next/server';
import { ideaData } from '@/lib/baseline-calc/idea-data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, raw_text, wallet_address } = body;

    if (!raw_text) {
      return NextResponse.json({ error: 'raw_text required' }, { status: 400 });
    }

    // Simulate cryptographic operations (in prod: real IPFS upload + on-chain mint)
    const textToHash = `${title || ''}:${raw_text}:${Date.now()}`;
    const encoder = new TextEncoder();
    const data = encoder.encode(textToHash);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const verificationHash = '0x' + hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    const certificate = {
      certificate_id: `idea-auth-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-p2p-energy-demo`,
      issued_at: new Date().toISOString(),
      idea: {
        title: title || ideaData.idea.title,
        raw_text,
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
        verification_hash: verificationHash,
        simulated_mint: true,
        soulbound_to: wallet_address || '0xUserWallet...Demo',
        ipfs_cid: 'bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzci',
      },
      metadata: {
        privacy: ideaData.service.privacy_notes,
        data_model: ideaData.service.data_model,
      },
      verification_url: `/verify/${verificationHash.slice(0, 16)}`, // Simulated
    };

    return NextResponse.json(certificate);
  } catch (error) {
    return NextResponse.json({ error: 'Certificate generation failed' }, { status: 500 });
  }
}
