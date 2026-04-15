import { useState } from 'react';

const content = {
  zh: {
    title: 'Infinity X Tech',
    subtitle: 'Johor Bahru 专业 IT freelancer',
    heroHeading: '定制系统、网站、数字化与自动化解决方案',
    heroText: '提供 customised system、website development、IT digitalisation、automation、mobile app 开发服务，帮助企业提升效率与竞争力。',
    ctaContact: '通过 WhatsApp 联系我',
    serviceTitle: '专业服务',
    serviceDescription: '端到端执行，从需求分析到上线维护。',
    portfolioTitle: '精选作品',
    portfolioText: '以下为模拟案例，展示 Infinity X Tech 的能力与专业风格。',
    contactTitle: '马上联络 Infinity X Tech',
    contactText: '需要网站、系统、自动化或移动应用？直接通过 WhatsApp 发送需求。',
    location: '地点：Johor Bahru',
    biz: 'Biz no：202603086334 (IP0623451-A)',
    services: [
      { title: 'Customised System', description: '定制 ERP、CRM、供应链与管理系统。' },
      { title: 'Website Development', description: '品牌网站、landing page、企业门户与电商平台。' },
      { title: 'IT Digitalisation', description: '流程数字化、数据整合、报表与 BI 仪表盘。' },
      { title: 'Automation', description: '业务自动化、批量处理、任务调度与整合。' },
      { title: 'Mobile App', description: '适配 iOS 与 Android 的移动应用开发。' },
    ],
    portfolio: [
      { name: '智能制造 ERP', detail: '库存管理、采购、生产排程与数据分析平台。' },
      { name: '高转化电商 Landing Page', detail: '简约专业页面，优化 SEO 与 WhatsApp CTA。' },
      { name: '业务流程自动化', detail: '整合邮件、数据库与系统，自动触发处理。' },
      { name: '客户管理移动 App', detail: '移动端 CRM、资料同步与现场签到。' },
    ],
  },
  en: {
    title: 'Infinity X Tech',
    subtitle: 'Johor Bahru IT Freelance Expert',
    heroHeading: 'Custom Systems, Web, Digitalisation & Automation',
    heroText: 'Delivering customised systems, website development, IT digitalisation, automation, and mobile app development to help businesses scale efficiently.',
    ctaContact: 'Contact via WhatsApp',
    serviceTitle: 'Professional Services',
    serviceDescription: 'End-to-end execution from planning to launch and ongoing support.',
    portfolioTitle: 'Featured Work',
    portfolioText: 'Sample case studies showing Infinity X Tech capabilities and design direction.',
    contactTitle: 'Get in Touch with Infinity X Tech',
    contactText: 'Need a website, system, automation, or mobile app? Send your request on WhatsApp.',
    location: 'Location: Johor Bahru',
    biz: 'Biz no: 202603086334 (IP0623451-A)',
    services: [
      { title: 'Customised System', description: 'Bespoke ERP, CRM, supply chain and management systems.' },
      { title: 'Website Development', description: 'Brand sites, landing pages, corporate portals and e-commerce.' },
      { title: 'IT Digitalisation', description: 'Process digitalisation, data integration, reporting and BI dashboards.' },
      { title: 'Automation', description: 'Workflow automation, batch processing, scheduling and integration.' },
      { title: 'Mobile App', description: 'iOS and Android app development for enterprise use.' },
    ],
    portfolio: [
      { name: 'Smart Manufacturing ERP', detail: 'Inventory, purchasing, production scheduling and analytics platform.' },
      { name: 'Conversion-focused Landing Page', detail: 'Clean professional page with SEO and WhatsApp CTA optimization.' },
      { name: 'Business Process Automation', detail: 'Integrates email, database and systems for automated workflows.' },
      { name: 'Client Management Mobile App', detail: 'Mobile CRM with data sync and field check-in features.' },
    ],
  },
};

const services = ['Customised System', 'Website Development', 'IT Digitalisation', 'Automation', 'Mobile App'];

function App() {
  const [lang, setLang] = useState('zh');
  const t = content[lang];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <img src="/Logo Transparent.png" alt="Infinity X Tech" className="h-12 w-12 object-contain" />
            <div>
              <p className="text-sm font-semibold text-slate-700">{t.title}</p>
              <p className="text-xs text-slate-500">{t.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang('zh')}
              className={`rounded-full px-4 py-2 text-sm transition ${lang === 'zh' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}
            >
              中文
            </button>
            <button
              onClick={() => setLang('en')}
              className={`rounded-full px-4 py-2 text-sm transition ${lang === 'en' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:flex lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.18em] text-slate-200">
                {t.biz}
              </p>
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{t.heroHeading}</h1>
              <p className="mt-6 max-w-xl text-slate-200/90 leading-8">{t.heroText}</p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href="https://wa.me/601113014339" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-soft transition hover:bg-cyan-400">
                  {t.ctaContact}
                </a>
                <a href="#portfolio" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm text-white transition hover:bg-white/15">
                  {t.portfolioTitle}
                </a>
              </div>
            </div>
            <div className="mt-12 grid gap-4 sm:mt-0 sm:grid-cols-2">
              {services.map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl">
                  <p className="text-sm uppercase tracking-[0.15em] text-slate-300">{item}</p>
                  <p className="mt-3 text-base text-slate-100/90">{t.services.find((service) => service.title === item)?.description ?? 'Professional development and integration.'}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600">{t.serviceTitle}</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">{t.serviceDescription}</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {t.services.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
                <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-4 text-slate-600 leading-7">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="portfolio" className="bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-400">{t.portfolioTitle}</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{t.portfolioText}</h2>
          </div>
          <div className="mx-auto mt-14 grid gap-6 px-6 md:grid-cols-2 xl:grid-cols-4">
            {t.portfolio.map((item) => (
              <article key={item.name} className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/10">
                <h3 className="text-xl font-semibold text-white">{item.name}</h3>
                <p className="mt-4 text-slate-300 leading-7">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="rounded-3xl bg-white p-10 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600">{t.contactTitle}</p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900">{t.contactText}</h2>
              <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-slate-700">{t.location}</p>
                <p className="text-slate-700">{t.biz}</p>
                <p className="text-slate-700">WhatsApp: <a href="https://wa.me/601113014339" target="_blank" rel="noreferrer" className="font-semibold text-cyan-600">+601113014339</a></p>
              </div>
              <a href="https://wa.me/601113014339" target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-slate-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
                {t.ctaContact}
              </a>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-cyan-500 to-slate-900 p-10 text-white shadow-soft">
              <h3 className="text-2xl font-semibold">Project Workflow</h3>
              <p className="mt-4 text-slate-100 leading-7">需求讨论、技术方案、时间预算，将你的业务快速落地并稳定上线。</p>
              <ul className="mt-8 space-y-4 text-slate-100/90">
                <li>• 需求分析与系统设计</li>
                <li>• 品牌网站与 SEO 优化</li>
                <li>• 流程自动化与数据整合</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-slate-700 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Infinity X Tech. Johor Bahru IT Freelancer.</p>
          <p>WhatsApp: <a href="https://wa.me/601113014339" target="_blank" rel="noreferrer" className="font-semibold text-slate-900">+601113014339</a></p>
        </div>
      </footer>
    </div>
  );
}

export default App;
