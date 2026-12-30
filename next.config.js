/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "bawdicsoft.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    const moved = (source, destination) => ({ source, destination, permanent: true });
    return [
      moved("/blog", "/blogs"),
      moved("/blog/:slug", "/blogs/:slug"),
      moved("/case-studies", "/casestudies"),

      // Service pages from earlier versions of the site
      moved("/artificial-intelligence", "/services/ai/custom"),
      moved("/ai/custom-ai-solution", "/services/ai/custom"),
      moved("/ai/machine-learning", "/services/ai/ml-nlp"),
      moved("/ai/natural-language-processing", "/services/ai/ml-nlp"),
      moved("/ai/computer-vision-services", "/services/ai/ml-nlp"),
      moved("/token-development", "/services/blockchain/token"),
      moved("/nft-development", "/services/blockchain/token"),
      moved("/nft-marketplace-development", "/services/blockchain/token"),
      moved("/defi", "/services/blockchain/defi"),
      moved("/cryptocurrency-exchange", "/services/blockchain/defi"),
      moved("/web-application", "/services/saas/web"),
      moved("/web-app/:slug", "/services/saas/web"),
      moved("/word-press/:slug", "/services/saas/web"),
      moved("/e-commerce-solution", "/services/saas/web"),

      moved("/services/ai/custom-ai-solution", "/services/ai/custom"),
      moved("/services/ai/ai-agents-and-automation", "/services/ai/agents"),
      moved("/services/ai/chatbots-and-voice-agents", "/services/ai/chat"),
      moved("/services/ai/machine-learning-and-nlp", "/services/ai/ml-nlp"),
      moved("/services/blockchain/token-and-dao-development", "/services/blockchain/token"),
      moved("/services/blockchain/defi-and-staking-platforms", "/services/blockchain/defi"),
      moved("/services/blockchain/wallets-and-payments", "/services/blockchain/wallet"),
      moved("/services/blockchain/smart-contracts", "/services/blockchain/contracts"),
      moved("/services/saas/saas-mvp-development", "/services/saas/mvp"),
      moved("/services/saas/custom-web-apps", "/services/saas/web"),
      moved("/services/saas/mobile-apps", "/services/saas/mobile"),
      moved("/services/saas/dashboards-admin-panels", "/services/saas/dashboard"),

      moved("/productDetailes/:id", "/portfolio"),
      moved("/deep-trace", "/portfolio/deep-trace"),
      moved("/cybersecurity", "/portfolio/cybercity"),
    ];
  },
};

module.exports = nextConfig;
