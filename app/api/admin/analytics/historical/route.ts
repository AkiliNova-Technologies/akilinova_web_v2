import { BetaAnalyticsDataClient } from '@google-analytics/data';
import { NextResponse, NextRequest } from 'next/server';
import { analyticsLimiter } from '@/lib/rate-limiter';

const analyticsDataClient = new BetaAnalyticsDataClient({
  credentials: {
    client_email: process.env.GA_CLIENT_EMAIL,
    private_key: process.env.GA_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  },
});

export async function GET(request: NextRequest) {
  // 1. Extract the client&apos;s IP address to isolate rate limiting per unique user
  const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
  
  try {
    // 2. Enforce the rate limiting threshold rule: Max 5 requests per minute per IP
    await analyticsLimiter.check(5, ip);
  } catch {
    return NextResponse.json(
      { 
        error: "Too Many Requests", 
        details: "You&apos;ve hit the historical tracking update quota threshold. Please wait 60 seconds before retrying." 
      }, 
      { 
        status: 429,
        headers: {
          'Retry-After': '60',
          'Content-Type': 'application/json'
        }
      }
    );
  }

  // 3. Rate limiting check cleared safely — proceed with the Google Analytics core reporting engine call
  try {
    const [response] = await analyticsDataClient.runReport({
      property: `properties/${process.env.GA_PROPERTY_ID}`,
      dateRanges: [{ startDate: '90daysAgo', endDate: 'today' }],
      dimensions: [{ name: 'date' }, { name: 'deviceCategory' }],
      metrics: [{ name: 'screenPageViews' }],
    });

    const timelineMap: Record<string, { date: string; desktop: number; mobile: number }> = {};
    let aggregateViews = 0;

    response.rows?.forEach((row) => {
      const rawDate = row.dimensionValues?.[0]?.value || ''; 
      const formattedDate = `${rawDate.slice(0,4)}-${rawDate.slice(4,6)}-${rawDate.slice(6,8)}`;
      const device = row.dimensionValues?.[1]?.value?.toLowerCase() || 'desktop';
      const views = parseInt(row.metricValues?.[0]?.value || '0', 10);

      aggregateViews += views;

      if (!timelineMap[formattedDate]) {
        timelineMap[formattedDate] = { date: formattedDate, desktop: 0, mobile: 0 };
      }
      if (device === 'mobile') timelineMap[formattedDate].mobile += views;
      else timelineMap[formattedDate].desktop += views;
    });

    const timelineData = Object.values(timelineMap).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return NextResponse.json({ aggregateViews, timelineData });
  } catch (err: unknown) {
    console.error("HISTORICAL NODE APP CRASH:", err);
    return NextResponse.json(
      { 
        error: "Google Client Failure", 
        details: err.message 
      }, 
      { status: 500 }
    );
  }
}