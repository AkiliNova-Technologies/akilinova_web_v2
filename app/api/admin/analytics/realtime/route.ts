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
  // 1. Extract client IP to scope rate limiting strictly per user
  const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
  
  try {
    // 2. Enforce token-bucket limit: Max 5 requests per minute per unique client IP
    await analyticsLimiter.check(5, ip);
  } catch {
    return NextResponse.json(
      { 
        error: "Too Many Requests", 
        details: "You&apos;ve hit the real-time tracking update quota threshold. Please wait 60 seconds before retrying." 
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

  // 3. Quota check cleared safely — proceed to pool real-time GA4 report data streams
  try {
    const [response] = await analyticsDataClient.runRealtimeReport({
      property: `properties/${process.env.GA_PROPERTY_ID}`,
      dimensions: [{ name: 'unifiedScreenName' }, { name: 'deviceCategory' }],
      metrics: [{ name: 'activeUsers' }],
    });

    let totalLiveUsers = 0;
    const deviceBreakdown = { desktop: 0, mobile: 0 };
    const pagesMap: Record<string, number> = {};

    response.rows?.forEach((row) => {
      const pageTitle = row.dimensionValues?.[0]?.value || 'Unknown Page';
      const device = row.dimensionValues?.[1]?.value?.toLowerCase() || 'desktop';
      const count = parseInt(row.metricValues?.[0]?.value || '0', 10);

      totalLiveUsers += count;
      if (device === 'mobile') deviceBreakdown.mobile += count;
      else deviceBreakdown.desktop += count;

      pagesMap[pageTitle] = (pagesMap[pageTitle] || 0) + count;
    });

    const pageBreakdown = Object.entries(pagesMap).map(([pageTitle, activeUsers], idx) => ({
      id: `live-row-${idx}`,
      pageTitle,
      activeUsers,
    })).sort((a, b) => b.activeUsers - a.activeUsers);

    return NextResponse.json({ totalLiveUsers, deviceBreakdown, pageBreakdown });
  } catch (err: unknown) {
    console.error("REALTIME NODE APP CRASH:", err);
    return NextResponse.json(
      { 
        error: "Google Client Failure", 
        details: err.message 
      }, 
      { status: 500 }
    );
  }
}