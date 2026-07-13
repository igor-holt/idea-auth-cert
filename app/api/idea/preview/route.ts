import { NextRequest, NextResponse } from 'next/server';
import { ideaData, calculateBaseline } from '@/lib/baseline-calc/idea-data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, raw_text } = body;

    if (!raw_text || raw_text.trim().length < 10) {
      return NextResponse.json(
        { error: 'raw_text must be at least 10 characters' },
        { status: 400 }
      );
    }

    // In production: run full analysis pipeline + baseline calc
    // Here we use the spec data + mock adjustment
    const baseline = calculateBaseline(raw_text);

    const preview = {
      as_of: new Date().toISOString().split('T')[0],
      idea: {
        title: title || "Untitled Idea",
        raw_text,
        categories: ideaData.idea.categories, // Could be inferred in prod
        novelty_score_0to100: ideaData.idea.novelty_score_0to100,
        influence_score_0to100: ideaData.idea.influence_score_0to100,
        originality_validity_score_0to100: ideaData.idea.originality_validity_score_0to100,
      },
      baseline,
      service: ideaData.service,
      blockchain: ideaData.blockchain,
      note: "This is a demonstration preview using the reference idea data. Real-time analysis would vary.",
    };

    return NextResponse.json(preview);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    );
  }
}
