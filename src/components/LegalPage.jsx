import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

const privacySections = [
  {
    title: '1. Information We Collect',
    body: [
      'When users interact with Build With Sara, we may collect full name, email address, phone number, profession, LinkedIn/profile URLs, website inquiry details, and messages submitted through forms.',
      'We may also collect basic technical information such as browser type, device information, and website usage analytics to improve user experience.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    body: [
      'The information collected may be used for responding to inquiries, providing portfolio website services, contacting clients regarding projects, improving our website and services, customer support and communication, and internal analytics and service optimization.',
      'We do not sell or rent your personal information to third parties.',
    ],
  },
  {
    title: '3. Data Storage & Security',
    body: [
      'Your information is securely stored and protected using appropriate technical and organizational measures. While we work to protect user information, no internet transmission or storage system can be guaranteed to be 100% secure.',
    ],
  },
  {
    title: '4. Third-Party Services',
    body: [
      'Build With Sara may use trusted third-party services such as hosting providers, payment gateways, analytics tools, and email service providers. These services may process limited information necessary for functionality and communication.',
    ],
  },
  {
    title: '5. External Links',
    body: [
      'Our website may contain links to external websites or portfolio demos. We are not responsible for the privacy practices or content of third-party websites.',
    ],
  },
  {
    title: '6. Cookies & Analytics',
    body: [
      'We may use cookies or analytics tools to improve website performance, understand visitor behavior, and enhance user experience.',
    ],
  },
  {
    title: '7. User Rights',
    body: [
      'Users may request access to their data, modification of submitted information, or deletion of personal data through our contact channels.',
    ],
  },
  {
    title: '8. Changes to This Policy',
    body: [
      'Build With Sara may update this Privacy Policy at any time. Updates will be reflected on this page.',
    ],
  },
  {
    title: '9. Contact Information',
    body: [
      'If you have any questions regarding this Privacy Policy, you may contact Build With Sara through the contact form or official communication channels available on the website.',
    ],
  },
];

const termsSections = [
  {
    title: '1. Services',
    body: [
      'Build With Sara provides portfolio website development, personal branding website solutions, UI/UX design services, digital presence solutions, and website customization services.',
    ],
  },
  {
    title: '2. Project Timelines',
    body: [
      'Project delivery timelines may vary depending on project complexity, revisions, content availability, and client communication. Estimated timelines are provided for reference purposes only.',
    ],
  },
  {
    title: '3. Payments',
    body: [
      'All payments made for services are subject to agreed pricing and project scope. Build With Sara reserves the right to modify pricing, offers, and packages at any time.',
    ],
  },
  {
    title: '4. Revisions & Customization',
    body: [
      'Limited revisions or updates may be included depending on the selected package. Additional changes or advanced customizations may require additional charges.',
    ],
  },
  {
    title: '5. Domain & Hosting',
    body: [
      'Free domain offers, if applicable, are subject to package availability and specific conditions. Hosting and domain services may rely on third-party providers.',
    ],
  },
  {
    title: '6. User Responsibilities',
    body: [
      'Clients are responsible for providing accurate information, sharing required content/assets, and responding within reasonable timelines.',
    ],
  },
  {
    title: '7. Intellectual Property',
    body: [
      'All custom designs, branding elements, and developed content remain the property of Build With Sara until final payment completion unless otherwise agreed.',
    ],
  },
  {
    title: '8. Limitation of Liability',
    body: [
      'Build With Sara is not liable for third-party service interruptions, hosting issues, domain provider issues, external platform outages, or indirect losses or damages.',
    ],
  },
  {
    title: '9. Refusal of Service',
    body: [
      'Build With Sara reserves the right to refuse or cancel services for projects involving illegal, harmful, abusive, or inappropriate content.',
    ],
  },
  {
    title: '10. Updates to Terms',
    body: [
      'These Terms & Conditions may be updated or modified at any time without prior notice.',
    ],
  },
  {
    title: '11. Contact',
    body: [
      'For support, inquiries, or service-related communication, users may contact Build With Sara through the official website contact methods.',
    ],
  },
];

const pageData = {
  privacy: {
    eyebrow: 'Privacy Policy',
    title: 'Privacy Policy',
    intro: 'At Build With Sara, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect the information shared through our website and services.',
    sections: privacySections,
  },
  terms: {
    eyebrow: 'Terms & Conditions',
    title: 'Terms & Conditions',
    intro: 'By accessing or using Build With Sara services, you agree to the following Terms & Conditions.',
    sections: termsSections,
  },
};

const LegalPage = ({ type }) => {
  const data = pageData[type] || pageData.privacy;

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-pink-50/40 to-white px-4 py-10 text-gray-900">
      <div className="mx-auto max-w-4xl">
        <a href="/" className="mb-8 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-600 transition hover:border-primary/30 hover:text-primary">
          <ArrowLeft size={16} />
          Back to Home
        </a>

        <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/85 shadow-2xl backdrop-blur-xl">
          <div className="relative border-b border-gray-100 p-7 md:p-10">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-primary/15 blur-3xl" />
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-pink-50 px-4 py-2">
                <ShieldCheck size={15} className="text-primary" />
                <span className="text-xs font-black uppercase tracking-wider text-primary">{data.eyebrow}</span>
              </div>
              <h1 className="mb-3 text-4xl font-black md:text-5xl">{data.title}</h1>
              <p className="text-sm font-semibold text-gray-400">Last Updated: 2026</p>
              <p className="mt-5 text-base leading-7 text-gray-600">{data.intro}</p>
            </div>
          </div>

          <div className="space-y-7 p-7 md:p-10">
            {data.sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 text-xl font-black text-gray-900">{section.title}</h2>
                <div className="space-y-3">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7 text-gray-600">{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default LegalPage;
