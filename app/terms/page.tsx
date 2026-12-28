'use client'

import { useState } from 'react'

type Lang = 'en' | 'pt'

const content = {
  en: {
    title: 'terms of use',
    updated: 'last updated: 27 December 2026',
    toggle: '🇵🇹 PT',
    back: 'back to tippn',
    sections: [
      { h: 'what tippn is', p: 'tippn (tippn.app) is run by Mickael Fradin, Viana Do Castelo, Portugal, contact: tippnapp@proton.me. tippn is a platform that lets guests send a tip to a service worker, such as a waiter, through a personal link or QR code. We are not the worker’s employer, we are not the restaurant, and we do not hold anyone’s money. Payments are processed by Stripe.' },
      { h: 'waiter accounts', p: 'You must be at least 18, give accurate information and keep your login details private. One person, one account. Your profile page is public: your name, workplace, intro and username can be seen by anyone with your link. You are responsible for what you publish on it.' },
      { h: 'tips', p: 'A tip is a voluntary payment from a guest to a waiter. The guest chooses the amount (minimum €2). We do not guarantee that any guest will tip or any amount of tips. A tip goes to the waiter’s own Stripe account.' },
      { h: 'fees', p: 'The guest sees a service fee at checkout, on top of the tip. It covers payment processing and the running of tippn. At present, waiters pay nothing to use tippn. We may change fees in the future. A change never affects a payment that has already been made.' },
      { h: 'payouts', p: 'To receive tips, waiters must complete identity verification and add a bank account with Stripe, under Stripe’s own terms. Stripe decides when and how funds are paid out. New accounts usually have a waiting period of about a week before the first payout, and after that payouts are made on a schedule we set, weekly by default. Stripe may hold or limit funds if it needs more information or sees a risk. tippn does not control those decisions.' },
      { h: 'refunds and disputes', p: 'Tips are voluntary and are generally final. If you believe a payment was made by mistake or without your authorisation, contact us at tippnapp@proton.me as soon as possible. We may refund payments in cases of error or fraud. If a payment is cancelled or disputed with the card issuer, the amount may be taken back from the waiter’s balance.' },
      { h: 'taxes and employers', p: 'Tips can be taxable income. Waiters are responsible for declaring and paying whatever taxes apply to them. Some employers have rules about tips or about accepting payments from guests, and waiters are responsible for checking their contract and workplace rules. tippn does not give tax or legal advice.' },
      { h: 'acceptable use', p: 'Do not use tippn for fraud, to impersonate someone, to create fake profiles, or for anything other than genuine tips for genuine service. We may remove content, suspend or close accounts that break these rules or put others at risk.' },
      { h: 'liability', p: 'tippn is provided as it is, and we do our best to keep it running, but we cannot promise it will always be available or error-free. To the extent the law allows, we are not liable for indirect losses or for losses caused by Stripe, your bank or other third parties. Nothing in these terms limits any right you have as a consumer under Portuguese or European law, or any liability that cannot legally be excluded.' },
      { h: 'closing your account', p: 'You can ask us to delete your account at any time by writing to tippnapp@proton.me. Records we must keep by law, such as payment records, are kept for the legally required period.' },
      { h: 'changes and governing law', p: 'We may update these terms. The date at the top shows the latest version, and continued use after a change means you accept it. These terms are governed by Portuguese law. Any mandatory consumer protection rules that apply to you still apply.' },
    ],
  },
  pt: {
    title: 'termos de utilização',
    updated: 'última atualização: 27 de dezembro de 2026',
    toggle: '🇬🇧 EN',
    back: 'voltar ao tippn',
    sections: [
      { h: 'o que é o tippn', p: 'O tippn (tippn.app) é gerido por Mickael Fradin, Viana Do Castelo, Portugal, contacto: tippnapp@proton.me. O tippn é uma plataforma que permite a clientes enviar gorjetas a profissionais de serviço, como empregados de mesa, através de um link pessoal ou código QR. Não somos o empregador do profissional, não somos o restaurante e não detemos o dinheiro de ninguém. Os pagamentos são processados pelo Stripe.' },
      { h: 'contas de empregados', p: 'Tens de ter pelo menos 18 anos, fornecer informação correta e manter os teus dados de acesso privados. Uma pessoa, uma conta. A tua página de perfil é pública: o teu nome, local de trabalho, apresentação e username podem ser vistos por quem tiver o teu link. És responsável pelo que publicas nela.' },
      { h: 'gorjetas', p: 'Uma gorjeta é um pagamento voluntário de um cliente a um empregado. O cliente escolhe o valor (mínimo €2). Não garantimos que algum cliente dê gorjeta nem qualquer valor de gorjetas. A gorjeta vai para a conta Stripe do próprio empregado.' },
      { h: 'taxas', p: 'O cliente vê uma taxa de serviço no pagamento, acrescida à gorjeta. Cobre o processamento do pagamento e o funcionamento do tippn. Atualmente, os empregados não pagam nada para usar o tippn. Podemos alterar as taxas no futuro. Uma alteração nunca afeta um pagamento já efetuado.' },
      { h: 'pagamentos aos empregados', p: 'Para receber gorjetas, os empregados têm de concluir a verificação de identidade e adicionar uma conta bancária no Stripe, ao abrigo dos termos do próprio Stripe. É o Stripe que decide quando e como os fundos são transferidos. As contas novas costumam ter um período de espera de cerca de uma semana antes do primeiro pagamento e, depois disso, os pagamentos seguem um calendário definido por nós, semanal por defeito. O Stripe pode reter ou limitar fundos se precisar de mais informação ou detetar um risco. O tippn não controla essas decisões.' },
      { h: 'reembolsos e disputas', p: 'As gorjetas são voluntárias e, em regra, definitivas. Se achares que um pagamento foi feito por engano ou sem autorização, contacta-nos em tippnapp@proton.me o mais depressa possível. Podemos reembolsar pagamentos em caso de erro ou fraude. Se um pagamento for cancelado ou contestado junto do emissor do cartão, o valor pode ser recuperado do saldo do empregado.' },
      { h: 'impostos e empregadores', p: 'As gorjetas podem ser rendimento tributável. Os empregados são responsáveis por declarar e pagar os impostos que lhes sejam aplicáveis. Alguns empregadores têm regras sobre gorjetas ou sobre aceitar pagamentos de clientes, e os empregados são responsáveis por verificar o seu contrato e as regras do local de trabalho. O tippn não presta aconselhamento fiscal nem jurídico.' },
      { h: 'utilização aceitável', p: 'Não uses o tippn para fraude, para fingir ser outra pessoa, para criar perfis falsos ou para algo que não sejam gorjetas genuínas por um serviço genuíno. Podemos remover conteúdos e suspender ou encerrar contas que violem estas regras ou ponham outros em risco.' },
      { h: 'responsabilidade', p: 'O tippn é fornecido tal como está e esforçamo-nos por o manter a funcionar, mas não podemos prometer que estará sempre disponível ou sem erros. Na medida permitida pela lei, não somos responsáveis por perdas indiretas nem por perdas causadas pelo Stripe, pelo teu banco ou por outros terceiros. Nada nestes termos limita os direitos que tens como consumidor ao abrigo da lei portuguesa ou europeia, nem qualquer responsabilidade que não possa ser legalmente excluída.' },
      { h: 'encerrar a tua conta', p: 'Podes pedir-nos a eliminação da conta a qualquer momento, escrevendo para tippnapp@proton.me. Os registos que a lei nos obriga a manter, como os registos de pagamentos, são conservados durante o período legalmente exigido.' },
      { h: 'alterações e lei aplicável', p: 'Podemos atualizar estes termos. A data no topo indica a versão mais recente e continuar a usar o serviço depois de uma alteração significa que a aceitas. Estes termos regem-se pela lei portuguesa. As regras imperativas de proteção do consumidor que se apliquem a ti continuam a aplicar-se.' },
    ],
  },
}

export default function Terms() {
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