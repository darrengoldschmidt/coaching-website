/**
 * AI attribution detection + session persistence (client-side only).
 *
 * Goals:
 * - Detect AI-origin landings via URL params (strong), referrer (medium), optional heuristics (weak).
 * - Persist for the whole tab session using sessionStorage (set once; never overwrite within session).
 * - Provide a "send-once" guard for GA4 event emission.
 */
const STORAGE_KEY = 'ai_attribution_v1';
const STORAGE_SENT_KEY = 'ai_attribution_sent_v1';

const KNOWN_AI_SOURCES = new Set([
  'chatgpt',
  'claude',
  'perplexity',
  'gemini',
  'copilot',
  'poe',
  'meta-ai',
  'deepseek',
  'grok',
]);

function safeLower(input) {
  return (input || '').toString().trim().toLowerCase();
}

function normalizeAiSource(raw) {
  const s = safeLower(raw);
  if (!s) return null;

  // Common normalization / aliasing
  if (s.includes('chatgpt') || s.includes('openai')) return 'chatgpt';
  if (s.includes('claude') || s.includes('anthropic')) return 'claude';
  if (s.includes('perplexity')) return 'perplexity';
  if (s.includes('gemini') || s.includes('bard')) return 'gemini';
  if (s.includes('copilot') || s.includes('bing')) return 'copilot';
  if (s.includes('poe')) return 'poe';
  if (s.includes('meta-ai') || s.includes('metaai')) return 'meta-ai';
  if (s.includes('deepseek')) return 'deepseek';
  if (s.includes('grok') || s.includes('xai') || s === 'x') return 'grok';

  // If someone passes a custom but reasonable value, keep it (bounded).
  // Avoid extremely long strings to reduce accidental PII/log spam.
  if (s.length > 64) return s.slice(0, 64);
  return s;
}

function normalizeKnownAiSource(raw) {
  const normalized = normalizeAiSource(raw);
  if (!normalized) return null;
  return KNOWN_AI_SOURCES.has(normalized) ? normalized : null;
}

function defaultMediumForConfidence(confidence) {
  // Spec examples: assistant, referral
  if (confidence === 'medium') return 'referral';
  return 'assistant';
}

function getLandingPath() {
  if (typeof window === 'undefined') return '';
  return `${window.location.pathname || ''}${window.location.search || ''}`;
}

function readSessionAttribution() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (!parsed.ai_source) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeSessionAttribution(attrib) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attrib));
  } catch {
    // ignore (storage disabled / full)
  }
}

function getUrlParams() {
  if (typeof window === 'undefined') return new URLSearchParams();
  return new URLSearchParams(window.location.search || '');
}

function detectFromUrl() {
  const params = getUrlParams();
  const aiSourceRaw = params.get('ai_source');
  const aiMediumRaw = params.get('ai_medium');

  const utmSourceRaw = params.get('utm_source');
  const utmMediumRaw = params.get('utm_medium');

  // Respect explicit tagging. (Strongest)
  // - If ai_source is explicitly provided, accept it (normalized, bounded).
  // - If only utm_source is provided, only treat it as AI when it matches known AI sources.
  const ai_source = normalizeAiSource(aiSourceRaw) || normalizeKnownAiSource(utmSourceRaw);
  if (!ai_source) return null;

  const ai_medium = safeLower(aiMediumRaw) || safeLower(utmMediumRaw) || defaultMediumForConfidence('high');

  return {
    ai_source,
    ai_medium,
    ai_confidence: 'high',
  };
}

function detectFromReferrer() {
  if (typeof document === 'undefined') return null;
  const ref = safeLower(document.referrer);
  if (!ref) return null;

  // Known AI surfaces (expand as needed)
  if (ref.includes('gemini.google.com')) return { ai_source: 'gemini', ai_medium: 'referral', ai_confidence: 'medium' };
  if (ref.includes('perplexity.ai')) return { ai_source: 'perplexity', ai_medium: 'referral', ai_confidence: 'medium' };
  if (ref.includes('chatgpt.com') || ref.includes('chat.openai.com')) return { ai_source: 'chatgpt', ai_medium: 'referral', ai_confidence: 'medium' };
  if (ref.includes('claude.ai')) return { ai_source: 'claude', ai_medium: 'referral', ai_confidence: 'medium' };
  if (ref.includes('copilot.microsoft.com')) return { ai_source: 'copilot', ai_medium: 'referral', ai_confidence: 'medium' };
  if (ref.includes('bing.com') && ref.includes('chat')) return { ai_source: 'copilot', ai_medium: 'referral', ai_confidence: 'medium' };
  if (ref.includes('poe.com')) return { ai_source: 'poe', ai_medium: 'referral', ai_confidence: 'medium' };
  if (ref.includes('x.ai')) return { ai_source: 'grok', ai_medium: 'referral', ai_confidence: 'medium' };

  return null;
}

function detectFromHeuristic() {
  // Weakest / optional. Skipped to avoid false positives.
  return null;
}

/**
 * Detects (or reads existing) session attribution.
 *
 * Returns null if no AI attribution is detected.
 * Otherwise returns:
 *  { ai_source, ai_medium, ai_confidence, landing_path }
 */
export function getOrCreateAiAttributionSession() {
  if (typeof window === 'undefined') return null;

  // Set-once per session: never overwrite after initial set.
  const existing = readSessionAttribution();
  if (existing) return existing;

  const fromUrl = detectFromUrl();
  const fromRef = !fromUrl ? detectFromReferrer() : null;
  const fromHeuristic = !fromUrl && !fromRef ? detectFromHeuristic() : null;
  const detected = fromUrl || fromRef || fromHeuristic;
  if (!detected || !detected.ai_source) return null;

  const attrib = {
    ai_source: detected.ai_source,
    ai_medium: detected.ai_medium || defaultMediumForConfidence(detected.ai_confidence),
    ai_confidence: detected.ai_confidence || 'medium',
    landing_path: getLandingPath(),
    created_at: Date.now(),
  };

  writeSessionAttribution(attrib);
  return attrib;
}

export function hasSentAiAttributionEvent() {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(STORAGE_SENT_KEY) === '1';
  } catch {
    return false;
  }
}

export function markAiAttributionEventSent() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(STORAGE_SENT_KEY, '1');
  } catch {
    // ignore
  }
}

/* ─────────────────────────────────────────────
 * Social-media attribution (LinkedIn, Twitter/X, Facebook, Instagram)
 * Same pattern as AI attribution above.
 * ───────────────────────────────────────────── */

const SOCIAL_STORAGE_KEY = 'social_attribution_v1';
const SOCIAL_STORAGE_SENT_KEY = 'social_attribution_sent_v1';

const SOCIAL_UTM_MAP = {
  linkedin: 'linkedin',
  li: 'linkedin',
  twitter: 'twitter',
  x: 'twitter',
  facebook: 'facebook',
  fb: 'facebook',
  instagram: 'instagram',
  ig: 'instagram',
};

const SOCIAL_REFERRER_RULES = [
  { match: 'linkedin.com', source: 'linkedin' },
  { match: 'lnkd.in', source: 'linkedin' },
  { match: 't.co', source: 'twitter' },
  { match: 'x.com', source: 'twitter' },
  { match: 'twitter.com', source: 'twitter' },
  { match: 'facebook.com', source: 'facebook' },
  { match: 'fb.com', source: 'facebook' },
  { match: 'instagram.com', source: 'instagram' },
];

function detectSocialFromUrl() {
  const params = getUrlParams();

  // LinkedIn's click-tracking param is a strong signal even without utm_source
  if (params.get('li_fat_id')) {
    const medium = safeLower(params.get('utm_medium')) || 'social';
    return { social_source: 'linkedin', social_medium: medium, social_confidence: 'high' };
  }

  const utmSource = safeLower(params.get('utm_source'));
  if (!utmSource) return null;

  const normalized = SOCIAL_UTM_MAP[utmSource];
  if (!normalized) return null;

  const medium = safeLower(params.get('utm_medium')) || 'social';
  return { social_source: normalized, social_medium: medium, social_confidence: 'high' };
}

function detectSocialFromReferrer() {
  if (typeof document === 'undefined') return null;
  const ref = safeLower(document.referrer);
  if (!ref) return null;

  for (const rule of SOCIAL_REFERRER_RULES) {
    if (ref.includes(rule.match)) {
      return { social_source: rule.source, social_medium: 'referral', social_confidence: 'medium' };
    }
  }
  return null;
}

function readSocialSessionAttribution() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SOCIAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (!parsed.social_source) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeSocialSessionAttribution(attrib) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(SOCIAL_STORAGE_KEY, JSON.stringify(attrib));
  } catch {
    // ignore
  }
}

/**
 * Detects (or reads existing) social-media session attribution.
 * Returns null if no social attribution is detected.
 * Otherwise returns:
 *  { social_source, social_medium, social_confidence, landing_path }
 */
export function getOrCreateSocialAttributionSession() {
  if (typeof window === 'undefined') return null;

  const existing = readSocialSessionAttribution();
  if (existing) return existing;

  const fromUrl = detectSocialFromUrl();
  const fromRef = !fromUrl ? detectSocialFromReferrer() : null;
  const detected = fromUrl || fromRef;
  if (!detected || !detected.social_source) return null;

  const attrib = {
    social_source: detected.social_source,
    social_medium: detected.social_medium || 'social',
    social_confidence: detected.social_confidence || 'medium',
    landing_path: getLandingPath(),
    created_at: Date.now(),
  };

  writeSocialSessionAttribution(attrib);
  return attrib;
}

export function hasSentSocialAttributionEvent() {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(SOCIAL_STORAGE_SENT_KEY) === '1';
  } catch {
    return false;
  }
}

export function markSocialAttributionEventSent() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(SOCIAL_STORAGE_SENT_KEY, '1');
  } catch {
    // ignore
  }
}

