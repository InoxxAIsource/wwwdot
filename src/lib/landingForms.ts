/*
  Dedicated landing-page forms. Each posts a form key and also supplies a
  company and a budget range; everything else is the homepage form. Adding a
  service page adds one entry here. The AI automation entry reproduces the
  original behaviour exactly.
*/
export const LANDING_FORMS: Record<string, { type: string; subject: string; messageError: string }> = {
  'ai-automation': {
    type: 'AI automation',
    subject: 'AI automation enquiry',
    messageError: 'Please tell us what you want to automate or build.',
  },
  'ai-agent-development': {
    type: 'AI agent development',
    subject: 'AI agent development enquiry',
    messageError: 'Please tell us what you want the agent to do.',
  },
  'blockchain-development': {
    type: 'Blockchain development',
    subject: 'Blockchain development enquiry',
    messageError: 'Please tell us about the blockchain project you want to build.',
  },
  'defi-protocol-development': {
    type: 'DeFi protocol development',
    subject: 'DeFi protocol development enquiry',
    messageError: 'Please tell us about the protocol you want to build.',
  },
  'p2p-platforms': {
    type: 'P2P platform development',
    subject: 'P2P platform development enquiry',
    messageError: 'Please tell us about the platform you want to build.',
  },
  'payments-finance-automation': {
    type: 'Payment solutions',
    subject: 'Payment solutions enquiry',
    messageError: 'Please tell us about the payment system you want to build.',
  },
  'marketplace-development': {
    type: 'Marketplace development',
    subject: 'Marketplace development enquiry',
    messageError: 'Please tell us about the marketplace you want to build.',
  },
  'dao-governance': {
    type: 'DAO development',
    subject: 'DAO development enquiry',
    messageError: 'Please tell us about the DAO you want to build.',
  },
  'tokenization-rwa': {
    type: 'Tokenization and RWA',
    subject: 'Tokenization and RWA enquiry',
    messageError: 'Please tell us about the platform you want to build.',
  },
  'mvp-development': {
    type: 'MVP development',
    subject: 'MVP development enquiry',
    messageError: 'Please tell us about the product you want to build.',
  },
  'full-stack-development': {
    type: 'Full-stack development',
    subject: 'Full-stack development enquiry',
    messageError: 'Please tell us what you need built or fixed.',
  },
  'custom-software-development': {
    type: 'Custom software development',
    subject: 'Custom software enquiry',
    messageError: 'Please tell us about the system you want to build.',
  },
  'ai-saas-development': {
    type: 'AI SaaS development',
    subject: 'AI SaaS development enquiry',
    messageError: 'Please tell us about the SaaS product you want to build.',
  },
  'ai-development': {
    type: 'AI development',
    subject: 'AI development enquiry',
    messageError: 'Please tell us about the AI project you want to build.',
  },
  'mobile-app-development': {
    type: 'Mobile app development',
    subject: 'Mobile app development enquiry',
    messageError: 'Please tell us about the app you want to build.',
  },
}
