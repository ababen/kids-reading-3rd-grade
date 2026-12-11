import { inject } from './node_modules/@vercel/analytics/dist/index.mjs';
import { injectSpeedInsights } from './node_modules/@vercel/speed-insights/dist/index.mjs';

// Initialize Vercel Web Analytics
inject({
  mode: 'auto', // Automatically detect environment (production/development)
  debug: false  // Disable debug logging
});

// Initialize Vercel Speed Insights
injectSpeedInsights({
  debug: false  // Disable debug logging in production
});
