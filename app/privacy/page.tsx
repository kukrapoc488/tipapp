'use client'

import { useState } from 'react'

type Lang = 'en' | 'pt'

const content = {
  en: {
    title: 'privacy policy',
    updated: 'last updated: 19 November 2026',
    toggle: '🇵🇹 PT',
    back: 'back to tippn',
    sections: [
      { h: 'who we are', p: 'tippn (tippn.app) is run by [YOUR FULL NAME], [Viana do Castelo], Portugal. You can reach us at [tippnapp@proton.me]. We are responsible for the personal data described on this page.' },
      { h: 'what we collect', p: 'Waiters: name, username, restaurant, a short intro, email address and password (stored in hashed form by our authentication provider). Your waiter profile page is public: your name, restaurant, intro and username are visible to anyone with the link. Tips: for each tip we record the amount, the date and which waiter received it. Guests: we do not ask guests for a name or email, and we never see or store card details. Payments are handled by Stripe.' },
      { h: 'identity and bank details', p: 'To receive tips, waiters verify their identity and add a bank account directly with Stripe. We do not see or store those documents or bank details. We only keep the identifier of your Stripe account.' },
      { h: 'why we use your data', p: 'To run the service (create profiles, route tips, show your dashboard), to send account emails such as password resets, to keep the service secure and prevent fraud, and to meet legal obligations such as accounting.' },
      { h: 'who we share it with', p: 'We use these providers to run tippn: Stripe (payments and identity verification), Supabase (database and login, hosted in [eu-west-2]), Vercel (website hosting) and Brevo (account emails). They process data on our behalf. Where data is processed outside the European Economic Area, we rely on the safeguards these providers put in place, such as standard contractual clauses. We do not sell personal data.' },
      { h: 'how long we keep it', p: 'We keep your data while your account is active. If you ask us to delete your account, we remove your profile, except records we must keep by law, such as payment records.' },
      { h: 'your rights', p: 'You can ask us to access, correct, delete or export your data, or to restrict or object to its use, by writing to [tippnapp@proton.me]. You can also complain to the Portuguese data protection authority, the CNPD (cnpd.pt).' },
      { h: 'cookies', p: 'We only use what is needed to keep you logged in. Stripe may use cookies on the payment form to prevent fraud. We do not use advertising or analytics cookies.' },
      { h: 'changes', p: 'We may update this page. The date at the top shows the latest version.' },
    ],
  },
  pt: {
    title: 'política de privacidade',
    updated: 'última atualização: 19 de novembro de 2026',
    toggle: '🇬🇧 EN',
    back: 'voltar ao tippn',
    sections: [
      { h: 'quem somos', p: 'O tippn (tippn.app) é gerido por [O TEU NOME COMPLETO], [Viana Do Castelo], Portugal. Podes contactar-nos em [tippnapp@proton.me]. Somos responsáveis pelos dados pessoais descritos nesta página.' },
      { h: 'que dados recolhemos', p: 'Empregados de mesa: nome, username, restaurante, uma breve apresentação, email e palavra-passe (guardada de forma cifrada pelo nosso fornecedor de autenticação). A tua página de perfil é pública: o teu nome, restaurante, apresentação e username são visíveis a quem tiver o link. Gorjetas: por cada gorjeta registamos o valor, a data e quem a recebeu. Clientes: não pedimos nome nem email aos clientes e nunca vemos nem guardamos dados de cartão. Os pagamentos são tratados pelo Stripe.' },
      { h: 'identidade e dados bancários', p: 'Para receber gorjetas, os empregados verificam a identidade e adicionam uma conta bancária diretamente no Stripe. Nós não vemos nem guardamos esses documentos ou dados bancários. Guardamos apenas o identificador da tua conta Stripe.' },
      { h: 'para que usamos os dados', p: 'Para fazer o serviço funcionar (criar perfis, encaminhar gorjetas, mostrar o teu painel), enviar emails da conta como a recuperação de palavra-passe, manter o serviço seguro e prevenir fraude, e cumprir obrigações legais como a contabilidade.' },
      { h: 'com quem partilhamos', p: 'Usamos estes fornecedores para gerir o tippn: Stripe (pagamentos e verificação de identidade), Supabase (base de dados e login, alojado em [eu-west-2]), Vercel (alojamento do site) e Brevo (emails da conta). Tratam dados por nossa conta. Quando os dados são tratados fora do Espaço Económico Europeu, contamos com as garantias que estes fornecedores aplicam, como cláusulas contratuais-tipo. Não vendemos dados pessoais.' },
      { h: 'durante quanto tempo guardamos', p: 'Guardamos os teus dados enquanto a conta estiver ativa. Se pedires a eliminação da conta, removemos o teu perfil, exceto os registos que a lei nos obriga a manter, como os registos de pagamentos.' },
      { h: 'os teus direitos', p: 'Podes pedir-nos acesso, retificação, eliminação ou exportação dos teus dados, ou a limitação ou oposição ao seu tratamento, escrevendo para [tippnapp@proton.me]. Podes também apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD, cnpd.pt).' },
      { h: 'cookies', p: 'Usamos apenas o necessário para manteres a sessão iniciada. O Stripe pode usar cookies no formulário de pagamento para prevenir fraude. Não usamos cookies publicitários nem de análise.' },
      { h: 'alterações', p: 'Podemos atualizar esta página. A data no topo indica a versão mais recente.' },
    ],
  },
}

export default function Privacy() {
  const [lang, setLang] = useState<Lang>('en')
  const t = content[lang]

  return (
    <main style={{ minHeight: '100vh', background: '#F7F5F0', fontFamily: 'system-ui, sans-serif', padding: '24px' }}>
      <div style={{ maxWidth: '640px', margin: '0 auto', background: '#fff', borderRadius: '24px', padding: '40px 32px', boxShadow: '0 2px 40px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <a href="/" style={{ fontSize: '13px', color: '#1D9E75', textDecoration: 'none' }}>{t.back}</a>
          <button onClick={() => setLang(lang === 'en' ? 'pt' : 'en')} style={{ background: 'none', border: '0.5px solid #e0e0e0', borderRadius: '20px', padding: '4px 10px', fontSize: '12px', cursor: 'pointer', color: '#666' }}>
            {t.toggle}
          </button>
        </div>
        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: '28px', fontWeight: 400, color: '#1a1a1a', margin: '0 0 6px' }}>{t.title}</h1>
        <p style={{ fontSize: '12px', color: '#999', margin: '0 0 28px' }}>{t.updated}</p>
        {t.sections.map((s, i) => (
          <section key={i} style={{ marginBottom: '22px' }}>
            <h2 style={{ fontSize: '15px', fontWeight: 600, color: '#1a1a1a', margin: '0 0 6px' }}>{s.h}</h2>
            <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.7, margin: 0 }}>{s.p}</p>
          </section>
        ))}
      </div>
    </main>
  )
}