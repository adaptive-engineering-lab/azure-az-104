export type Domain =
  | 'identity-governance'
  | 'storage'
  | 'compute'
  | 'networking'
  | 'monitoring'
  | 'prerequisites';

export const DOMAINS: Domain[] = [
  'identity-governance',
  'storage',
  'compute',
  'networking',
  'monitoring',
  'prerequisites',
];

export const DOMAIN_LABELS: Record<Domain, string> = {
  'identity-governance': 'Identity & Governance',
  storage: 'Storage',
  compute: 'Compute',
  networking: 'Networking',
  monitoring: 'Monitoring',
  prerequisites: 'Prerequisites',
};

/**
 * AZ-104 learning paths, mirroring exams.config.json → learningPaths. The
 * frontend does not read the config at runtime; if you add a path there, add
 * it here too.
 */
export const LEARNING_PATHS: Record<string, string> = {
  lp1: 'AZ-104 Prerequisites for Azure Administrators',
  lp2: 'AZ-104 Manage Identities and Governance in Azure',
  lp3: 'AZ-104 Implement and Manage Storage in Azure',
  lp4: 'AZ-104 Deploy and Manage Azure Compute Resources',
  lp5: 'AZ-104 Configure and Manage Virtual Networks for Azure Administrators',
  lp6: 'AZ-104 Monitor and Back Up Azure Resources',
};

/** Id of an item's primary learning path, if it declares one we know. */
export function primaryLearningPathId(tags: string[] | undefined): string | null {
  const tag = tags?.find((t) => t.startsWith('primary-path:'));
  if (!tag) return null;
  const id = tag.slice('primary-path:'.length);
  return id in LEARNING_PATHS ? id : null;
}

/** Title of an item's primary learning path, if it declares one. */
export function primaryLearningPath(tags: string[] | undefined): string | null {
  const id = primaryLearningPathId(tags);
  return id ? LEARNING_PATHS[id]! : null;
}

export interface McqContent {
  question: string;
  options: { A: string; B: string; C: string; D: string };
  correct: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface ProductIdContent {
  service_name: string;
  category: string;
  description: string;
  icon_url?: string;
  common_confusions?: string[];
}

export interface BaseQuestion {
  id: string;
  type: 'mcq' | 'product-id';
  domain: Domain;
  /** The Microsoft Learn module the item was authored from (module title). */
  topic: string;
  difficulty: 1 | 2 | 3;
  /**
   * Free-form labels. Recognised prefixes: `module:<slug>`, `path:<id>`
   * (every path the module belongs to), `primary-path:<id>` (the one to show),
   * `order:<n>` (study order) and `level:<1|2|3>`.
   */
  tags?: string[];
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  content: McqContent;
}

export interface ProductIdQuestion extends BaseQuestion {
  type: 'product-id';
  content: ProductIdContent;
}

export type Question = McqQuestion | ProductIdQuestion;
