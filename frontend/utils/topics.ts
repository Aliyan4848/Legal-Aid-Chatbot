export const topics = [
  { key: 'family_law', name: 'Family law', detail: 'Marriage, custody and inheritance', prompt: 'What documents should I gather before discussing child custody?' },
  { key: 'property_law', name: 'Property law', detail: 'Ownership, transfers and tenancy', prompt: 'What should I check before signing a rental agreement?' },
  { key: 'labor_law', name: 'Employment law', detail: 'Pay, contracts and workplace rights', prompt: 'What should I look for in an employment contract?' },
  { key: 'criminal_law', name: 'Criminal law', detail: 'Complaints, procedure and defence', prompt: 'What is the difference between a complaint and an FIR?' },
  { key: 'civil_law', name: 'Civil law', detail: 'Agreements, claims and disputes', prompt: 'What information should I collect about a contract dispute?' },
  { key: 'corporate_law', name: 'Business law', detail: 'Companies and business registration', prompt: 'What should I ask before registering a small business?' },
];
export const topicHref = (key: string) => ({ pathname: '/chat', query: { topic: key } });
