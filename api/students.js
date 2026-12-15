// Vercel Serverless API: /api/students
// Handles student querying, enrollment, and password storage in database

function isAllowedOrigin(origin) {
  if (!origin) return true;
  try {
    const host = new URL(origin).hostname.toLowerCase();
    return (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === 'greachimpact.com' ||
      host.endsWith('.greachimpact.com') ||
      host === 'greach-impact-website.vercel.app' ||
      (host.startsWith('greach-impact-website-') && host.endsWith('.vercel.app'))
    );
  } catch (e) {
    return false;
  }
}

export default async function handler(req, res) {
  // Enable strict origin-allowlisted CORS
  const origin = req.headers.origin;
  if (origin && isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Vary', 'Origin');
  } else if (origin) {
    return res.status(403).json({ success: false, error: 'Cross-origin request rejected.' });
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      success: true,
      message: 'Greach Impact Student Database API Active',
      timestamp: new Date().toISOString()
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
