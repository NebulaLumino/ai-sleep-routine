import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { bedtime, wakeTime, sleepQuality, avgSleepHours, interruptions, exerciseFrequency, caffeineLast, screenTimeBeforeBed, stressLevel, morningEnergy, sleepGoals } = await req.json();
    const prompt = `You are a sleep wellness and morning routine AI. Analyze sleep data and create an optimization plan.

**Sleep Data:**
- Bedtime: ${bedtime || 'not specified'}
- Wake time: ${wakeTime || 'not specified'}
- Sleep quality: ${sleepQuality || 'ok'}
- Average hours: ${avgSleepHours || 'not specified'}
- Night interruptions: ${interruptions || 'not specified'}
- Exercise frequency: ${exerciseFrequency || 'regular'}
- Hours since last caffeine: ${caffeineLast || 'not specified'}
- Screen time before bed: ${screenTimeBeforeBed || 'not specified'} min
- Stress level: ${stressLevel || 'medium'}
- Morning energy: ${morningEnergy || 'medium'}
- Sleep goals: ${sleepGoals || 'not specified'}

Provide:

## 🛏️ Sleep Analysis
- Total sleep duration estimate
- Quality assessment and contributing factors
- Main sleep disruptors identified

## 🌅 Personalized Morning Routine (90 minutes)
- Detailed step-by-step wake-up sequence
- Hydration, movement, and nutrition in the AM
- Energy management for the day ahead

## 🌙 Evening Wind-Down Routine
- 2-hour pre-bed ritual (specific activities)
- Screen reduction strategy
- Relaxation techniques

## 💊 Recommendations
- Supplements to consider (general wellness advice)
- Environmental changes (temperature, light, noise)
- Habit adjustments for better sleep quality

## 📈 Weekly Sleep Goals
- 3 measurable targets with tracking method

Format as clean markdown with emoji. Be practical and specific.`;
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.7 }),
    });
    if (!response.ok) {
      const e = await response.json().catch(() => ({}));
      throw new Error(e.error?.message || `API error ${response.status}`);
    }
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || 'No result generated.' });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Internal error' }, { status: 500 });
  }
}