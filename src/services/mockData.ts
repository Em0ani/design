import { subDays, format } from 'date-fns';

export interface Domain {
  id: string;
  etld1: string;
  triage_score: number;
  is_new_domain: boolean;
  tranco_rank: number | null;
  tranco_bucket: 'Top 1K' | 'Top 10K' | 'Top 1M' | 'Unranked';
  predicted_category: 'Phishing' | 'Malware' | 'Spam' | 'Benign' | 'C2';
  entropy: number;
  nx_ratio: number;
  burstiness: number;
  first_seen: string;
  weekly_connections: number;
  risk_level: 'High' | 'Medium' | 'Low';
  probs: {
    phishing: number;
    malware: number;
    spam: number;
    benign: number;
    c2: number;
  };
}

export interface WeeklyStat {
  date: string;
  new_domains: number;
  connection_volume: number;
  avg_anomaly_score: number;
}

const CATEGORIES = ['Phishing', 'Malware', 'Spam', 'Benign', 'C2'] as const;
const TRANCO_BUCKETS = ['Top 1K', 'Top 10K', 'Top 1M', 'Unranked'] as const;

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function randomFloat(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function generateDomains(count: number): Domain[] {
  const domains: Domain[] = [];
  const tlds = ['com', 'net', 'org', 'io', 'xyz', 'info', 'biz'];
  const prefixes = ['secure', 'login', 'account', 'verify', 'update', 'billing', 'support', 'mail', 'cloud', 'app'];
  
  for (let i = 0; i < count; i++) {
    const isBenign = Math.random() > 0.7;
    const tld = tlds[randomInt(0, tlds.length - 1)];
    const prefix = prefixes[randomInt(0, prefixes.length - 1)];
    const name = isBenign 
      ? `company-${randomInt(100, 999)}` 
      : `${prefix}-${randomInt(1000, 9999)}`;
    
    const etld1 = `${name}.${tld}`;
    const triage_score = isBenign ? randomFloat(0, 0.3) : randomFloat(0.4, 0.99);
    
    let risk_level: 'High' | 'Medium' | 'Low';
    if (triage_score > 0.7) risk_level = 'High';
    else if (triage_score > 0.4) risk_level = 'Medium';
    else risk_level = 'Low';

    const predicted_category = isBenign 
      ? 'Benign' 
      : CATEGORIES[randomInt(0, CATEGORIES.length - 1)] as any;

    const tranco_rank = isBenign ? randomInt(1, 1000000) : null;
    let tranco_bucket: any = 'Unranked';
    if (tranco_rank) {
      if (tranco_rank <= 1000) tranco_bucket = 'Top 1K';
      else if (tranco_rank <= 10000) tranco_bucket = 'Top 10K';
      else tranco_bucket = 'Top 1M';
    }

    domains.push({
      id: `dom_${i}`,
      etld1,
      triage_score,
      is_new_domain: Math.random() > 0.8,
      tranco_rank,
      tranco_bucket,
      predicted_category,
      entropy: randomFloat(2.5, 5.0),
      nx_ratio: randomFloat(0, 0.5),
      burstiness: randomFloat(0, 1.0),
      first_seen: subDays(new Date(), randomInt(0, 30)).toISOString(),
      weekly_connections: randomInt(100, 50000),
      risk_level,
      probs: {
        phishing: randomFloat(0, 1),
        malware: randomFloat(0, 1),
        spam: randomFloat(0, 1),
        benign: randomFloat(0, 1),
        c2: randomFloat(0, 1),
      }
    });
  }
  return domains.sort((a, b) => b.triage_score - a.triage_score);
}

function generateWeeklyStats(weeks: number): WeeklyStat[] {
  const stats: WeeklyStat[] = [];
  for (let i = 0; i < weeks; i++) {
    stats.push({
      date: format(subDays(new Date(), (weeks - i) * 7), 'yyyy-MM-dd'),
      new_domains: randomInt(50, 200),
      connection_volume: randomInt(100000, 500000),
      avg_anomaly_score: randomFloat(0.2, 0.6)
    });
  }
  return stats;
}

export const MOCK_DOMAINS = generateDomains(200);
export const MOCK_WEEKLY_STATS = generateWeeklyStats(12);

export const KPIS = {
  total_observed: 15420,
  percent_unranked: 42.5,
  new_domains_last_week: 128,
  avg_anomaly_score: 0.34,
  active_weeks: 52
};
