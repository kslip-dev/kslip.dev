import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://kslip.dev',
  integrations: [
    starlight({
      title: 'kslip',
      description: 'A Kubernetes control plane for teams of AI agents working together on kagent and Agent Substrate.',
      logo: {
        light: './public/logo-light.svg',
        dark: './public/logo-dark.svg',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/kslip-dev/kslip' },
      ],
      editLink: {
        baseUrl: 'https://github.com/kslip-dev/kslip/edit/main/',
      },
      customCss: ['./src/styles/starlight-custom.css'],
      head: [
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap',
          },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: 'https://kslip.dev/og-image.svg' },
        },
      ],
      components: {
        Head: './src/components/StarlightHead.astro',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Overview', slug: 'docs' },
            { label: 'Quickstart (5 min)', slug: 'docs/quickstart' },
            { label: 'Install kslip', slug: 'docs/install' },
            { label: 'Observability & Metrics', slug: 'docs/observability' },
            { label: 'Helm Chart Values', slug: 'docs/chart' },
            { label: 'Releases & Verification', slug: 'docs/releases' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Designing Agent Teams & Factories', slug: 'docs/guides/software-factory' },
            { label: 'Building Controllers & Verifiers', slug: 'docs/guides/controllers' },
          ],
        },
        {
          label: 'Concepts (CRDs)',
          items: [
            { label: 'AgentClaim', slug: 'docs/concepts/agentclaim' },
            { label: 'AgentSet', slug: 'docs/concepts/agentset' },
            { label: 'Assignment (Dispatch)', slug: 'docs/concepts/dispatch' },
            { label: 'PathLease', slug: 'docs/concepts/pathlease' },
            { label: 'Change', slug: 'docs/concepts/change' },
            { label: 'Verifier', slug: 'docs/concepts/verifier' },
            { label: 'WorkflowRun', slug: 'docs/concepts/workflowrun' },
            { label: 'WorkflowBacklog', slug: 'docs/concepts/workflowbacklog' },
            { label: 'WorkflowSchedule', slug: 'docs/concepts/workflowschedule' },
            { label: 'WorkflowDispatch', slug: 'docs/concepts/workflowdispatch' },
          ],
        },
        {
          label: 'Architecture',
          items: [
            { label: 'Session Binding', slug: 'docs/architecture/binding' },
            { label: 'Path Leases', slug: 'docs/architecture/leases' },
          ],
        },
        {
          label: 'Development & Community',
          items: [
            { label: 'Develop kslip', slug: 'docs/development' },
            { label: 'Contributing', slug: 'docs/community/contributing' },
            { label: 'Governance', slug: 'docs/community/governance' },
            { label: 'Security Policy', slug: 'docs/community/security' },
            { label: 'Code of Conduct', slug: 'docs/community/code-of-conduct' },
            { label: 'Adopters', slug: 'docs/community/adopters' },
            { label: 'Changelog', slug: 'docs/community/changelog' },
          ],
        },
      ],
    }),
  ],
});
