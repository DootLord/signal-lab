import type { APIRoute } from 'astro';
import { startResearch } from '../../lib/research.ts';

// "Find more tools": starts a Codex research run in the background.
// The middleware has already checked the admin session and the request origin.
export const POST: APIRoute = ({ redirect }) => {
  const result = startResearch();
  return redirect('busy' in result ? '/admin?research=busy' : '/admin?research=started', 303);
};
