import { createContext, useContext, useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Clock3,
  Compass,
  Copy,
  Euro,
  Headset,
  Link2,
  LoaderCircle,
  Menu,
  MessageSquare,
  Plane,
  Radio,
  RefreshCw,
  Send,
  Smartphone,
  TrendingUp,
  X,
} from "lucide-react"
// [REPLACE: Business wordmark SVG]
import logoWhite from "../imports/MJBiz-Logo_Linea_White.svg"
import logoBlue from "../imports/MJBiz-Logo_Linea_Blue.svg"
import flagBrl from "../imports/flag-brl.png"
import flagEur from "../imports/flag-eur.png"
import academicBridgeLogo from "../imports/customer-academic-bridge.png"
import papoDeIntercambioLogo from "../imports/customer-papo-de-intercambio.png"
import sedaCollegeLogo from "../imports/customer-seda-college.png"
import heroBusiness from "../imports/hero-business.jpeg"
// [REPLACE: Personal app capture or pre-arrival photo]
import personalApp from "../imports/Iphone_Green___Card_Right_-_EN.png"
import personalBenefit2 from "../imports/personal-benefit-2.png"
import personalBenefit3 from "../imports/personal-benefit-3.png"
import personalBenefit4 from "../imports/personal-benefit-4.png"
import { Button } from "./components/ui/button"
import { Input } from "./components/ui/input"
import { Label } from "./components/ui/label"
import { Slider } from "./components/ui/slider"
import { Textarea } from "./components/ui/textarea"

// [REPLACE: pre-arrival photo]
const ARRIVAL_PHOTO =
  "https://images.unsplash.com/photo-1683511416550-681b429d16b7?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200"
const personalSlideImages = [
  personalApp,
  personalBenefit2,
  personalBenefit3,
  personalBenefit4,
]

const translations = {
  en: {
    header: {
      contact: "Start today",
      language: "Language",
      navigation: "Primary navigation",
      how: "How it works",
      calculator: "Calculator",
      benefits: "Benefits",
      faq: "FAQs",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    corridor: {
      origin: "Brazil",
      destination: "Ireland",
      live: "Live today",
      comingSoon: "More markets coming soon",
    },
    paymentExample: {
      label: "Illustrative invoice payment",
      title: "Invoice payment",
      paid: "Paid with Pix",
      sent: "Request sent",
      student: "Customer",
      reference: "Reference",
    },
    hero: {
      eyebrow: "International payment collections",
      emphasis: "Make it easy",
      title: "for customers abroad to pay you.",
      body: (
        <>
          Share a payment link, your customers pay in their local currency, you
          receive euros the next business day.{" "}
          <strong className="font-bold text-pure">
            Free for your business.
          </strong>
        </>
      ),
    },
    how: {
      eyebrow: "How it works",
      title: "From a payment link to euros in your account.",
      steps: [
        {
          title: "Request your payment",
          body: "Enter the amount due in euros and add your customer’s details and payment reference.",
          status: "Pending",
        },
        {
          title: "Share the link",
          body: "Send it by email, WhatsApp or whichever messaging platform you like. Your customer sees the total in their paying currency before completing payment. In Brazil, they pay with Pix.",
          status: "Pix: Paid",
        },
        {
          title: "Receive euros",
          body: "See when your customer has paid. Receive euros the next business day and download a detailed payment receipt for your accounts.",
          status: "Transferred",
        },
      ],
    },
    exchangeCalculator: {
      eyebrow: "Exchange calculator",
      title: "See what your customer would pay.",
      intro:
        "Enter a collection amount in euros to see your customer’s estimated total.",
      courseFee: "Amount to collect",
      payingCurrency: "Paying currency",
      brlOption: "BRL — Brazilian real",
      currenciesComingSoon: "More payment currencies coming soon",
      studentPays: "Customer pays",
      estimated: "Live estimate",
      estimateIncludes: "Includes all fees",
      schoolReceives: "Your business receives",
      schoolFees: "Fee for your business",
      viewBreakdown: "View rate breakdown",
      hideBreakdown: "Hide rate breakdown",
      baseRate: "Base exchange rate",
      allInRate: "All-in rate (VET)",
      liveRates: "Live rates",
      brlExplanation:
        "Sample figures are illustrative estimates. The final amount in reais is set when the customer generates their Pix code and is locked for one hour.",
      emptyAmount: "Enter an amount to see an estimate.",
      invalidAmount: "Enter an amount greater than zero.",
      unavailable: "An estimate is not available for this route right now.",
      noFee: "No fee",
      availabilityLive: "Live today",
      availabilityLiveBody: "Real→ Euro with Pix payments.",
      availabilitySoon: "Coming soon",
      availabilitySoonBody:
        "More currencies across Latin America and North Africa.",
    },
    education: {
      eyebrow: "Business benefits",
      title: "More control over every international payment.",
      items: [
        {
          title: "Easy to start. Simple to collect.",
          body: "Share payment links by email, WhatsApp or your usual channels. Customers pay using familiar local methods, with no Money Jar signup.",
        },
        {
          title: "Free for you. Better value for customers.",
          body: "Pay €0 in Money Jar fees. Customers get the lowest rates and fees, with the full cost made clear before paying.",
        },
        {
          title: "Clear tracking. Next day transfers.",
          body: "Track payments and download detailed receipts. We transfer euros the next business day after your customer pays the invoice.",
        },
        {
          title: "Collect with confidence.",
          body: "Your dedicated relationship manager helps with payment setup and follow-up, giving you a named contact whenever you need support.",
        },
      ],
    },
    walkthrough: {
      request: "Payment request",
      course: "Invoice payment · Mariana Costa",
      transferred: "Transferred",
      amount: "Amount requested",
      received: "Payment received",
      receivedTime: "Today, 10:42 · Pix",
      paid: "Pix: Paid",
      details: "See payment details",
      reference: "Reference",
      status: "Status",
      settled: "Settled in EUR",
      eyebrow: "For your accounts team",
      title: "Know what’s paid and what needs following up.",
      benefits: [
        {
          title: "Check payment progress.",
          body: "See which requests are waiting, which have been paid and when euros have been transferred.",
        },
        {
          title: "Match payments to invoices.",
          body: "Use customer details, references and transfer records to support reconciliation.",
        },
        {
          title: "Collect the amount due in euros.",
          body: "Set the EUR amount your business needs to receive.",
        },
      ],
    },
    proof: {
      logos: "Businesses using Money Jar",
      showLogo: "Show {name} logo",
      quote:
        "Using Money Jar has streamlined our process and accelerated payment collection, making the overall financial journey faster, smoother, and more efficient for both our team and our students.",
      author: "Kim Cerejo",
      role: "CEO · Papo de Intercambio",
    },
    faq: {
      eyebrow: "FAQs",
      title: "Questions about collecting with Money Jar.",
      items: [
        {
          question: "Does my business pay any fees?",
          answer:
            "No. Your business pays no Money Jar fees. Your customer pays the fee as part of their payment and sees the full cost before paying.",
        },
        {
          question: "How does my customer pay?",
          answer:
            "Share a payment link by email, WhatsApp or your usual communication channel. Your customer sees the total in reais and pays with Pix through their own Brazilian banking app. They don’t need a Money Jar account or another app.",
        },
        {
          question: "When are euros sent to my business account?",
          answer:
            "We send euros to your designated account the next business day after your customer pays, subject to standard checks.",
        },
        {
          question: "Do I need a Brazilian bank account?",
          answer:
            "No. Your customer pays in reais by Pix into Money Jar’s local collection account in Brazil. We convert the payment to euros and send it to your business account, such as AIB or Bank of Ireland. You don’t need to open or manage a Brazilian account.",
        },
        {
          question: "What exchange rate does my customer see?",
          answer:
            "Your customer sees an all-in exchange rate that includes all Money Jar fees before paying. Their total payment amount in reais is fixed when they generate their Pix code and remains locked for one hour.",
        },
        {
          question: "How do I track payments and match them to invoices?",
          answer:
            "Log in to your Money Jar dashboard to see each payment request marked as Pending, Paid or Transferred. Every payment includes your reference, helping your accounts team match it to the correct invoice. You can also download invoices to reconcile payments.",
        },
        {
          question: "What does Money Jar handle on my behalf?",
          answer:
            "Money Jar acts as your appointed commercial agent, handling payment instructions, currency exchange, transfers to your account, payment records, and any corrections or disputes.",
        },
        {
          question: "Who can use Money Jar Business?",
          answer:
            "Any business with a European SEPA account and customers in Brazil. Payments from Brazil to Europe are live today, with more countries coming soon.",
        },
        {
          question: "How do I get started?",
          answer:
            "Complete the contact form on this page. A dedicated relationship manager will get back to you the next business day, guide you through the business checks, help set up your team and support your first payment request.",
        },
        {
          question: "Which markets are coming next?",
          answer:
            "We’re expanding across Latin America, including Chile, as well as North Africa and parts of Asia.",
        },
      ],
    },
    calculator: {
      eyebrow: "Cashback calculator",
      title: "See your potential cashback",
      volume: "Payment volume",
      volumeAria: "Payment volume in euros",
      period: "Volume period",
      periodAria: "Estimate period",
      monthly: "Monthly",
      quarterly: "Quarterly",
      annual: "Annual",
      estimate: "Estimated annual cashback",
      fee: "Your estimated FX fee",
      disclaimer:
        "Cashback eligibility and terms are subject to agreement and payment volume.",
    },
    guided: {
      eyebrow: "A guided start",
      title: "Start with your first customer payment.",
      body: "Your dedicated relationship manager will guide you through the business checks, help your team get set up and support your first payment request.",
    },
    cashback: {
      eyebrow: "Volume cashback",
      title: "Make more of your payment volume.",
      body: "Eligible businesses can negotiate cashback based on their collections volume.",
      benefitOne: "Retain the cashback to increase your margin.",
      benefitTwo: "Pass the benefit on to offer customers better value.",
    },
    personal: {
      eyebrow: "Money Jar Personal",
      title: "Help students arrive financially ready.",
      body: "For schools, education agencies and student accommodation providers, Money Jar Personal gives students a way to prepare their money before travelling and manage everyday spending after arrival.",
      slides: [
        {
          title: "Get started before leaving Brazil.",
          body: "Students can start opening their Money Jar Personal account while preparing for their move.",
        },
        {
          title: "Turn reais into euros.",
          body: "Add money using Pix, convert to euros and hold funds ahead of the move.",
        },
        {
          title: "Pay important costs before arrival.",
          body: "Use euros to pay course fees and accommodation before travelling.",
        },
        {
          title: "Get ready for everyday spending.",
          body: "After arrival and completion of account setup, use a virtual debit card for everyday payments, including Apple Pay and Google Pay.",
        },
      ],
      cta: "Explore Money Jar Personal",
      referral:
        "Referral rewards are available for eligible accounts under your partner agreement.",
      previous: "Previous benefit",
      next: "Next benefit",
      choose: "Choose benefit",
      slide: "Show benefit {number}",
    },
    form: {
      eyebrow: "Get Started",
      title: "Let’s talk about your international collections.",
      intro:
        "Tell us about your business and where your customers pay from. We’ll confirm route availability and guide you through getting started.",
      name: "Name",
      email: "Work email",
      organisation: "Organisation",
      customersFrom: "Customers pay from",
      businessBased: "Your business is based in",
      message: "Message",
      optional: "(optional)",
      placeholder: "Tell us about the payments you collect.",
      aria: "Sales enquiry",
      send: "Start today",
      sending: "Sending enquiry",
      retry: "Try again",
      error:
        "We couldn’t send your enquiry. Your details are still here — check your connection and try again.",
      successTitle: "Thanks for getting in touch.",
      successBody:
        "One of our relationship managers will get back to you by the next business day.",
      errors: {
        name: "Enter your name.",
        email: "Enter your work email.",
        emailValid: "Enter a valid work email.",
        organisation: "Enter your organisation.",
      },
    },
    footer: {
      tagline: "Money that moves organisations",
      home: "Home",
      terms: "Terms",
      privacy: "Privacy",
      rights: "© Money Jar. All rights reserved.",
    },
    media: {
      hero: "A business owner using her phone at a desk in a modern office",
      arrival: "A student planning her move with a laptop",
      personal: "Money Jar Personal app and card",
    },
  },
  pt: {
    header: {
      contact: "Comece hoje",
      language: "Idioma",
      navigation: "Navegação principal",
      how: "Como funciona",
      calculator: "Calculadora",
      benefits: "Benefícios",
      faq: "Perguntas frequentes",
      openMenu: "Abrir menu de navegação",
      closeMenu: "Fechar menu de navegação",
    },
    corridor: {
      origin: "Brasil",
      destination: "Irlanda",
      live: "Disponível hoje",
      comingSoon: "Mais mercados em breve",
    },
    paymentExample: {
      label: "Exemplo ilustrativo de pagamento de fatura",
      title: "Pagamento de fatura",
      paid: "Pago com Pix",
      sent: "Solicitação enviada",
      student: "Cliente",
      reference: "Referência",
    },
    hero: {
      eyebrow: "Cobranças de pagamentos internacionais",
      title: "o pagamento para clientes que estão no exterior.",
      emphasis: "Facilite",
      body: (
        <>
          Compartilhe um link, seus clientes pagam na moeda local e você recebe
          euros no próximo dia útil.{" "}
          <strong className="font-bold text-pure">
            Grátis para sua empresa.
          </strong>
        </>
      ),
    },
    how: {
      eyebrow: "Como funciona",
      title: "Do link de pagamento aos euros na sua conta.",
      steps: [
        {
          title: "Solicite o pagamento",
          body: "Informe o valor devido em euros e adicione os dados do cliente e a referência do pagamento.",
          status: "Pendente",
        },
        {
          title: "Compartilhe o link",
          body: "Envie por e-mail, WhatsApp ou pela plataforma de mensagens que preferir. O cliente vê o total na moeda de pagamento antes de concluir. No Brasil, paga com Pix.",
          status: "Pix: Pago",
        },
        {
          title: "Receba em euros",
          body: "Veja quando seu cliente pagou. Receba euros no próximo dia útil e baixe um recibo de pagamento detalhado para sua contabilidade.",
          status: "Transferido",
        },
      ],
    },
    exchangeCalculator: {
      eyebrow: "Calculadora de câmbio",
      title: "Veja quanto seu cliente pagaria.",
      intro:
        "Informe um valor de cobrança em euros para ver o total estimado do cliente.",
      courseFee: "Valor a receber",
      payingCurrency: "Moeda de pagamento",
      brlOption: "BRL — real brasileiro",
      currenciesComingSoon: "Mais moedas de pagamento em breve",
      studentPays: "O cliente paga",
      estimated: "Estimativa ao vivo",
      estimateIncludes: "Inclui todas as tarifas",
      schoolReceives: "Sua empresa recebe",
      schoolFees: "Taxa para sua empresa",
      viewBreakdown: "Ver detalhes da taxa",
      hideBreakdown: "Ocultar detalhes da taxa",
      baseRate: "Taxa de câmbio base",
      allInRate: "Taxa completa (VET)",
      liveRates: "Taxas ao vivo",
      brlExplanation:
        "Os valores de exemplo são estimativas ilustrativas. O valor final em reais é definido quando o cliente gera o código Pix e fica bloqueado por uma hora.",
      emptyAmount: "Informe um valor para ver uma estimativa.",
      invalidAmount: "Informe um valor maior que zero.",
      unavailable:
        "Não há uma estimativa disponível para esta rota no momento.",
      noFee: "Sem taxa",
      availabilityLive: "Disponível hoje",
      availabilityLiveBody: "Real → euro com pagamentos via Pix.",
      availabilitySoon: "Em breve",
      availabilitySoonBody:
        "Mais moedas na América Latina e no Norte da África.",
    },
    education: {
      eyebrow: "Benefícios para a empresa",
      title: "Mais controle sobre cada pagamento internacional.",
      items: [
        {
          title: "Fácil de começar. Simples de receber.",
          body: "Compartilhe links de pagamento por e-mail, WhatsApp ou pelos canais que já utiliza. Os clientes pagam com métodos locais conhecidos, sem cadastro na Money Jar.",
        },
        {
          title: "Grátis para você. Mais valor para os clientes.",
          body: "Pague €0 em tarifas da Money Jar. Os clientes recebem as menores taxas e tarifas, com o custo total apresentado claramente antes do pagamento.",
        },
        {
          title: "Acompanhamento claro. Transferências no dia seguinte.",
          body: "Acompanhe pagamentos e baixe recibos detalhados. Transferimos os euros no próximo dia útil após o cliente pagar a fatura.",
        },
        {
          title: "Receba com confiança.",
          body: "Seu gerente de relacionamento dedicado ajuda você a configurar os pagamentos e acompanhar as transações, oferecendo um contato direto sempre que precisar de suporte.",
        },
      ],
    },
    walkthrough: {
      request: "Solicitação de pagamento",
      course: "Pagamento de fatura · Mariana Costa",
      transferred: "Transferido",
      amount: "Valor solicitado",
      received: "Pagamento recebido",
      receivedTime: "Hoje, 10:42 · Pix",
      paid: "Pix: Pago",
      details: "Ver detalhes do pagamento",
      reference: "Referência",
      status: "Status",
      settled: "Liquidado em EUR",
      eyebrow: "Para sua equipe financeira",
      title: "Saiba o que foi pago e o que precisa de acompanhamento.",
      benefits: [
        {
          title: "Acompanhe o pagamento.",
          body: "Veja quais solicitações aguardam pagamento, quais foram pagas e quando os euros foram transferidos.",
        },
        {
          title: "Associe pagamentos às faturas.",
          body: "Use dados do cliente, referências e registros de transferência para apoiar a conciliação.",
        },
        {
          title: "Receba o valor devido em euros.",
          body: "Defina o valor em EUR que sua empresa precisa receber.",
        },
      ],
    },
    proof: {
      logos: "Empresas que usam a Money Jar",
      showLogo: "Mostrar logo de {name}",
      quote:
        "Usar a Money Jar simplificou nosso processo e acelerou a cobrança dos pagamentos, tornando toda a jornada financeira mais rápida, fluida e eficiente para nossa equipe e nossos alunos.",
      author: "Kim Cerejo",
      role: "CEO · Papo de Intercâmbio",
    },
    faq: {
      eyebrow: "Perguntas frequentes",
      title: "Dúvidas sobre receber pagamentos com a Money Jar.",
      items: [
        {
          question: "Minha empresa paga alguma tarifa?",
          answer:
            "Não. Sua empresa não paga tarifas à Money Jar. O cliente paga a tarifa como parte do pagamento e vê o custo total antes de pagar.",
        },
        {
          question: "Como meu cliente paga?",
          answer:
            "Compartilhe um link de pagamento por e-mail, WhatsApp ou pelo canal de comunicação que já utiliza. O cliente vê o total em reais e paga com Pix pelo próprio aplicativo bancário brasileiro. Não precisa de uma conta Money Jar nem de outro aplicativo.",
        },
        {
          question: "Quando os euros são enviados à conta da minha empresa?",
          answer:
            "Enviamos os euros à conta indicada no próximo dia útil após o pagamento do cliente, sujeito às verificações padrão.",
        },
        {
          question: "Preciso de uma conta bancária brasileira?",
          answer:
            "Não. Seu cliente paga em reais via Pix para a conta de recebimento local da Money Jar no Brasil. Convertemos o pagamento para euros e transferimos o valor para a conta bancária da sua empresa, por exemplo, no AIB ou no Bank of Ireland. Você não precisa abrir nem administrar uma conta bancária no Brasil.",
        },
        {
          question: "Qual taxa de câmbio meu cliente vê?",
          answer:
            "Seu cliente vê uma taxa de câmbio com todos os custos incluídos, incluindo todas as taxas da Money Jar, antes de efetuar o pagamento. O valor total a pagar em reais é definido quando ele gera o código Pix e permanece fixo por uma hora.",
        },
        {
          question:
            "Como posso acompanhar os pagamentos e associá-los às faturas?",
          answer:
            "Acesse seu painel da Money Jar para consultar cada solicitação de pagamento, identificada como Pendente, Pago ou Transferido. Cada pagamento inclui sua referência, ajudando sua equipe financeira a associá-lo à fatura correta. Você também pode baixar as faturas para fazer a conciliação dos pagamentos.",
        },
        {
          question: "O que a Money Jar administra em meu nome?",
          answer:
            "A Money Jar atua como seu agente comercial nomeado, administrando instruções de pagamento, câmbio, transferências para sua conta, registros de pagamento e eventuais correções ou disputas.",
        },
        {
          question: "Quem pode usar a Money Jar Business?",
          answer:
            "Qualquer empresa com uma conta SEPA europeia e clientes no Brasil. Pagamentos do Brasil para a Europa já estão disponíveis, com mais países em breve.",
        },
        {
          question: "Como começar?",
          answer:
            "Preencha o formulário de contato nesta página. Um gerente de relacionamento dedicado entrará em contato no próximo dia útil, orientará as verificações da empresa, ajudará na configuração da equipe e apoiará a primeira solicitação de pagamento.",
        },
        {
          question: "Quais serão os próximos mercados?",
          answer:
            "Estamos expandindo pela América Latina, incluindo o Chile, além do Norte da África e partes da Ásia.",
        },
      ],
    },
    calculator: {
      eyebrow: "Calculadora de cashback",
      title: "Veja seu cashback potencial",
      volume: "Volume de pagamentos",
      volumeAria: "Volume de pagamentos em euros",
      period: "Período do volume",
      periodAria: "Período da estimativa",
      monthly: "Mensal",
      quarterly: "Trimestral",
      annual: "Anual",
      estimate: "Cashback anual estimado",
      fee: "Sua taxa de câmbio estimada",
      disclaimer:
        "A elegibilidade e os termos do cashback dependem do acordo e do volume de pagamentos.",
    },
    guided: {
      eyebrow: "Comece com orientação",
      title: "Comece pelo primeiro pagamento de um cliente.",
      body: "Seu gerente de relacionamento dedicado vai orientar você durante as verificações da empresa, ajudar sua equipe a configurar tudo e dar suporte na criação da sua primeira solicitação de pagamento.",
    },
    cashback: {
      eyebrow: "Cashback por volume",
      title: "Aproveite melhor seu volume de pagamentos.",
      body: "Empresas elegíveis podem negociar cashback com base no volume de cobranças.",
      benefitOne: "Retenha o cashback para aumentar sua margem.",
      benefitTwo: "Repasse o benefício para oferecer mais valor aos clientes.",
    },
    personal: {
      eyebrow: "Money Jar Personal",
      title: "Ajude seus alunos a chegar preparados financeiramente.",
      body: "Para escolas, agências de educação e alojamentos estudantis, a Money Jar Personal ajuda alunos a preparar o dinheiro antes da viagem e administrar gastos após a chegada.",
      slides: [
        {
          title: "Comece antes de sair do Brasil.",
          body: "O aluno pode começar a abrir sua conta Money Jar Personal enquanto prepara a mudança.",
        },
        {
          title: "Converta reais em euros.",
          body: "Adicione dinheiro com Pix, converta para euros e guarde os fundos antes da mudança.",
        },
        {
          title: "Pague custos importantes antes da chegada.",
          body: "Use euros para pagar cursos e acomodação antes da viagem.",
        },
        {
          title: "Prepare-se para os gastos do dia a dia.",
          body: "Após a chegada e a conclusão do cadastro, use um cartão de débito virtual para pagamentos, incluindo Apple Pay e Google Pay.",
        },
      ],
      cta: "Conheça a Money Jar Personal",
      referral:
        "Recompensas por indicação estão disponíveis para contas elegíveis conforme seu contrato de parceria.",
      previous: "Benefício anterior",
      next: "Próximo benefício",
      choose: "Escolher benefício",
      slide: "Mostrar benefício {number}",
    },
    form: {
      eyebrow: "Comece agora",
      title: "Vamos conversar sobre suas cobranças internacionais.",
      intro:
        "Conte-nos sobre sua empresa e de onde vêm seus clientes. Vamos confirmar a disponibilidade da rota de pagamento e orientar você em cada etapa para começar.",
      name: "Nome",
      email: "E-mail profissional",
      organisation: "Organização",
      customersFrom: "País de onde os clientes pagam",
      businessBased: "País onde sua empresa está",
      message: "Mensagem",
      optional: "(opcional)",
      placeholder: "Conte sobre os pagamentos que sua empresa recebe.",
      aria: "Contato com vendas",
      send: "Comece hoje",
      sending: "Enviando mensagem",
      retry: "Tentar novamente",
      error:
        "Não foi possível enviar sua mensagem. Seus dados continuam aqui — verifique a conexão e tente novamente.",
      successTitle: "Obrigado por entrar em contato.",
      successBody:
        "Um dos nossos gerentes de relacionamento entrará em contato até o próximo dia útil.",
      errors: {
        name: "Digite seu nome.",
        email: "Digite seu e-mail profissional.",
        emailValid: "Digite um e-mail profissional válido.",
        organisation: "Digite sua organização.",
      },
    },
    footer: {
      tagline: "O dinheiro que move organizações",
      home: "Início",
      terms: "Termos",
      privacy: "Privacidade",
      rights: "© Money Jar. Todos os direitos reservados.",
    },
    media: {
      hero: "Uma empresária usando o celular em uma mesa de um escritório moderno",
      arrival: "Uma aluna planejando sua mudança com um laptop",
      personal: "Aplicativo e cartão Money Jar Personal",
    },
  },
  es: {
    header: {
      contact: "Empiece hoy",
      language: "Idioma",
      navigation: "Navegación principal",
      how: "Cómo funciona",
      calculator: "Calculadora",
      benefits: "Ventajas",
      faq: "Preguntas frecuentes",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
    },
    corridor: {
      origin: "Brasil",
      destination: "Irlanda",
      live: "Disponible hoy",
      comingSoon: "Próximamente, más mercados",
    },
    paymentExample: {
      label: "Ejemplo ilustrativo del pago de una factura",
      title: "Pago de factura",
      paid: "Pagado con Pix",
      sent: "Solicitud enviada",
      student: "Cliente",
      reference: "Referencia",
    },
    hero: {
      eyebrow: "Cobros de pagos internacionales",
      title: "los pagos a los clientes que se encuentran en el extranjero.",
      emphasis: "Facilite",
      body: (
        <>
          Comparta un enlace, sus clientes pagan en moneda local y usted recibe
          euros el siguiente día hábil.{" "}
          <strong className="font-bold text-pure">
            Gratis para su empresa.
          </strong>
        </>
      ),
    },
    how: {
      eyebrow: "Cómo funciona",
      title: "Del enlace de pago a los euros en su cuenta.",
      steps: [
        {
          title: "Solicite el pago",
          body: "Introduzca el importe debido en euros y añada los datos del cliente y la referencia de pago.",
          status: "Pendiente",
        },
        {
          title: "Comparta el enlace",
          body: "Envíelo por correo, WhatsApp o la plataforma de mensajería que prefiera. El cliente ve el total en su moneda antes de pagar. En Brasil, paga con Pix.",
          status: "Pix: Pagado",
        },
        {
          title: "Reciba euros",
          body: "Vea cuándo ha pagado su cliente. Reciba euros el siguiente día hábil y descargue un recibo de pago detallado para su contabilidad.",
          status: "Transferido",
        },
      ],
    },
    exchangeCalculator: {
      eyebrow: "Calculadora de cambio",
      title: "Vea cuánto pagaría su cliente.",
      intro:
        "Introduzca un importe de cobro en euros para ver el total estimado del cliente.",
      courseFee: "Importe a cobrar",
      payingCurrency: "Moneda de pago",
      brlOption: "BRL — real brasileño",
      currenciesComingSoon: "Próximamente, más monedas de pago",
      studentPays: "El cliente paga",
      estimated: "Estimación en directo",
      estimateIncludes: "Incluye todas las comisiones",
      schoolReceives: "Su empresa recibe",
      schoolFees: "Comisión para su empresa",
      viewBreakdown: "Ver desglose del tipo de cambio",
      hideBreakdown: "Ocultar desglose del tipo de cambio",
      baseRate: "Tipo de cambio base",
      allInRate: "Tipo de cambio integral (VET)",
      liveRates: "Tipos en directo",
      brlExplanation:
        "Las cifras de ejemplo son estimaciones ilustrativas. El importe final en reales se fija cuando el cliente genera su código Pix y queda bloqueado durante una hora.",
      emptyAmount: "Introduzca un importe para ver una estimación.",
      invalidAmount: "Introduzca un importe superior a cero.",
      unavailable:
        "No hay una estimación disponible para esta ruta ahora mismo.",
      noFee: "Sin comisión",
      availabilityLive: "Disponible hoy",
      availabilityLiveBody: "Real → euro con pagos mediante Pix.",
      availabilitySoon: "Próximamente",
      availabilitySoonBody:
        "Más monedas en Latinoamérica y el norte de África.",
    },
    education: {
      eyebrow: "Ventajas para su empresa",
      title: "Más control sobre cada pago internacional.",
      items: [
        {
          title: "Fácil de empezar. Sencillo de cobrar.",
          body: "Comparta enlaces de pago por correo, WhatsApp o sus canales habituales. Los clientes pagan con métodos locales conocidos, sin registrarse en Money Jar.",
        },
        {
          title: "Gratis para usted. Más valor para sus clientes.",
          body: "Pague 0 € en comisiones de Money Jar. Los clientes obtienen los tipos y comisiones más bajos, con el coste total claramente indicado antes de pagar.",
        },
        {
          title: "Seguimiento claro. Transferencias al día siguiente.",
          body: "Siga los pagos y descargue recibos detallados. Transferimos los euros el siguiente día hábil después de que el cliente pague la factura.",
        },
        {
          title: "Cobre con confianza.",
          body: "Su gestor de cuenta personal le ayuda con la configuración de los pagos y su seguimiento, ofreciéndole una persona de contacto de referencia siempre que necesite asistencia.",
        },
      ],
    },
    walkthrough: {
      request: "Solicitud de pago",
      course: "Pago de factura · Mariana Costa",
      transferred: "Transferido",
      amount: "Importe solicitado",
      received: "Pago recibido",
      receivedTime: "Hoy, 10:42 · Pix",
      paid: "Pix: Pagado",
      details: "Ver detalles del pago",
      reference: "Referencia",
      status: "Estado",
      settled: "Liquidado en EUR",
      eyebrow: "Para su equipo de contabilidad",
      title: "Sepa qué se ha pagado y qué necesita seguimiento.",
      benefits: [
        {
          title: "Compruebe el progreso del pago.",
          body: "Vea qué solicitudes están pendientes, cuáles se han pagado y cuándo se transfirieron los euros.",
        },
        {
          title: "Asocie pagos a facturas.",
          body: "Use los datos del cliente, referencias y registros de transferencia para facilitar la conciliación.",
        },
        {
          title: "Cobre el importe debido en euros.",
          body: "Defina el importe en EUR que su empresa necesita recibir.",
        },
      ],
    },
    proof: {
      logos: "Empresas que usan Money Jar",
      showLogo: "Mostrar logo de {name}",
      quote:
        "Usar Money Jar ha simplificado nuestro proceso y acelerado el cobro de pagos, haciendo que todo el recorrido financiero sea más rápido, fluido y eficiente para nuestro equipo y nuestros estudiantes.",
      author: "Kim Cerejo",
      role: "CEO · Papo de Intercambio",
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas sobre cobrar con Money Jar.",
      items: [
        {
          question: "¿Mi empresa paga alguna comisión?",
          answer:
            "No. Su empresa no paga comisiones de Money Jar. El cliente paga la comisión como parte del pago y ve el coste total antes de pagar.",
        },
        {
          question: "¿Cómo paga mi cliente?",
          answer:
            "Comparta un enlace de pago por correo, WhatsApp o su canal de comunicación habitual. El cliente ve el total en reales y paga con Pix desde su propia aplicación bancaria brasileña. No necesita una cuenta de Money Jar ni otra aplicación.",
        },
        {
          question: "¿Cuándo se envían los euros a la cuenta de mi empresa?",
          answer:
            "Enviamos los euros a la cuenta designada el siguiente día hábil después de que pague el cliente, sujeto a las comprobaciones habituales.",
        },
        {
          question: "¿Necesito una cuenta bancaria brasileña?",
          answer:
            "No. Su cliente paga en reales mediante Pix en la cuenta local de recaudación de Money Jar en Brasil. Convertimos el pago a euros y transferimos el importe a la cuenta bancaria de su empresa, por ejemplo, en AIB o Bank of Ireland. No necesita abrir ni gestionar una cuenta bancaria en Brasil.",
        },
        {
          question: "¿Qué tipo de cambio ve mi cliente?",
          answer:
            "Su cliente ve un tipo de cambio con todos los costes incluidos, incluidas todas las comisiones de Money Jar, antes de realizar el pago. El importe total que debe pagar en reales queda fijado al generar el código Pix y se mantiene durante una hora.",
        },
        {
          question:
            "¿Cómo puedo hacer un seguimiento de los pagos y asociarlos a las facturas?",
          answer:
            "Inicie sesión en su panel de Money Jar para consultar cada solicitud de pago, identificada como Pendiente, Pagado o Transferido. Cada pago incluye su referencia, lo que ayuda a su equipo de administración a asociarlo con la factura correspondiente. También puede descargar las facturas para conciliar los pagos.",
        },
        {
          question: "¿Qué gestiona Money Jar en mi nombre?",
          answer:
            "Money Jar actúa como su agente comercial designado y gestiona las instrucciones de pago, el cambio de divisas, las transferencias a su cuenta, los registros de pago y cualquier corrección o disputa.",
        },
        {
          question: "¿Quién puede usar Money Jar Business?",
          answer:
            "Cualquier empresa con una cuenta SEPA europea y clientes en Brasil. Los pagos de Brasil a Europa ya están disponibles y pronto se añadirán más países.",
        },
        {
          question: "¿Cómo empiezo?",
          answer:
            "Complete el formulario de contacto de esta página. Un gestor de cuenta dedicado se pondrá en contacto el siguiente día hábil, le guiará en las comprobaciones de la empresa, ayudará a configurar el equipo y apoyará su primera solicitud de pago.",
        },
        {
          question: "¿Qué mercados serán los siguientes?",
          answer:
            "Nos estamos expandiendo por Latinoamérica, incluido Chile, además del norte de África y partes de Asia.",
        },
      ],
    },
    calculator: {
      eyebrow: "Calculadora de cashback",
      title: "Consulte su posible cashback",
      volume: "Volumen de pagos",
      volumeAria: "Volumen de pagos en euros",
      period: "Periodo del volumen",
      periodAria: "Periodo de estimación",
      monthly: "Mensual",
      quarterly: "Trimestral",
      annual: "Anual",
      estimate: "Cashback anual estimado",
      fee: "Su comisión de cambio estimada",
      disclaimer:
        "La elegibilidad y las condiciones del cashback están sujetas al acuerdo y al volumen de pagos.",
    },
    guided: {
      eyebrow: "Empiece con orientación",
      title: "Comience con el primer pago de un cliente.",
      body: "Su gestor de cuenta personal le guiará durante las verificaciones de la empresa, ayudará a su equipo con la configuración y le acompañará en la creación de su primera solicitud de pago.",
    },
    cashback: {
      eyebrow: "Cashback por volumen",
      title: "Saque más partido a su volumen de pagos.",
      body: "Las empresas elegibles pueden negociar cashback según su volumen de cobros.",
      benefitOne: "Conserve el cashback para aumentar su margen.",
      benefitTwo:
        "Traslade el beneficio para ofrecer más valor a sus clientes.",
    },
    personal: {
      eyebrow: "Money Jar Personal",
      title: "Ayude a sus estudiantes a llegar preparados financieramente.",
      body: "Para escuelas, agencias educativas y alojamientos de estudiantes, Money Jar Personal permite preparar el dinero antes de viajar y gestionar los gastos diarios tras la llegada.",
      slides: [
        {
          title: "Empiece antes de salir de Brasil.",
          body: "Los estudiantes pueden empezar a abrir su cuenta Money Jar Personal mientras preparan la mudanza.",
        },
        {
          title: "Convierta reales en euros.",
          body: "Añada dinero con Pix, conviértalo a euros y guarde los fondos antes de la mudanza.",
        },
        {
          title: "Pague costes importantes antes de llegar.",
          body: "Use euros para pagar cursos y alojamiento antes de viajar.",
        },
        {
          title: "Prepárese para los gastos diarios.",
          body: "Tras la llegada y completar la configuración, use una tarjeta de débito virtual para pagos cotidianos, incluidos Apple Pay y Google Pay.",
        },
      ],
      cta: "Descubra Money Jar Personal",
      referral:
        "Hay recompensas por recomendación para cuentas elegibles según su acuerdo de colaboración.",
      previous: "Ventaja anterior",
      next: "Siguiente ventaja",
      choose: "Elegir ventaja",
      slide: "Mostrar ventaja {number}",
    },
    form: {
      eyebrow: "Empiece ahora",
      title: "Hablemos de sus cobros internacionales.",
      intro:
        "Cuéntenos sobre su empresa y desde qué países realizan los pagos sus clientes. Confirmaremos la disponibilidad de la ruta de pago y le guiaremos durante el proceso para empezar.",
      name: "Nombre",
      email: "Correo profesional",
      organisation: "Organización",
      customersFrom: "País desde el que pagan sus clientes",
      businessBased: "País donde está su empresa",
      message: "Mensaje",
      optional: "(opcional)",
      placeholder: "Cuéntenos sobre los pagos que cobra.",
      aria: "Consulta de ventas",
      send: "Empiece hoy",
      sending: "Enviando consulta",
      retry: "Intentar de nuevo",
      error:
        "No hemos podido enviar tu consulta. Tus datos siguen aquí; comprueba la conexión e inténtalo de nuevo.",
      successTitle: "Gracias por contactar.",
      successBody:
        "Uno de nuestros gestores de cuenta se pondrá en contacto con usted antes del siguiente día hábil.",
      errors: {
        name: "Introduce tu nombre.",
        email: "Introduce tu correo profesional.",
        emailValid: "Introduce un correo profesional válido.",
        organisation: "Introduce tu organización.",
      },
    },
    footer: {
      tagline: "Dinero que mueve organizaciones",
      home: "Inicio",
      terms: "Términos",
      privacy: "Privacidad",
      rights: "© Money Jar. Todos los derechos reservados.",
    },
    media: {
      hero: "Una empresaria usando el móvil en un escritorio de una oficina moderna",
      arrival: "Una estudiante planificando su mudanza con un portátil",
      personal: "Aplicación y tarjeta Money Jar Personal",
    },
  },
} as const

type Language = keyof typeof translations

const LanguageContext = createContext<{
  language: Language
  setLanguage: (language: Language) => void
  copy: typeof translations[Language]
}>({
  language: "en",
  setLanguage: () => undefined,
  copy: translations.en,
})

function useLanguage() {
  return useContext(LanguageContext)
}

type ContactTarget = {
  scrollToContact: () => void
}

type CurrencyCorridor = {
  sendArtwork: string
  receiveArtwork: string
  origin: string
  destination: string
  sendCurrency: string
  receiveCurrency: string
}

// Swap this object when adapting the page for another sales corridor.
const activeCorridor: CurrencyCorridor = {
  sendArtwork: flagBrl,
  receiveArtwork: flagEur,
  origin: "Brazil",
  destination: "Ireland",
  sendCurrency: "BRL",
  receiveCurrency: "EUR",
}

function CorridorIndicator({ corridor }: { corridor: CurrencyCorridor }) {
  const { copy } = useLanguage()

  return (
    <div
      className="flex shrink-0 items-center gap-4 rounded-3xl border border-pure/15 bg-primary px-4 py-3 text-pure shadow-lg shadow-near-black/15 md:gap-5 md:px-5 md:py-4"
      aria-label={`${copy.corridor.origin} — ${copy.corridor.destination}, ${corridor.sendCurrency} — ${corridor.receiveCurrency}`}
    >
      <div className="flex items-center" aria-hidden="true">
        <img
          src={corridor.sendArtwork}
          alt=""
          className="relative z-0 h-12 w-auto object-contain md:h-15"
        />
        <img
          src={corridor.receiveArtwork}
          alt=""
          className="relative z-10 -ml-5 h-12 w-auto object-contain md:-ml-6 md:h-15"
        />
      </div>
      <div className="border-l border-pure/15 pl-4 md:pl-5">
        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-pure/55">
          {copy.corridor.live}
        </div>
        <div className="mt-1 whitespace-nowrap text-base font-bold leading-tight text-accent md:text-lg">
          {corridor.sendCurrency} <span aria-hidden="true">→</span>{" "}
          {corridor.receiveCurrency}
        </div>
        <div className="mt-1 text-[10px] font-medium leading-tight text-pure/45">
          {copy.corridor.comingSoon}
        </div>
      </div>
    </div>
  )
}

type StatusTone = "pending" | "paid" | "transferred"

const statusToneClasses: Record<StatusTone, string> = {
  pending: "border-[#FFD3AE] bg-[#FFF1E6] text-[#C65300]",
  paid: "border-accent/30 bg-success-soft text-kelp",
  transferred: "border-accent bg-accent text-primary",
}

function StatusPill({
  label,
  tone,
  icon: Icon,
}: {
  label: string
  tone: StatusTone
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${statusToneClasses[tone]}`}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      {label}
    </span>
  )
}

function SectionIcon({
  icon: Icon,
  variant,
  className = "",
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  variant: "accent-panel" | "dark-panel" | "light-panel"
  className?: string
}) {
  const variantClasses = {
    "accent-panel": "bg-primary/10 text-primary",
    "dark-panel": "bg-accent/10 text-accent",
    "light-panel": "bg-success-soft text-kelp",
  }[variant]

  return (
    <div
      className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${variantClasses} ${className}`}
      aria-hidden="true"
    >
      <Icon
        className="size-6"
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </div>
  )
}

function SectionHeading({
  eyebrow,
  children,
  light = false,
  gradient = false,
  id,
}: {
  eyebrow?: string
  children: React.ReactNode
  light?: boolean
  gradient?: boolean
  id?: string
}) {
  return (
    <div>
      {eyebrow ? (
        <div
          className={`mb-4 text-xs font-bold uppercase tracking-[0.18em] ${
            light ? "text-accent" : "text-kelp"
          }`}
        >
          {eyebrow}
        </div>
      ) : null}
      <div
        id={id}
        role="heading"
        aria-level={2}
        className={`text-4xl font-bold leading-[1.08] tracking-[-0.035em] md:text-5xl ${
          gradient
            ? "text-brand-gradient"
            : light
              ? "text-pure"
              : "text-primary"
        }`}
      >
        {children}
      </div>
    </div>
  )
}

function Header({ scrollToContact }: ContactTarget) {
  const { copy, language, setLanguage } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigationItems = [
    ["how-it-works", copy.header.how],
    ["calculator", copy.header.calculator],
    ["benefits", copy.header.benefits],
    ["faq", copy.header.faq],
  ] as const

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 32)
    updateHeader()
    window.addEventListener("scroll", updateHeader, { passive: true })
    return () => window.removeEventListener("scroll", updateHeader)
  }, [])

  useEffect(() => {
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", closeMenu)
    return () => window.removeEventListener("keydown", closeMenu)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 hover:border-pure/15 hover:bg-primary/95 hover:shadow-lg hover:shadow-near-black/10 focus-within:border-pure/15 focus-within:bg-primary/95 focus-within:shadow-lg focus-within:shadow-near-black/10 ${
        scrolled
          ? "border-pure/5 bg-primary/60 shadow-sm shadow-near-black/5"
          : "border-pure/10 bg-primary/85 shadow-lg shadow-near-black/10"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1.5 px-2 sm:h-18 sm:gap-3 sm:px-5 md:px-8">
        <img
          className="h-[38px] w-auto max-w-[40vw] sm:h-8 sm:max-w-none"
          src={logoWhite}
          alt="Money Jar Business"
        />
        <nav
          aria-label={copy.header.navigation}
          className="hidden items-center gap-7 xl:flex"
        >
          {navigationItems.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm font-semibold text-pure/65 transition-colors hover:text-accent focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-3">
          <Button
            type="button"
            onClick={scrollToContact}
            className="h-9 shrink-0 rounded-lg bg-accent px-2.5 text-xs font-bold text-primary hover:bg-accent/90 sm:px-4 sm:text-sm"
          >
            {copy.header.contact}
            <ArrowRight
              aria-hidden="true"
              className="hidden size-3.5 rotate-45 sm:block"
            />
          </Button>
          <div
            role="group"
            aria-label={copy.header.language}
            className="hidden items-center rounded-lg border border-pure/15 bg-pure/5 p-1 xl:flex"
          >
            {(["en", "pt", "es"] as const).map((option) => (
              <Button
                key={option}
                type="button"
                variant="ghost"
                aria-pressed={language === option}
                onClick={() => setLanguage(option)}
                className={`h-7 min-w-6 rounded-md px-1 text-[10px] font-bold uppercase sm:min-w-7 sm:px-1.5 ${
                  language === option
                    ? "bg-pure text-primary hover:bg-pure"
                    : "text-pure/60 hover:bg-pure/10 hover:text-pure"
                }`}
              >
                {option}
              </Button>
            ))}
          </div>
          <Button
            type="button"
            variant="ghost"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.header.closeMenu : copy.header.openMenu}
            onClick={() => setMenuOpen((current) => !current)}
            className="size-9 shrink-0 rounded-lg border border-pure/15 p-0 text-pure hover:bg-pure/10 hover:text-pure xl:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-4" />
            ) : (
              <Menu aria-hidden="true" className="size-4" />
            )}
          </Button>
        </div>
      </div>
      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-pure/10 bg-primary/98 px-5 pb-5 pt-3 shadow-xl shadow-near-black/15 xl:hidden"
        >
          <nav
            aria-label={copy.header.navigation}
            className="mx-auto grid max-w-7xl"
          >
            {navigationItems.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="border-b border-pure/10 py-3 text-base font-semibold text-pure transition-colors last:border-b-0 hover:text-accent focus-visible:rounded focus-visible:outline-2 focus-visible:outline-accent"
              >
                {label}
              </a>
            ))}
          </nav>
          <div
            role="group"
            aria-label={copy.header.language}
            className="mx-auto mt-4 flex max-w-7xl items-center gap-2"
          >
            <span className="mr-2 text-xs font-bold uppercase tracking-[0.14em] text-pure/45">
              {copy.header.language}
            </span>
            {(["en", "pt", "es"] as const).map((option) => (
              <Button
                key={option}
                type="button"
                variant="ghost"
                aria-pressed={language === option}
                onClick={() => {
                  setLanguage(option)
                  setMenuOpen(false)
                }}
                className={`h-8 min-w-9 rounded-md px-2 text-xs font-bold uppercase ${
                  language === option
                    ? "bg-pure text-primary hover:bg-pure"
                    : "border border-pure/15 text-pure/60 hover:bg-pure/10 hover:text-pure"
                }`}
              >
                {option}
              </Button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}

function PaymentExample({ compact = false }: { compact?: boolean }) {
  // [REPLACE: invoice payment widget or approved product capture]
  const { copy } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [paid, setPaid] = useState(Boolean(reduceMotion))

  useEffect(() => {
    if (reduceMotion) {
      setPaid(true)
      return
    }
    const timer = window.setTimeout(() => setPaid(true), 1100)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  return (
    <div
      className={`border border-primary/10 bg-pure text-primary shadow-xl shadow-primary/10 ${
        compact ? "rounded-xl p-4" : "rounded-2xl p-5 md:p-6"
      }`}
      aria-label={copy.paymentExample.label}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
            {copy.paymentExample.title}
          </div>
          <div className="mt-1 text-2xl font-bold">€1,250.00</div>
        </div>
        <motion.div
          layout
          className={`flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold ${
            paid ? "bg-success-soft text-kelp" : "bg-foam text-primary"
          }`}
          aria-live="polite"
        >
          {paid ? (
            <CheckCircle2 aria-hidden="true" className="size-4" />
          ) : (
            <RefreshCw aria-hidden="true" className="size-4" />
          )}
          {paid ? copy.paymentExample.paid : copy.paymentExample.sent}
        </motion.div>
      </div>
      <div className="grid gap-3 border-t border-primary/10 pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-ink-muted">{copy.paymentExample.student}</span>
          <span className="font-semibold">Mariana Costa</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-ink-muted">
            {copy.paymentExample.reference}
          </span>
          <span className="font-mono text-xs font-bold">INV-2048-MC</span>
        </div>
      </div>
    </div>
  )
}

function Hero({ scrollToContact }: ContactTarget) {
  const { copy } = useLanguage()
  const reduceMotion = useReducedMotion()

  return (
    <section className="bg-hero-gradient relative overflow-hidden pt-28 text-pure md:min-h-[820px] md:pt-16">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 md:min-h-[820px] md:grid-cols-12 md:px-8 md:pb-0">
        <div className="relative z-10 md:col-span-6 md:pr-8">
          <div className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
            {copy.hero.eyebrow}
          </div>
          <div
            role="heading"
            aria-level={1}
            className="text-5xl font-bold leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl"
          >
            <span className="text-brand-gradient-accent block whitespace-nowrap pb-[0.08em] leading-[1.08]">
              {copy.hero.emphasis}
            </span>
            <span className="block">{copy.hero.title}</span>
          </div>
          <p className="mt-7 max-w-xl text-lg leading-normal text-pure/75 md:text-xl">
            {copy.hero.body}
          </p>
          <Button
            type="button"
            onClick={scrollToContact}
            className="mt-8 h-13 rounded-xl bg-accent px-7 text-base font-bold text-primary shadow-lg shadow-accent/15 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-xl focus-visible:ring-pure/60"
          >
            {copy.header.contact}
            <ArrowRight aria-hidden="true" className="rotate-45" />
          </Button>
        </div>

        <div className="relative md:col-span-6 md:ml-2">
          <motion.div
            whileHover={
              reduceMotion
                ? undefined
                : { rotateX: -0.8, rotateY: 1.2, scale: 1.008, y: -2 }
            }
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 24,
              mass: 0.7,
            }}
            style={{ transformPerspective: 1200, willChange: "transform" }}
            className="aspect-[4/5] overflow-hidden rounded-3xl border border-pure/10 shadow-2xl shadow-near-black/20 drop-shadow-md md:aspect-[0.86]"
          >
            <img
              className="h-full w-full object-cover object-center"
              src={heroBusiness}
              alt={copy.media.hero}
            />
          </motion.div>
          <motion.div
            whileHover={
              reduceMotion
                ? undefined
                : { rotateX: 1.5, rotateY: -2, scale: 1.01, y: -2 }
            }
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 24,
              mass: 0.7,
            }}
            style={{ transformPerspective: 1000, willChange: "transform" }}
            className="absolute right-2 top-6 z-10 drop-shadow-md md:right-[-1rem] md:top-10"
          >
            <CorridorIndicator corridor={activeCorridor} />
          </motion.div>
          <motion.div
            whileHover={
              reduceMotion
                ? undefined
                : { rotateX: -1.5, rotateY: 1.5, scale: 1.01, y: -3 }
            }
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 24,
              mass: 0.7,
            }}
            style={{ transformPerspective: 1000, willChange: "transform" }}
            className="relative z-10 -mt-10 ml-4 max-w-sm drop-shadow-md sm:ml-auto sm:mr-6 md:-mt-24 md:mr-[-1rem]"
          >
            <PaymentExample compact />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const steps = [
  {
    number: "01",
    icon: Link2,
    status: {
      tone: "pending" as const,
      icon: Clock3,
    },
  },
  {
    number: "02",
    icon: Smartphone,
    status: {
      tone: "paid" as const,
      icon: CheckCircle2,
    },
  },
  {
    number: "03",
    icon: Euro,
    status: {
      tone: "transferred" as const,
      icon: ArrowRight,
    },
  },
]

const connectorDotsPerSegment = 16
const connectorDotPositions = Array.from(
  { length: connectorDotsPerSegment },
  (_, index) => (index / (connectorDotsPerSegment - 1)) * 100,
)

function ConnectorDots({
  direction,
  active,
  reduceMotion,
  startIndex,
}: {
  direction: "horizontal" | "vertical"
  active: boolean
  reduceMotion: boolean | null
  startIndex: number
}) {
  return (
    <>
      {connectorDotPositions.map((position, index) => (
        <span
          key={position}
          aria-hidden="true"
          className={`absolute size-3 rounded-full bg-accent/20 ${
            direction === "vertical"
              ? "left-1/2 -translate-x-1/2"
              : "top-1/2 -translate-y-1/2"
          }`}
          style={
            direction === "vertical"
              ? { top: `${position}%` }
              : { left: `${position}%` }
          }
        >
          <motion.span
            className="absolute inset-[3px] rounded-full bg-accent"
            animate={
              active && !reduceMotion
                ? {
                    opacity: [0.35, 1, 0.35],
                    scale: [0.8, 1.3, 0.8],
                  }
                : { opacity: 0.7, scale: 1 }
            }
            transition={
              active && !reduceMotion
                ? {
                    delay: 0.5 + (startIndex + index) * 0.08,
                    duration: 0.65,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 1.75,
                  }
                : { duration: 0 }
            }
          />
        </span>
      ))}
    </>
  )
}

function PaymentSteps() {
  const { copy } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-20%" })
  const reduceMotion = useReducedMotion()

  return (
    <section id="how-it-works" className="scroll-mt-20 bg-pure pb-16 pt-[65px]">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={copy.how.eyebrow} gradient>
            {copy.how.title}
          </SectionHeading>
        </div>
        <div
          ref={ref}
          className="relative mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8"
        >
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="relative flex gap-5 md:block">
                {index < steps.length - 1 ? (
                  <>
                    <div className="absolute bottom-[-4.25rem] left-7 top-7 w-px md:hidden">
                      <ConnectorDots
                        direction="vertical"
                        active={inView}
                        reduceMotion={reduceMotion}
                        startIndex={index * (connectorDotsPerSegment - 1)}
                      />
                    </div>
                    <div className="absolute left-7 top-7 hidden h-px w-[calc(100%+2rem)] md:block">
                      <ConnectorDots
                        direction="horizontal"
                        active={inView}
                        reduceMotion={reduceMotion}
                        startIndex={index * (connectorDotsPerSegment - 1)}
                      />
                    </div>
                  </>
                ) : null}
                <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-accent md:mb-7">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView || reduceMotion ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: reduceMotion ? 0 : index * 0.14,
                    duration: 0.3,
                  }}
                >
                  <div className="mb-2 text-xs font-bold tracking-[0.16em] text-kelp">
                    {step.number}
                  </div>
                  <div
                    role="heading"
                    aria-level={3}
                    className="text-xl font-bold text-primary"
                  >
                    {copy.how.steps[index].title}
                  </div>
                  <div className="mt-3">
                    <StatusPill
                      label={copy.how.steps[index].status}
                      tone={step.status.tone}
                      icon={step.status.icon}
                    />
                  </div>
                  <p className="mt-3 max-w-sm leading-normal text-ink-muted">
                    {copy.how.steps[index].body}
                  </p>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

type ExchangeCalculatorCopy = {
  [Key in keyof typeof translations.en.exchangeCalculator]: string
}

type ExchangeRoute = {
  id: "BRL"
  currency: "BRL"
  allInRate: number
  baseRate?: number
  available: boolean
  optionLabel: "brlOption"
  explanation: "brlExplanation"
}

const exchangeRoutes: ExchangeRoute[] = [
  {
    id: "BRL",
    currency: "BRL",
    baseRate: 6.498,
    allInRate: 6.6604,
    available: true,
    optionLabel: "brlOption",
    explanation: "brlExplanation",
  },
]

function formatCurrency(
  amount: number,
  currency: "BRL" | "EUR",
  language: Language,
) {
  const locale =
    language === "pt" ? "pt-BR" : language === "es" ? "es-ES" : "en-US"

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

function ExchangeCalculator({ labels }: { labels: ExchangeCalculatorCopy }) {
  const { language } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [amountInput, setAmountInput] = useState("500")
  const [routeId, setRouteId] = useState<ExchangeRoute["id"]>("BRL")
  const [breakdownOpen, setBreakdownOpen] = useState(false)
  const route =
    exchangeRoutes.find((candidate) => candidate.id === routeId) ??
    exchangeRoutes[0]
  const amount = Number(amountInput.replace(",", "."))
  const isEmpty = amountInput.trim() === ""
  const isValid = !isEmpty && Number.isFinite(amount) && amount > 0
  const canEstimate = isValid && route.available
  const payerTotal = amount * route.allInRate
  const ratePrefix = route.currency === "BRL" ? "R$" : "$"
  const idPrefix = "exchange"

  const updateAmount = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value
    if (/^\d*(?:[.,]\d{0,2})?$/.test(nextValue)) {
      setAmountInput(nextValue)
    }
  }

  const controls = (
    <div className="grid gap-6">
      <div>
        <Label
          htmlFor={`${idPrefix}-course-fee`}
          className="text-sm font-bold text-pure"
        >
          {labels.courseFee}
        </Label>
        <div className="relative mt-2">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 flex items-center pl-4 text-xl font-bold text-pure"
          >
            €
          </span>
          <Input
            id={`${idPrefix}-course-fee`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={amountInput}
            onChange={updateAmount}
            aria-describedby={
              !isValid ? `${idPrefix}-course-fee-error` : undefined
            }
            aria-invalid={!isEmpty && !isValid}
            className="h-14 rounded-xl border-pure/15 bg-pure/10 pl-10 pr-16 text-xl font-bold text-pure shadow-none placeholder:text-pure/35 focus-visible:border-accent focus-visible:ring-accent/20"
          />
          <span className="absolute inset-y-0 right-0 flex items-center gap-1.5 pr-4 text-xs font-bold tracking-[0.08em] text-pure/50">
            <span aria-hidden="true">🇪🇺</span> EUR
          </span>
        </div>
        {!isValid ? (
          <p
            id={`${idPrefix}-course-fee-error`}
            role="alert"
            className="mt-3 flex items-center gap-2 text-sm font-medium text-pure"
          >
            <CircleAlert
              aria-hidden="true"
              className="size-4 shrink-0 text-accent"
            />
            {isEmpty ? labels.emptyAmount : labels.invalidAmount}
          </p>
        ) : null}
      </div>

      <div>
        <Label
          htmlFor={`${idPrefix}-paying-currency`}
          className="text-sm font-bold text-pure"
        >
          {labels.payingCurrency}
        </Label>
        <div className="relative mt-2">
          <select
            id={`${idPrefix}-paying-currency`}
            value={routeId}
            onChange={(event) =>
              setRouteId(event.target.value as ExchangeRoute["id"])
            }
            className="h-14 w-full appearance-none rounded-xl border border-pure/15 bg-pure/10 px-4 pr-11 text-sm font-semibold text-pure outline-none transition-[border-color,box-shadow] focus-visible:border-accent focus-visible:ring-4 focus-visible:ring-accent/15 [&>option]:bg-primary"
          >
            {exchangeRoutes.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>
                🇧🇷 {labels[candidate.optionLabel]}
              </option>
            ))}
            <option value="coming-soon" disabled>
              {labels.currenciesComingSoon}
            </option>
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-pure/50"
          />
        </div>
      </div>
    </div>
  )

  const outputItems = canEstimate
    ? [
        {
          label: labels.studentPays,
          value: formatCurrency(payerTotal, route.currency, language),
          currency: route.currency,
          qualifier: labels.estimated,
        },
        {
          label: labels.schoolReceives,
          value: formatCurrency(amount, "EUR", language),
          currency: "EUR",
          qualifier: "",
        },
        {
          label: labels.schoolFees,
          value: formatCurrency(0, "EUR", language),
          currency: "EUR",
          qualifier: labels.noFee,
        },
      ]
    : []

  const outputs = canEstimate ? (
    <motion.div
      key={route.id}
      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.18 }}
      aria-live="polite"
      className="divide-y divide-pure/10"
    >
      {outputItems.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
        >
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-pure/65">
            {item.label}
            {item.qualifier ? (
              <span className="text-xs font-bold text-accent">
                {item.qualifier}
              </span>
            ) : null}
          </div>
          <div className="flex items-baseline gap-2 sm:justify-end">
            <span className="text-2xl font-bold tracking-[-0.025em] tabular-nums text-pure sm:text-3xl">
              {item.value}
            </span>
            <span className="text-xs font-bold text-pure/40">
              {item.currency}
            </span>
          </div>
        </div>
      ))}
    </motion.div>
  ) : (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-52 items-center justify-center border-y border-dashed border-pure/15 p-8 text-center"
    >
      <div>
        <CircleAlert
          aria-hidden="true"
          className="mx-auto size-6 text-accent"
        />
        <p className="mt-3 max-w-sm text-sm leading-normal text-pure/55">
          {!isValid
            ? isEmpty
              ? labels.emptyAmount
              : labels.invalidAmount
            : labels.unavailable}
        </p>
      </div>
    </div>
  )

  const disclosure = canEstimate ? (
    <div className="mt-5 overflow-hidden rounded-xl border border-pure/10 bg-near-black/25">
      <Button
        type="button"
        variant="ghost"
        aria-expanded={breakdownOpen}
        aria-controls={`${idPrefix}-rate-breakdown`}
        onClick={() => setBreakdownOpen((current) => !current)}
        className="h-auto min-h-14 w-full justify-between gap-4 whitespace-normal rounded-xl px-4 py-3 text-left text-pure hover:bg-pure/10 hover:text-pure focus-visible:ring-accent/40"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-pure/65">
          <CheckCircle2
            aria-hidden="true"
            className="size-4 shrink-0 text-accent"
          />
          {labels.estimateIncludes}
        </span>
        <span className="flex shrink-0 items-center gap-2 text-xs font-bold text-accent">
          {breakdownOpen ? labels.hideBreakdown : labels.viewBreakdown}
          <ChevronDown
            aria-hidden="true"
            className={`size-4 transition-transform duration-150 ${
              breakdownOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </Button>
      <div
        id={`${idPrefix}-rate-breakdown`}
        className={`grid overflow-hidden transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${
          breakdownOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-pure/10 px-4 py-5">
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-1.5 pb-1 text-xs font-bold uppercase tracking-[0.1em] text-accent">
                <Radio
                  aria-hidden="true"
                  className="size-3.5 motion-safe:animate-pulse"
                />
                {labels.liveRates}
              </div>
              {route.baseRate ? (
                <div className="flex justify-between gap-4">
                  <span className="text-pure/50">{labels.baseRate}</span>
                  <span className="font-bold text-pure">
                    €1 = {ratePrefix}
                    {route.baseRate.toFixed(4)}
                  </span>
                </div>
              ) : null}
              <div className="flex justify-between gap-4">
                <span className="text-pure/50">{labels.allInRate}</span>
                <span className="font-bold text-pure">
                  €1 = {ratePrefix}
                  {route.allInRate.toFixed(4)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pb-3">
                <span className="text-pure/65">{labels.schoolFees}</span>
                <span className="flex items-center gap-2 font-bold text-accent">
                  {formatCurrency(0, "EUR", language)}
                  <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-primary">
                    {labels.noFee}
                  </span>
                </span>
              </div>
            </div>
            <p className="mt-4 border-t border-pure/10 pt-4 text-sm leading-normal text-pure/50">
              {labels[route.explanation]}
            </p>
          </div>
        </div>
      </div>
    </div>
  ) : null

  return (
    <div className="bg-product-gradient overflow-hidden rounded-3xl border border-pure/10 text-pure shadow-xl shadow-primary/20">
      <div className="flex items-center justify-between gap-5 border-b border-pure/10 px-5 py-5 sm:px-7">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            {labels.payingCurrency}
          </div>
          <div
            role="heading"
            aria-level={3}
            className="mt-1 text-lg font-bold tracking-tight text-pure"
          >
            {route.currency} → EUR
          </div>
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-pure/10 text-accent">
          <ArrowLeftRight aria-hidden="true" className="size-5" />
        </div>
      </div>

      <div className="grid min-w-0 lg:grid-cols-12">
        <div className="min-w-0 bg-near-black/20 p-5 sm:p-7 lg:col-span-5">
          {controls}
        </div>
        <div className="min-w-0 p-5 sm:p-7 lg:col-span-7">
          {outputs}
          {disclosure}
        </div>
      </div>
    </div>
  )
}

function ExchangeCalculatorSection() {
  const { copy } = useLanguage()

  return (
    <section
      id="calculator"
      className="scroll-mt-20 border-y border-primary/5 bg-foam/40 px-0 pb-16 pt-[65px]"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-x-20 gap-y-2.5 lg:grid-cols-12 lg:items-end">
          <div className="max-w-3xl lg:col-span-7">
            <SectionHeading eyebrow={copy.exchangeCalculator.eyebrow} gradient>
              {copy.exchangeCalculator.title}
            </SectionHeading>
          </div>
          <p className="mx-0 my-[30px] max-w-xl text-left text-lg leading-normal text-ink-muted lg:col-span-5">
            {copy.exchangeCalculator.intro}
          </p>
        </div>
        <div className="mt-10 md:mt-14">
          <ExchangeCalculator labels={copy.exchangeCalculator} />
        </div>
        <div
          role="note"
          className="mt-5 flex items-start gap-3 rounded-xl border border-primary/15 bg-accent p-4 shadow-lg shadow-accent/15"
        >
          <div className="min-w-0 flex-1">
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
              <div className="flex items-start gap-2">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-primary"
                />
                <p className="text-sm leading-snug text-primary">
                  <strong className="font-bold">
                    {copy.exchangeCalculator.availabilityLive}
                  </strong>
                  {" · "}
                  {copy.exchangeCalculator.availabilityLiveBody}
                </p>
              </div>
              <div className="flex items-start gap-2 border-t border-primary/15 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                <Clock3
                  aria-hidden="true"
                  className="mt-0.5 size-3.5 shrink-0 text-primary/70"
                />
                <p className="text-sm leading-snug text-primary/75">
                  <strong className="font-bold text-primary">
                    {copy.exchangeCalculator.availabilitySoon}
                  </strong>
                  {" · "}
                  {copy.exchangeCalculator.availabilitySoonBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function EducationBenefit({
  icon,
  heading,
  body,
  className = "",
}: {
  icon: React.ReactNode
  heading: React.ReactNode
  body: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`flex items-start gap-5 rounded-2xl border border-primary/10 bg-pure p-6 shadow-sm shadow-primary/5 md:p-7 ${className}`}
    >
      <div
        className="flex size-12 shrink-0 items-center justify-center rounded-full bg-success-soft text-kelp"
        aria-hidden="true"
      >
        {icon}
      </div>
      <div>
        <div
          role="heading"
          aria-level={3}
          className="text-xl font-bold leading-snug text-primary"
        >
          {heading}
        </div>
        <p className="mt-3 leading-normal text-ink-muted">{body}</p>
      </div>
    </div>
  )
}

function EducationBenefits() {
  const { copy } = useLanguage()

  return (
    <section id="benefits" className="scroll-mt-20 bg-soft-gradient py-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:items-start lg:gap-10 md:px-8">
        <div className="lg:col-span-4 lg:pr-6">
          <SectionHeading eyebrow={copy.education.eyebrow} gradient>
            {copy.education.title}
          </SectionHeading>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:col-span-8">
          <EducationBenefit
            icon={<Send className="size-6 -translate-x-0.5 translate-y-0.5" />}
            heading={copy.education.items[0].title}
            body={copy.education.items[0].body}
          />
          <EducationBenefit
            icon={
              <span className="text-xl font-semibold tracking-[-0.04em]">
                €0
              </span>
            }
            heading={copy.education.items[1].title}
            body={copy.education.items[1].body}
          />
          <EducationBenefit
            icon={<CalendarCheck className="size-6" />}
            heading={copy.education.items[2].title}
            body={copy.education.items[2].body}
          />
          <EducationBenefit
            icon={
              <>
                {/* [REPLACE: relationship manager] */}
                <Headset className="size-6" />
              </>
            }
            heading={copy.education.items[3].title}
            body={copy.education.items[3].body}
          />
        </div>
      </div>
    </section>
  )
}

function PaymentRequestDetail() {
  // [REPLACE: payment status capture]
  const { copy } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-product-gradient rounded-3xl border border-pure/10 p-5 text-pure shadow-xl shadow-primary/10 md:p-8">
      <div className="flex items-center justify-between border-b border-pure/10 pb-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.14em] text-pure/50">
            {copy.walkthrough.request}
          </div>
          <div className="mt-1 text-lg font-bold">
            {copy.walkthrough.course}
          </div>
        </div>
        <StatusPill
          label={copy.walkthrough.transferred}
          tone="transferred"
          icon={ArrowRight}
        />
      </div>
      <div className="py-8">
        <div className="text-sm text-pure/60">{copy.walkthrough.amount}</div>
        <div className="mt-1 text-4xl font-bold">€1,250.00</div>
        <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-pure/10 p-4">
          <div>
            <div className="text-sm font-bold">{copy.walkthrough.received}</div>
            <div className="text-xs text-pure/55">
              {copy.walkthrough.receivedTime}
            </div>
          </div>
          <StatusPill
            label={copy.walkthrough.paid}
            tone="paid"
            icon={CheckCircle2}
          />
        </div>
      </div>
      <Button
        type="button"
        variant="ghost"
        aria-expanded={open}
        aria-controls="payment-details"
        onClick={() => setOpen((current) => !current)}
        className="h-11 w-full justify-between rounded-xl border border-pure/15 px-4 text-pure hover:bg-pure/10 hover:text-pure focus-visible:ring-accent"
      >
        {copy.walkthrough.details}
        <ChevronDown
          aria-hidden="true"
          className={`transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </Button>
      <div
        id="payment-details"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-200 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <div className="mt-4 grid gap-3 rounded-xl bg-pure p-4 text-sm text-primary">
            <div className="flex justify-between gap-4">
              <span className="text-ink-muted">
                {copy.walkthrough.reference}
              </span>
              <span className="flex items-center gap-2 font-mono text-xs font-bold">
                INV-2048-MC <Copy aria-hidden="true" className="size-3.5" />
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-ink-muted">{copy.walkthrough.status}</span>
              <span className="font-bold text-kelp">
                {copy.walkthrough.settled}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Benefits() {
  // [REPLACE: approved school quote, case example or partner logo]
  const { copy } = useLanguage()

  return (
    <section className="border-t border-primary/5 bg-foam/40 pb-16 pt-[65px]">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-12 md:items-center md:px-8">
        <div className="md:col-span-6">
          <PaymentRequestDetail />
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <SectionHeading eyebrow={copy.walkthrough.eyebrow}>
            {copy.walkthrough.title}
          </SectionHeading>
          <div className="mt-10 divide-y divide-primary/10">
            {copy.walkthrough.benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-4 py-6 first:pt-0">
                <div className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                  <Check
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={3}
                  />
                </div>
                <div>
                  <div className="font-bold text-primary">{benefit.title}</div>
                  <p className="mt-1 leading-normal text-ink-muted">
                    {benefit.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const customerMarks = [
  {
    name: "SEDA College",
    logo: sedaCollegeLogo,
  },
  {
    name: "Academic Bridge English School",
    logo: academicBridgeLogo,
  },
  {
    name: "Papo de Intercâmbio",
    logo: papoDeIntercambioLogo,
  },
]

function CustomerLogoCarousel() {
  const { copy } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [activeMark, setActiveMark] = useState(0)
  const activeCustomer = customerMarks[activeMark]

  useEffect(() => {
    if (reduceMotion) return

    const interval = window.setInterval(() => {
      setActiveMark((current) => (current + 1) % customerMarks.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [reduceMotion])

  return (
    <div className="rounded-3xl border border-pure/10 bg-pure/5 p-5 md:p-6">
      <div className="text-sm font-semibold text-pure/70">
        {copy.proof.logos}
      </div>

      <motion.div
        key={activeCustomer.name}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.9 }}
        className="mt-5 flex min-h-32 items-center justify-center rounded-2xl bg-pure p-5"
        aria-live="off"
      >
        <img
          src={activeCustomer.logo}
          alt={copy.proof.showLogo.replace("{name}", activeCustomer.name)}
          className="max-h-16 w-full max-w-64 object-contain"
        />
      </motion.div>
    </div>
  )
}

function TrustProof() {
  const { copy } = useLanguage()

  return (
    <section className="bg-primary py-16 text-pure md:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:items-center md:px-8">
        <div className="md:col-span-7">
          <div className="max-w-3xl">
            <div className="relative pl-11 sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute -left-1 -top-4 font-serif text-[5.5rem] leading-none text-accent/35"
              >
                “
              </span>
              <blockquote className="text-lg font-medium italic leading-normal tracking-[-0.01em] text-pure/90 md:text-xl">
                {copy.proof.quote}
              </blockquote>
              <div
                aria-hidden="true"
                className="-mt-2 h-9 text-right font-serif text-[4.5rem] leading-none text-accent/35"
              >
                ”
              </div>
              <div className="mt-3 border-t border-pure/10 pt-4">
                <div className="text-base font-bold text-accent">
                  {copy.proof.author}
                </div>
                <div className="mt-1 text-sm text-pure/55">
                  {copy.proof.role}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <CustomerLogoCarousel />
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const { copy } = useLanguage()

  return (
    <section id="faq" className="scroll-mt-20 bg-pure py-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4 md:pr-6">
          <SectionHeading eyebrow={copy.faq.eyebrow} gradient>
            {copy.faq.title}
          </SectionHeading>
        </div>
        <div className="border-t border-primary/10 md:col-span-7 md:col-start-6">
          {copy.faq.items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-primary/10"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left font-bold leading-snug text-primary outline-none transition-colors hover:text-kelp focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden md:py-6 md:text-lg">
                <span>{item.question}</span>
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-success-soft text-kelp">
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 pr-10 leading-normal text-ink-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function CashbackCalculator() {
  const { copy, language } = useLanguage()
  const [paymentVolume, setPaymentVolume] = useState([100000])
  const [period, setPeriod] = useState<"monthly" | "quarterly" | "annual">(
    "monthly",
  )
  const [announcement, setAnnouncement] = useState("")
  const euroFormatter = new Intl.NumberFormat(
    language === "pt" ? "pt-BR" : language === "es" ? "es-ES" : "en-IE",
    {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    },
  )

  useEffect(() => {
    setAnnouncement("")
  }, [language])

  const periodMultiplier = {
    monthly: 12,
    quarterly: 4,
    annual: 1,
  }[period]
  const annualVolume = paymentVolume[0] * periodMultiplier
  const negotiatedFee =
    annualVolume >= 3000000
      ? 1.9
      : annualVolume >= 1200000
        ? 2.1
        : annualVolume >= 600000
          ? 2.3
          : annualVolume >= 300000
            ? 2.4
            : 2.5
  const estimate = annualVolume * ((2.5 - negotiatedFee) / 100)

  const calculate = (
    volume: number,
    selectedPeriod: "monthly" | "quarterly" | "annual",
  ) => {
    const multiplier = {
      monthly: 12,
      quarterly: 4,
      annual: 1,
    }[selectedPeriod]
    const normalisedVolume = volume * multiplier
    const fee =
      normalisedVolume >= 3000000
        ? 1.9
        : normalisedVolume >= 1200000
          ? 2.1
          : normalisedVolume >= 600000
            ? 2.3
            : normalisedVolume >= 300000
              ? 2.4
              : 2.5

    return {
      cashback: normalisedVolume * ((2.5 - fee) / 100),
      fee,
    }
  }

  const announceEstimate = (
    volume = paymentVolume[0],
    selectedPeriod = period,
  ) => {
    const result = calculate(volume, selectedPeriod)
    setAnnouncement(
      `${copy.calculator.estimate}: ${euroFormatter.format(
        result.cashback,
      )}. ${copy.calculator.fee}: ${result.fee.toFixed(1)}%.`,
    )
  }

  const changePeriod = (selectedPeriod: "monthly" | "quarterly" | "annual") => {
    setPeriod(selectedPeriod)
    announceEstimate(paymentVolume[0], selectedPeriod)
  }

  return (
    <div className="bg-product-gradient rounded-3xl border border-pure/10 p-5 text-pure shadow-xl shadow-primary/20 md:p-7">
      <div className="flex items-start justify-between gap-5 border-b border-pure/10 pb-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
            {copy.calculator.eyebrow}
          </div>
          <div
            role="heading"
            aria-level={3}
            className="mt-2 text-xl font-bold tracking-tight text-pure"
          >
            {copy.calculator.title}
          </div>
        </div>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-pure/10 text-accent">
          <Calculator aria-hidden="true" className="size-5" />
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-end justify-between gap-4">
          <Label htmlFor="payment-volume" className="text-pure">
            {copy.calculator.volume}
          </Label>
          <output
            htmlFor="payment-volume"
            className="text-2xl font-bold tabular-nums text-pure"
          >
            {euroFormatter.format(paymentVolume[0])}
          </output>
        </div>
        <Slider
          id="payment-volume"
          min={10000}
          max={500000}
          step={10000}
          value={paymentVolume}
          onValueChange={setPaymentVolume}
          onValueCommit={(value) => announceEstimate(value[0], period)}
          aria-label={copy.calculator.volumeAria}
          className="cashback-slider mt-5 [&_[data-slot=slider-range]]:bg-accent [&_[data-slot=slider-thumb]]:border-accent [&_[data-slot=slider-thumb]]:bg-pure [&_[data-slot=slider-track]]:h-2 [&_[data-slot=slider-track]]:bg-pure/15"
        />
        <div className="mt-2 flex justify-between text-xs text-pure/50">
          <span>€10k</span>
          <span>€500k</span>
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm font-semibold text-pure">
          {copy.calculator.period}
        </div>
        <div
          role="group"
          aria-label={copy.calculator.periodAria}
          className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-pure/10 bg-near-black/30 p-1.5"
        >
          {([
            ["monthly", copy.calculator.monthly],
            ["quarterly", copy.calculator.quarterly],
            ["annual", copy.calculator.annual],
          ] as const).map(([value, label]) => (
            <Button
              key={value}
              type="button"
              variant="ghost"
              aria-pressed={period === value}
              onClick={() => changePeriod(value)}
              className={`h-10 rounded-lg text-sm ${
                period === value
                  ? "bg-accent font-bold text-primary shadow-sm hover:bg-accent/90"
                  : "text-pure/65 hover:bg-pure/10 hover:text-pure"
              }`}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-pure/10 bg-pure/10 p-5 text-pure">
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
          {copy.calculator.estimate}
        </div>
        <div className="mt-2 text-4xl font-bold tracking-tight tabular-nums">
          {euroFormatter.format(estimate)}
        </div>
      </div>

      <p className="mt-4 text-xs leading-normal text-pure/50">
        {copy.calculator.disclaimer}
      </p>
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </div>
  )
}

function PersonalBenefitCarousel() {
  const { copy } = useLanguage()
  const reduceMotion = useReducedMotion()
  const [activeSlide, setActiveSlide] = useState(0)
  const touchStart = useRef<number | null>(null)
  const slides = copy.personal.slides

  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length)
  }

  return (
    <div
      className="mt-10"
      role="region"
      aria-roledescription="carousel"
      aria-label={copy.personal.eyebrow}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          showSlide(activeSlide - 1)
        }
        if (event.key === "ArrowRight") {
          event.preventDefault()
          showSlide(activeSlide + 1)
        }
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return
        const distance =
          (event.changedTouches[0]?.clientX ?? touchStart.current) -
          touchStart.current
        if (Math.abs(distance) > 45) {
          showSlide(activeSlide + (distance < 0 ? 1 : -1))
        }
        touchStart.current = null
      }}
    >
      <div className="grid overflow-hidden rounded-3xl border border-pure/10 bg-pure/5 sm:grid-cols-5">
        <div className="relative min-h-64 overflow-hidden bg-accent/10 sm:col-span-2">
          <motion.img
            key={activeSlide}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: activeSlide === 0 ? 1.18 : 0.98 }
            }
            animate={{ opacity: 1, scale: activeSlide === 0 ? 1.2 : 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="absolute inset-0 h-full w-full object-contain p-5"
            src={personalSlideImages[activeSlide]}
            alt={copy.media.personal}
          />
        </div>
        <motion.div
          key={slides[activeSlide].title}
          initial={reduceMotion ? false : { opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
          className="flex min-h-64 flex-col justify-center p-6 sm:col-span-3 md:p-8"
          aria-live="polite"
        >
          <div
            role="heading"
            aria-level={3}
            className="text-2xl font-bold leading-tight text-pure"
          >
            {slides[activeSlide].title}
          </div>
          <p className="mt-3 leading-normal text-pure/65">
            {slides[activeSlide].body}
          </p>
        </motion.div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div
          className="flex items-center gap-2"
          aria-label={copy.personal.choose}
        >
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => showSlide(index)}
              aria-label={copy.personal.slide.replace(
                "{number}",
                String(index + 1),
              )}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-2 rounded-full transition-[width,background-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                activeSlide === index
                  ? "w-7 bg-accent"
                  : "w-2 bg-pure/25 hover:bg-pure/45"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => showSlide(activeSlide - 1)}
            aria-label={copy.personal.previous}
            className="flex size-10 items-center justify-center rounded-full border border-pure/15 text-pure transition-colors hover:bg-pure/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => showSlide(activeSlide + 1)}
            aria-label={copy.personal.next}
            className="flex size-10 items-center justify-center rounded-full bg-accent text-primary transition-colors hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

function SwitchingAndReferral({ scrollToContact }: ContactTarget) {
  // [REPLACE: referral details]
  // [REPLACE: approved calculator terms and rates]
  const { copy } = useLanguage()

  return (
    <>
      <section className="bg-cta-gradient py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-12 md:items-end md:px-8">
          <div className="md:col-span-7">
            <SectionIcon
              icon={Compass}
              variant="accent-panel"
              className="mb-6"
            />
            <SectionHeading eyebrow={copy.guided.eyebrow}>
              {copy.guided.title}
            </SectionHeading>
            <p className="mt-6 max-w-2xl text-lg leading-normal text-primary/75">
              {copy.guided.body}
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:text-right">
            <Button
              type="button"
              onClick={scrollToContact}
              className="h-13 rounded-xl bg-primary px-7 text-base font-bold text-pure shadow-lg shadow-primary/15 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl"
            >
              {copy.header.contact}
              <ArrowRight aria-hidden="true" className="rotate-45" />
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-pure py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:items-center md:px-8">
          <div className="md:col-span-5">
            <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-success-soft text-kelp">
              <TrendingUp aria-hidden="true" className="size-6" />
            </div>
            <SectionHeading eyebrow={copy.cashback.eyebrow} gradient>
              {copy.cashback.title}
            </SectionHeading>
            <p className="mt-6 max-w-lg text-lg leading-normal text-ink-muted">
              {copy.cashback.body}
            </p>
            <div className="mt-8 grid gap-4 text-sm text-primary">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-kelp"
                />
                {copy.cashback.benefitOne}
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-kelp"
                />
                {copy.cashback.benefitTwo}
              </div>
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <CashbackCalculator />
          </div>
        </div>
      </section>

      <section className="bg-dark-gradient overflow-hidden py-16 text-pure">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-3xl">
            <SectionIcon icon={Plane} variant="dark-panel" className="mb-8" />
            <SectionHeading eyebrow={copy.personal.eyebrow} light>
              {copy.personal.title}
            </SectionHeading>
            <p className="mt-7 text-lg font-normal leading-normal text-pure">
              {copy.personal.body}
            </p>
          </div>
          <PersonalBenefitCarousel />
          <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="max-w-2xl text-sm leading-normal text-pure/55">
              {copy.personal.referral}
            </p>
            <Button
              asChild
              className="h-12 shrink-0 rounded-xl bg-accent px-6 font-bold text-primary hover:bg-accent/90"
            >
              <a href="https://moneyjar.ie" target="_blank" rel="noreferrer">
                {copy.personal.cta}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

type FormValues = {
  name: string
  email: string
  organisation: string
  customersFrom: string
  businessBased: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type SubmitState = "idle" | "sending" | "error" | "success"
type FormErrorCopy = {
  readonly name: string
  readonly email: string
  readonly emailValid: string
  readonly organisation: string
}

function validate(values: FormValues, errorCopy: FormErrorCopy): FormErrors {
  const errors: FormErrors = {}
  if (!values.name.trim()) errors.name = errorCopy.name
  if (!values.email.trim()) errors.email = errorCopy.email
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = errorCopy.emailValid
  if (!values.organisation.trim()) errors.organisation = errorCopy.organisation
  return errors
}

function EnquiryForm() {
  const { copy } = useLanguage()
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    organisation: "",
    customersFrom: "",
    businessBased: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitState, setSubmitState] = useState<SubmitState>("idle")
  const statusRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setErrors((current) =>
      Object.keys(current).length
        ? validate(values, copy.form.errors)
        : current,
    )
  }, [copy.form.errors])

  const update =
    (field: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: event.target.value }
      setValues(next)
      if (errors[field]) setErrors(validate(next, copy.form.errors))
    }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors = validate(values, copy.form.errors)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0]
      document.getElementById(`enquiry-${first}`)?.focus()
      return
    }

    setSubmitState("sending")
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 900))
      if (!navigator.onLine) throw new Error("offline")
      setSubmitState("success")
      window.setTimeout(() => statusRef.current?.focus(), 0)
    } catch {
      setSubmitState("error")
      window.setTimeout(() => statusRef.current?.focus(), 0)
    }
  }

  if (submitState === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-3xl bg-success-soft p-7 outline-none md:p-9"
      >
        <CheckCircle2 aria-hidden="true" className="size-10 text-kelp" />
        <div
          role="heading"
          aria-level={3}
          className="mt-6 text-2xl font-bold text-primary"
        >
          {copy.form.successTitle}
        </div>
        <p className="mt-3 leading-normal text-ink-muted">
          {copy.form.successBody}
        </p>
      </div>
    )
  }

  const field = (
    key: keyof FormValues,
    label: string,
    required: boolean,
    autoComplete?: string,
  ) => (
    <div>
      <Label htmlFor={`enquiry-${key}`} className="mb-2 text-primary">
        {label}
        {!required ? (
          <span className="font-normal text-ink-muted">
            {copy.form.optional}
          </span>
        ) : null}
      </Label>
      <Input
        id={`enquiry-${key}`}
        value={values[key]}
        onChange={update(key)}
        autoComplete={autoComplete}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `enquiry-${key}-error` : undefined}
        className="h-12 rounded-xl border-primary/15 bg-pure px-4 text-primary"
      />
      {errors[key] ? (
        <div
          id={`enquiry-${key}-error`}
          role="alert"
          className="mt-2 text-sm font-medium text-destructive"
        >
          {errors[key]}
        </div>
      ) : null}
    </div>
  )

  return (
    <form
      onSubmit={submit}
      noValidate
      className="space-y-5"
      aria-label={copy.form.aria}
    >
      {field("name", copy.form.name, true, "name")}
      {field("email", copy.form.email, true, "email")}
      {field("organisation", copy.form.organisation, true, "organization")}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("customersFrom", copy.form.customersFrom, false, "country-name")}
        {field("businessBased", copy.form.businessBased, false, "country-name")}
      </div>
      <div>
        <Label htmlFor="enquiry-message" className="mb-2 text-primary">
          {copy.form.message}{" "}
          <span className="font-normal text-ink-muted">
            {copy.form.optional}
          </span>
        </Label>
        <Textarea
          id="enquiry-message"
          value={values.message}
          onChange={update("message")}
          className="min-h-28 rounded-xl border-primary/15 bg-pure px-4 py-3 text-primary"
          placeholder={copy.form.placeholder}
        />
      </div>
      {submitState === "error" ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl bg-error-soft p-4 text-sm text-primary outline-none"
        >
          {copy.form.error}
        </div>
      ) : null}
      <Button
        type="submit"
        disabled={submitState === "sending"}
        className="h-13 w-full rounded-xl bg-accent px-7 text-base font-bold text-primary hover:bg-accent/90 md:w-auto"
      >
        {submitState === "sending" ? (
          <>
            <LoaderCircle aria-hidden="true" className="animate-spin" />
            {copy.form.sending}
          </>
        ) : submitState === "error" ? (
          <>
            <RefreshCw aria-hidden="true" />
            {copy.form.retry}
          </>
        ) : (
          <>
            {copy.form.send}
            <ArrowRight aria-hidden="true" className="rotate-45" />
          </>
        )}
      </Button>
    </form>
  )
}

function ContactSection({
  sectionRef,
  headingRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>
  headingRef: React.RefObject<HTMLSpanElement | null>
}) {
  const { copy } = useLanguage()

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="scroll-mt-16 bg-pure px-0 pb-20 pt-16 sm:scroll-mt-18"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <SectionIcon
            icon={MessageSquare}
            variant="light-panel"
            className="mb-6"
          />
          <SectionHeading
            id="contact-heading"
            eyebrow={copy.form.eyebrow}
            gradient
          >
            <span ref={headingRef}>{copy.form.title}</span>
          </SectionHeading>
          <p className="mt-6 max-w-md text-lg leading-normal text-ink-muted">
            {copy.form.intro}
          </p>
        </div>
        <div className="rounded-3xl border border-primary/10 bg-soft p-5 shadow-lg shadow-primary/5 md:col-span-6 md:col-start-7 md:p-9">
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}

type Page = "home" | "terms" | "privacy"

type LegalListItem = {
  label?: string
  text: string
}

type LegalCrossLink = {
  label: string
  page: Page
}

type LegalSectionData = {
  heading: string
  paragraphs: string[]
  items?: LegalListItem[]
  after?: string[]
}

type LegalPageData = {
  eyebrow: string
  title: string
  subtitle: string
  sections: LegalSectionData[]
}

type LegalChrome = {
  homeAria: string
  backFull: string
  backShort: string
  alsoSee: string
  view: string
}

type LegalLocaleData = {
  terms: LegalPageData
  privacy: LegalPageData
  chrome: LegalChrome
}

const legalContent: Record<Language, LegalLocaleData> = {
  en: {
    terms: {
      eyebrow: "Legal",
      title: "Terms and Conditions",
      subtitle: "Last updated: 17 November 2026",
      sections: [
        {
          heading: "1. Introduction",
          paragraphs: [
            'These Terms and Conditions ("Terms") govern your access to and use of the Money Jar Business platform and related payment services ("Services") operated by Money Jar Limited, a company registered in Ireland. By registering for an account or using the Services you agree to be bound by these Terms.',
            "If you are accessing the Services on behalf of a business entity, you represent that you have the authority to bind that entity to these Terms. These Terms should be read alongside any separate commercial agency agreement entered into with Money Jar.",
          ],
        },
        {
          heading: "2. Eligibility and Registration",
          paragraphs: [
            "The Services are available to business entities legally registered and operating within Ireland or other approved European jurisdictions. Individual consumers may not register for a Money Jar Business account.",
            "You must provide accurate, complete, and current information during registration and keep that information up to date. Money Jar reserves the right to suspend or terminate accounts where information is found to be inaccurate or misleading.",
            "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.",
          ],
        },
        {
          heading: "3. Description of Services",
          paragraphs: [
            "Money Jar Business acts as a commercial agent on behalf of registered businesses to facilitate the collection of payments from customers in Brazil. Customers pay in Brazilian Real (BRL) via Pix, the Brazilian instant payment system. Money Jar converts the funds and transfers Euros (EUR) to your designated business account.",
            "Services may include: payment request generation, invoice communication, currency conversion, EUR transfer, and reporting. The specific scope of services is defined in your commercial agency agreement with Money Jar.",
            "Money Jar does not guarantee the timing of any individual payment from your customers. Processing times depend on factors including customer action, banking system availability, and regulatory checks.",
          ],
        },
        {
          heading: "4. Fees and Charges",
          paragraphs: [
            "There is no direct fee charged to your business for using the Money Jar Business platform. Money Jar's service fee is included within the total amount payable by your customer and cannot exceed 2.5% of the payment value under the agreed service terms.",
            "The applicable exchange rate for each transaction will be confirmed at the time of payment. Money Jar uses market rates and aims to provide competitive conversion terms.",
            "Money Jar reserves the right to revise its fee structure with reasonable notice. Any changes to fees will be communicated to you in writing at least 30 days in advance.",
          ],
        },
        {
          heading: "5. Acceptable Use",
          paragraphs: [
            "You agree to use the Services only for lawful business purposes. You must not use the Services in connection with any unlawful activity, including but not limited to money laundering, fraud, or the financing of terrorism.",
            "You are responsible for ensuring that the payments you request through the platform are for genuine commercial transactions and that your customers have consented to the payment process.",
            "Money Jar reserves the right to refuse to process any transaction that it reasonably believes may violate applicable laws or regulations.",
          ],
        },
        {
          heading: "6. Data and Privacy",
          paragraphs: [
            "The handling of personal data in connection with the Services is described in our Privacy Policy, which forms part of these Terms. By using the Services you acknowledge that you have read and understood the Privacy Policy.",
            "Where you share personal data about your customers with Money Jar for the purposes of payment processing, you warrant that you have the necessary consent or legal basis to do so.",
          ],
        },
        {
          heading: "7. Intellectual Property",
          paragraphs: [
            "All intellectual property rights in the Money Jar Business platform, including software, content, trademarks, and branding, are owned by or licensed to Money Jar Limited. You are granted a limited, non-exclusive, non-transferable licence to use the platform solely for the purposes of accessing the Services in accordance with these Terms.",
          ],
        },
        {
          heading: "8. Limitation of Liability",
          paragraphs: [
            "To the fullest extent permitted by applicable law, Money Jar shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of the Services, including loss of revenue, loss of profits, or loss of data.",
            "Money Jar's total liability to you for any claim arising in connection with these Terms shall not exceed the total fees received by Money Jar in respect of the transaction or service giving rise to the claim in the twelve months preceding the claim.",
          ],
        },
        {
          heading: "9. Termination",
          paragraphs: [
            "Either party may terminate the use of the Services by providing 30 days' written notice. Money Jar may suspend or terminate your access immediately if you breach these Terms, if required to do so by law or a regulator, or if Money Jar reasonably believes your account poses a risk of fraud or harm.",
            "Upon termination, any outstanding payment obligations will continue to apply. Sections relating to intellectual property, limitation of liability, and governing law will survive termination.",
          ],
        },
        {
          heading: "10. Governing Law",
          paragraphs: [
            "These Terms shall be governed by and construed in accordance with the laws of Ireland. Any dispute arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Ireland.",
            "Nothing in these Terms affects your statutory rights as a business operating under applicable Irish and EU law.",
          ],
        },
        {
          heading: "11. Contact",
          paragraphs: [
            "If you have any questions about these Terms, please contact us at hello@moneyjar.ie or write to Money Jar Limited, Ireland.",
          ],
        },
      ],
    },
    privacy: {
      eyebrow: "Legal",
      title: "Privacy Policy",
      subtitle: "Last updated: 17 November 2026",
      sections: [
        {
          heading: "1. Introduction",
          paragraphs: [
            'Money Jar Limited ("Money Jar", "we", "us") is committed to protecting the privacy of individuals whose personal data we process. This Privacy Policy explains what data we collect, how we use it, your rights, and how to contact us.',
            "This Policy applies to visitors to our website, businesses that register for or use the Money Jar Business platform, and the customers of those businesses whose payment data we process on their behalf.",
          ],
        },
        {
          heading: "2. Information We Collect",
          paragraphs: [
            "We may collect and process the following categories of personal data:",
          ],
          items: [
            {
              label: "Identity data",
              text: "name, job title, and business name of account holders.",
            },
            {
              label: "Contact data",
              text: "email address, phone number, and business address.",
            },
            {
              label: "Payment data",
              text: "transaction amounts, payment references, and currency conversion details.",
            },
            {
              label: "Technical data",
              text: "IP addresses, browser type, and usage data collected via cookies and analytics tools.",
            },
            {
              label: "Customer data",
              text: "personal data about your customers provided to us for the purpose of processing their payments.",
            },
          ],
        },
        {
          heading: "3. How We Use Your Information",
          paragraphs: ["We use personal data for the following purposes:"],
          items: [
            {
              text: "Providing and managing the Money Jar Business platform and Services.",
            },
            {
              text: "Processing and facilitating payment transactions on your behalf.",
            },
            {
              text: "Verifying identity and complying with anti-money laundering obligations.",
            },
            {
              text: "Communicating with you about your account, transactions, and service updates.",
            },
            {
              text: "Improving and developing our platform through aggregated usage analysis.",
            },
            {
              text: "Meeting our legal and regulatory obligations.",
            },
          ],
        },
        {
          heading: "4. Legal Basis for Processing",
          paragraphs: [
            "We process personal data on the following legal bases under the General Data Protection Regulation (GDPR):",
          ],
          items: [
            {
              label: "Contract",
              text: "processing necessary to provide the Services under our agreement with you.",
            },
            {
              label: "Legal obligation",
              text: "compliance with anti-money laundering, tax, and other regulatory requirements.",
            },
            {
              label: "Legitimate interests",
              text: "improving and securing our Services, fraud prevention, and business communications.",
            },
            {
              label: "Consent",
              text: "where you have provided explicit consent, such as for marketing communications.",
            },
          ],
        },
        {
          heading: "5. Sharing Your Information",
          paragraphs: [
            "We do not sell your personal data. We may share data with trusted third parties only where necessary to deliver the Services, including:",
          ],
          items: [
            {
              text: "Banking and payment partners involved in processing and converting transactions.",
            },
            {
              text: "Identity verification and compliance service providers.",
            },
            {
              text: "Cloud infrastructure and software providers who process data on our behalf under data processing agreements.",
            },
            {
              text: "Regulatory or law enforcement authorities where required by law.",
            },
          ],
          after: [
            "All third parties are required to handle your data in accordance with applicable data protection law and our contractual instructions.",
          ],
        },
        {
          heading: "6. International Transfers",
          paragraphs: [
            "Given that the Services involve payment flows between Brazil and Europe, some personal data may be transferred to or processed in countries outside the European Economic Area (EEA). Where such transfers occur, we ensure appropriate safeguards are in place, such as the use of standard contractual clauses approved by the European Commission.",
          ],
        },
        {
          heading: "7. Data Retention",
          paragraphs: [
            "We retain personal data for as long as necessary to fulfil the purposes for which it was collected, including to satisfy legal, regulatory, and reporting obligations. Financial and transaction records are typically retained for a minimum of seven years in accordance with Irish tax and company law.",
            "Where data is no longer required, it is securely deleted or anonymised.",
          ],
        },
        {
          heading: "8. Your Rights",
          paragraphs: [
            "Under GDPR, you have the following rights in relation to your personal data:",
          ],
          items: [
            {
              label: "Access",
              text: "request a copy of the data we hold about you.",
            },
            {
              label: "Rectification",
              text: "ask us to correct inaccurate or incomplete data.",
            },
            {
              label: "Erasure",
              text: "request deletion of your data where we no longer have a legal basis to hold it.",
            },
            {
              label: "Restriction",
              text: "ask us to restrict processing in certain circumstances.",
            },
            {
              label: "Portability",
              text: "receive your data in a structured, machine-readable format.",
            },
            {
              label: "Objection",
              text: "object to processing based on legitimate interests.",
            },
          ],
          after: [
            "To exercise any of these rights, email us at hello@moneyjar.ie. We will respond within 30 days. You also have the right to lodge a complaint with the Data Protection Commission (DPC) in Ireland.",
          ],
        },
        {
          heading: "9. Cookies",
          paragraphs: [
            "Our website uses cookies and similar technologies to support essential site functionality, remember your preferences, and analyse usage patterns. You can manage your cookie preferences through your browser settings. Disabling certain cookies may affect the functionality of the platform.",
          ],
        },
        {
          heading: "10. Changes to This Policy",
          paragraphs: [
            'We may update this Privacy Policy from time to time. When we make material changes, we will notify registered account holders by email and update the "Last updated" date at the top of this page. We encourage you to review this Policy periodically.',
          ],
        },
        {
          heading: "11. Contact",
          paragraphs: [
            "For any questions, concerns, or to exercise your data rights, contact our team at hello@moneyjar.ie or write to Money Jar Limited, Ireland.",
          ],
        },
      ],
    },
    chrome: {
      homeAria: "Money Jar Business home",
      backFull: "Back to Money Jar Business",
      backShort: "Back",
      alsoSee: "Also see our",
      view: "View",
    },
  },
  pt: {
    terms: {
      eyebrow: "Informações Legais",
      title: "Termos e Condições",
      subtitle: "Última atualização: 17 de novembro de 2026",
      sections: [
        {
          heading: "1. Introdução",
          paragraphs: [
            "Estes Termos e Condições (“Termos”) regem o seu acesso e uso da plataforma Money Jar Business e dos serviços de pagamento relacionados (“Serviços”), operados pela Money Jar Limited, uma empresa registrada na Irlanda. Ao se cadastrar para abrir uma conta ou utilizar os Serviços, você concorda em cumprir estes Termos.",
            "Se você acessar os Serviços em nome de uma pessoa jurídica, declara que possui autoridade para vincular essa entidade a estes Termos. Estes Termos devem ser lidos em conjunto com qualquer contrato de agência comercial celebrado com a Money Jar.",
          ],
        },
        {
          heading: "2. Elegibilidade e cadastro",
          paragraphs: [
            "Os Serviços estão disponíveis para pessoas jurídicas legalmente registradas e em operação na Irlanda ou em outras jurisdições europeias aprovadas. Pessoas físicas que atuem como consumidoras não podem abrir uma conta Money Jar Business.",
            "Durante o cadastro, você deve fornecer informações precisas, completas e atualizadas, mantendo-as sempre em dia. A Money Jar reserva-se o direito de suspender ou encerrar contas caso as informações fornecidas sejam consideradas incorretas ou enganosas.",
            "Você é responsável por manter a confidencialidade das credenciais de acesso à sua conta e por todas as atividades realizadas por meio dela.",
          ],
        },
        {
          heading: "3. Descrição dos Serviços",
          paragraphs: [
            "A Money Jar Business atua como agente comercial em nome de empresas cadastradas para facilitar o recebimento de pagamentos de clientes no Brasil. Os clientes pagam em reais (BRL) por meio do Pix, o sistema brasileiro de pagamentos instantâneos. A Money Jar converte os valores e transfere euros (EUR) para a conta bancária da sua empresa indicada para esse fim.",
            "Os Serviços podem incluir: geração de solicitações de pagamento, comunicação de faturas, conversão de moeda, transferência em EUR e relatórios. O escopo específico dos Serviços é definido no seu contrato de agência comercial com a Money Jar.",
            "A Money Jar não garante o prazo de processamento de cada pagamento realizado pelos seus clientes. Os prazos dependem de fatores como a ação do cliente, a disponibilidade dos sistemas bancários e as verificações regulatórias.",
          ],
        },
        {
          heading: "4. Comissões e cobranças",
          paragraphs: [
            "Não há cobrança direta de tarifas da sua empresa pelo uso da plataforma Money Jar Business. A comissão de serviço da Money Jar está incluída no valor total a ser pago pelo seu cliente e não poderá exceder 2,5% do valor do pagamento, de acordo com as condições de serviço acordadas.",
            "A taxa de câmbio aplicável a cada transação será confirmada no momento do pagamento. A Money Jar utiliza taxas de mercado e busca oferecer condições competitivas de conversão.",
            "A Money Jar reserva-se o direito de revisar sua estrutura de comissões mediante aviso prévio razoável. Quaisquer alterações nas comissões serão comunicadas a você por escrito com pelo menos 30 dias de antecedência.",
          ],
        },
        {
          heading: "5. Uso aceitável",
          paragraphs: [
            "Você concorda em utilizar os Serviços exclusivamente para fins comerciais lícitos. Não poderá utilizar os Serviços em conexão com qualquer atividade ilegal, incluindo, entre outras, lavagem de dinheiro, fraude ou financiamento do terrorismo.",
            "Você é responsável por garantir que os pagamentos solicitados por meio da plataforma correspondam a transações comerciais legítimas e que seus clientes tenham consentido com o processo de pagamento.",
            "A Money Jar reserva-se o direito de recusar o processamento de qualquer transação que, de forma razoável, considere que possa violar as leis ou regulamentações aplicáveis.",
          ],
        },
        {
          heading: "6. Dados e privacidade",
          paragraphs: [
            "O tratamento de dados pessoais relacionado aos Serviços está descrito em nossa Política de Privacidade, que faz parte destes Termos. Ao utilizar os Serviços, você declara que leu e compreendeu a Política de Privacidade.",
            "Quando você compartilhar com a Money Jar dados pessoais de seus clientes para fins de processamento de pagamentos, declara e garante que possui o consentimento necessário ou outra base legal que permita esse compartilhamento.",
          ],
        },
        {
          heading: "7. Propriedade intelectual",
          paragraphs: [
            "Todos os direitos de propriedade intelectual relacionados à plataforma Money Jar Business, incluindo software, conteúdo, marcas registradas e identidade visual, pertencem à Money Jar Limited ou são licenciados a ela. Você recebe uma licença limitada, não exclusiva e intransferível para utilizar a plataforma exclusivamente com a finalidade de acessar os Serviços, de acordo com estes Termos.",
          ],
        },
        {
          heading: "8. Limitação de responsabilidade",
          paragraphs: [
            "Na máxima extensão permitida pela legislação aplicável, a Money Jar não será responsável por quaisquer danos indiretos, incidentais, especiais ou consequenciais decorrentes ou relacionados ao uso dos Serviços, incluindo perda de receita, lucros cessantes ou perda de dados.",
            "A responsabilidade total da Money Jar perante você por qualquer reclamação decorrente ou relacionada a estes Termos não excederá o total das comissões recebidas pela Money Jar em relação à transação ou ao serviço que deu origem à reclamação nos 12 meses anteriores à apresentação da reclamação.",
          ],
        },
        {
          heading: "9. Rescisão",
          paragraphs: [
            "Qualquer uma das partes poderá encerrar o uso dos Serviços mediante aviso prévio por escrito de 30 dias. A Money Jar poderá suspender ou encerrar imediatamente seu acesso caso você descumpra estes Termos, caso isso seja exigido por lei ou por uma autoridade reguladora, ou caso a Money Jar considere, de forma razoável, que sua conta representa um risco de fraude ou de causar danos.",
            "Após a rescisão, quaisquer obrigações de pagamento pendentes continuarão em vigor. As seções relativas à propriedade intelectual, à limitação de responsabilidade e à legislação aplicável permanecerão válidas mesmo após a rescisão.",
          ],
        },
        {
          heading: "10. Legislação aplicável",
          paragraphs: [
            "Estes Termos serão regidos e interpretados de acordo com as leis da Irlanda. Qualquer disputa decorrente ou relacionada a estes Termos estará sujeita à jurisdição exclusiva dos tribunais da Irlanda.",
            "Nada nestes Termos afeta seus direitos legais como empresa que opera de acordo com a legislação aplicável da Irlanda e da União Europeia.",
          ],
        },
        {
          heading: "11. Contato",
          paragraphs: [
            "Se você tiver alguma dúvida sobre estes Termos, entre em contato conosco pelo e-mail hello@moneyjar.ie ou escreva para Money Jar Limited, Irlanda.",
          ],
        },
      ],
    },
    privacy: {
      eyebrow: "Informações Legais",
      title: "Política de Privacidade",
      subtitle: "Última atualização: 17 de novembro de 2026",
      sections: [
        {
          heading: "1. Introdução",
          paragraphs: [
            "A Money Jar Limited (“Money Jar”, “nós”) está comprometida em proteger a privacidade das pessoas cujos dados pessoais são tratados por nós. Esta Política de Privacidade explica quais dados coletamos, como os utilizamos, quais são os seus direitos e como entrar em contato conosco.",
            "Esta Política se aplica aos visitantes do nosso site, às empresas que se cadastram ou utilizam a plataforma Money Jar Business e aos clientes dessas empresas cujos dados de pagamento tratamos em nome delas.",
          ],
        },
        {
          heading: "2. Informações que coletamos",
          paragraphs: [
            "Podemos coletar e tratar as seguintes categorias de dados pessoais:",
          ],
          items: [
            {
              label: "Dados de identificação",
              text: "nome, cargo e nome da empresa dos titulares das contas.",
            },
            {
              label: "Dados de contato",
              text: "endereço de e-mail, número de telefone e endereço comercial.",
            },
            {
              label: "Dados de pagamento",
              text: "valores das transações, referências de pagamento e detalhes da conversão de moeda.",
            },
            {
              label: "Dados técnicos",
              text: "endereços IP, tipo de navegador e dados de utilização coletados por meio de cookies e ferramentas de análise.",
            },
            {
              label: "Dados dos clientes",
              text: "dados pessoais dos seus clientes fornecidos a nós para que possamos processar os pagamentos deles.",
            },
          ],
        },
        {
          heading: "3. Como utilizamos suas informações",
          paragraphs: [
            "Utilizamos os dados pessoais para as seguintes finalidades:",
          ],
          items: [
            {
              text: "Fornecer e administrar a plataforma e os Serviços Money Jar Business.",
            },
            {
              text: "Processar e facilitar transações de pagamento em seu nome.",
            },
            {
              text: "Verificar identidades e cumprir nossas obrigações de prevenção à lavagem de dinheiro.",
            },
            {
              text: "Entrar em contato com você sobre sua conta, transações e atualizações dos Serviços.",
            },
            {
              text: "Aprimorar e desenvolver nossa plataforma por meio da análise agregada de dados de utilização.",
            },
            {
              text: "Cumprir nossas obrigações legais e regulatórias.",
            },
          ],
        },
        {
          heading: "4. Bases legais para o tratamento",
          paragraphs: [
            "Tratamos dados pessoais com base nas seguintes hipóteses legais previstas no Regulamento Geral sobre a Proteção de Dados (GDPR):",
          ],
          items: [
            {
              label: "Execução de contrato",
              text: "tratamento necessário para fornecer os Serviços conforme nosso contrato com você.",
            },
            {
              label: "Obrigação legal",
              text: "cumprimento de requisitos relacionados à prevenção à lavagem de dinheiro, obrigações fiscais e outras exigências regulatórias.",
            },
            {
              label: "Interesses legítimos",
              text: "aprimoramento e segurança dos nossos Serviços, prevenção a fraudes e comunicações comerciais.",
            },
            {
              label: "Consentimento",
              text: "quando você tiver fornecido consentimento explícito, por exemplo, para receber comunicações de marketing.",
            },
          ],
        },
        {
          heading: "5. Compartilhamento das suas informações",
          paragraphs: [
            "Não vendemos seus dados pessoais. Podemos compartilhar dados com terceiros de confiança somente quando necessário para prestar os Serviços, incluindo:",
          ],
          items: [
            {
              text: "Parceiros bancários e de pagamento envolvidos no processamento e na conversão de transações.",
            },
            {
              text: "Prestadores de serviços de verificação de identidade e conformidade.",
            },
            {
              text: "Provedores de infraestrutura em nuvem e de software que tratam dados em nosso nome, conforme acordos de tratamento de dados.",
            },
            {
              text: "Autoridades reguladoras ou policiais, quando exigido por lei.",
            },
          ],
          after: [
            "Todos os terceiros devem tratar seus dados de acordo com a legislação aplicável de proteção de dados e com nossas instruções contratuais.",
          ],
        },
        {
          heading: "6. Transferências internacionais",
          paragraphs: [
            "Como os Serviços envolvem fluxos de pagamento entre o Brasil e a Europa, alguns dados pessoais podem ser transferidos ou tratados em países fora do Espaço Econômico Europeu (EEE). Quando essas transferências ocorrerem, garantiremos a adoção de salvaguardas adequadas, como a utilização de cláusulas contratuais padrão aprovadas pela Comissão Europeia.",
          ],
        },
        {
          heading: "7. Retenção de dados",
          paragraphs: [
            "Mantemos os dados pessoais pelo tempo necessário para cumprir as finalidades para as quais foram coletados, inclusive para atender a obrigações legais, regulatórias e de prestação de informações. Os registros financeiros e das transações geralmente são mantidos por um período mínimo de sete anos, de acordo com a legislação tributária e societária da Irlanda.",
            "Quando os dados não forem mais necessários, eles serão excluídos de forma segura ou anonimizados.",
          ],
        },
        {
          heading: "8. Seus direitos",
          paragraphs: [
            "De acordo com o GDPR, você tem os seguintes direitos em relação aos seus dados pessoais:",
          ],
          items: [
            {
              label: "Acesso",
              text: "solicitar uma cópia dos dados que mantemos sobre você.",
            },
            {
              label: "Correção",
              text: "solicitar a correção de dados incorretos ou incompletos.",
            },
            {
              label: "Exclusão",
              text: "solicitar a exclusão dos seus dados quando não tivermos mais uma base legal para mantê-los.",
            },
            {
              label: "Restrição",
              text: "solicitar a restrição do tratamento em determinadas circunstâncias.",
            },
            {
              label: "Portabilidade",
              text: "receber seus dados em um formato estruturado e legível por máquina.",
            },
            {
              label: "Oposição",
              text: "opor-se ao tratamento baseado em interesses legítimos.",
            },
          ],
          after: [
            "Para exercer qualquer um desses direitos, envie um e-mail para hello@moneyjar.ie. Responderemos em até 30 dias. Você também tem o direito de apresentar uma reclamação à Comissão de Proteção de Dados (Data Protection Commission — DPC) da Irlanda.",
          ],
        },
        {
          heading: "9. Cookies",
          paragraphs: [
            "Nosso site utiliza cookies e tecnologias semelhantes para garantir as funcionalidades essenciais do site, lembrar suas preferências e analisar padrões de utilização. Você pode gerenciar suas preferências de cookies nas configurações do seu navegador. A desativação de determinados cookies pode afetar o funcionamento da plataforma.",
          ],
        },
        {
          heading: "10. Alterações nesta Política",
          paragraphs: [
            "Podemos atualizar esta Política de Privacidade periodicamente. Quando fizermos alterações relevantes, notificaremos os titulares de contas cadastradas por e-mail e atualizaremos a data de “Última atualização” no início desta página. Recomendamos que você consulte esta Política regularmente.",
          ],
        },
        {
          heading: "11. Contato",
          paragraphs: [
            "Se tiver dúvidas, preocupações ou quiser exercer seus direitos relacionados aos dados pessoais, entre em contato com nossa equipe pelo e-mail hello@moneyjar.ie ou escreva para Money Jar Limited, Irlanda.",
          ],
        },
      ],
    },
    chrome: {
      homeAria: "Página inicial da Money Jar Business",
      backFull: "Voltar para Money Jar Business",
      backShort: "Voltar",
      alsoSee: "Veja também",
      view: "Ver",
    },
  },
  es: {
    terms: {
      eyebrow: "Información legal",
      title: "Términos y condiciones",
      subtitle: "Última actualización: 17 de noviembre de 2026",
      sections: [
        {
          heading: "1. Introducción",
          paragraphs: [
            "Estos Términos y condiciones («Términos») regulan su acceso y uso de la plataforma Money Jar Business y de los servicios de pago relacionados («Servicios»), operados por Money Jar Limited, una empresa registrada en Irlanda. Al registrarse para abrir una cuenta o utilizar los Servicios, acepta quedar sujeto a estos Términos.",
            "Si accede a los Servicios en nombre de una entidad empresarial, declara que está autorizado para vincular a dicha entidad a estos Términos. Estos Términos deben leerse conjuntamente con cualquier contrato de agencia comercial que haya celebrado con Money Jar.",
          ],
        },
        {
          heading: "2. Requisitos de acceso y registro",
          paragraphs: [
            "Los Servicios están disponibles para entidades empresariales legalmente registradas y que operen en Irlanda o en otras jurisdicciones europeas autorizadas. Los consumidores particulares no pueden registrarse para abrir una cuenta Money Jar Business.",
            "Durante el registro, deberá facilitar información exacta, completa y actualizada, y mantenerla al día. Money Jar se reserva el derecho de suspender o cancelar cuentas cuando se determine que la información facilitada es incorrecta o engañosa.",
            "Usted es responsable de mantener la confidencialidad de las credenciales de acceso a su cuenta y de toda actividad que se lleve a cabo a través de ella.",
          ],
        },
        {
          heading: "3. Descripción de los Servicios",
          paragraphs: [
            "Money Jar Business actúa como agente comercial en nombre de empresas registradas para facilitar el cobro de pagos de clientes en Brasil. Los clientes pagan en reales brasileños (BRL) mediante Pix, el sistema brasileño de pagos instantáneos. Money Jar convierte los fondos y transfiere euros (EUR) a la cuenta bancaria de su empresa que haya designado.",
            "Los Servicios pueden incluir: generación de solicitudes de pago, comunicación de facturas, conversión de divisas, transferencias en EUR e informes. El alcance específico de los Servicios se establece en su contrato de agencia comercial con Money Jar.",
            "Money Jar no garantiza el plazo de recepción de ningún pago individual realizado por sus clientes. Los plazos de procesamiento dependen de factores como las acciones del cliente, la disponibilidad de los sistemas bancarios y las comprobaciones reglamentarias.",
          ],
        },
        {
          heading: "4. Comisiones y cargos",
          paragraphs: [
            "No se cobra ninguna comisión directamente a su empresa por utilizar la plataforma Money Jar Business. La comisión por el servicio de Money Jar está incluida en el importe total que debe pagar su cliente y no podrá superar el 2,5 % del valor del pago, de acuerdo con las condiciones del servicio acordadas.",
            "El tipo de cambio aplicable a cada transacción se confirmará en el momento del pago. Money Jar utiliza tipos de cambio de mercado y procura ofrecer condiciones de conversión competitivas.",
            "Money Jar se reserva el derecho de revisar su estructura de comisiones mediante un preaviso razonable. Cualquier cambio en las comisiones se le comunicará por escrito con al menos 30 días de antelación.",
          ],
        },
        {
          heading: "5. Uso aceptable",
          paragraphs: [
            "Usted se compromete a utilizar los Servicios únicamente para fines comerciales lícitos. No deberá utilizar los Servicios en relación con ninguna actividad ilegal, incluidas, entre otras, el blanqueo de capitales, el fraude o la financiación del terrorismo.",
            "Usted es responsable de garantizar que los pagos que solicite a través de la plataforma correspondan a transacciones comerciales legítimas y que sus clientes hayan dado su consentimiento al proceso de pago.",
            "Money Jar se reserva el derecho de rechazar el procesamiento de cualquier transacción que considere razonablemente que puede infringir las leyes o normativas aplicables.",
          ],
        },
        {
          heading: "6. Datos y privacidad",
          paragraphs: [
            "El tratamiento de los datos personales relacionado con los Servicios se describe en nuestra Política de privacidad, que forma parte de estos Términos. Al utilizar los Servicios, usted confirma que ha leído y comprendido la Política de privacidad.",
            "Cuando comparta con Money Jar datos personales de sus clientes para procesar pagos, garantiza que dispone del consentimiento necesario o de otra base jurídica que le permita hacerlo.",
          ],
        },
        {
          heading: "7. Propiedad intelectual",
          paragraphs: [
            "Todos los derechos de propiedad intelectual de la plataforma Money Jar Business, incluidos el software, los contenidos, las marcas comerciales y la identidad de marca, pertenecen a Money Jar Limited o están licenciados a esta. Se le concede una licencia limitada, no exclusiva e intransferible para utilizar la plataforma exclusivamente con el fin de acceder a los Servicios de conformidad con estos Términos.",
          ],
        },
        {
          heading: "8. Limitación de responsabilidad",
          paragraphs: [
            "En la máxima medida permitida por la legislación aplicable, Money Jar no será responsable de ningún daño indirecto, incidental, especial o consecuente que se derive de su uso de los Servicios o esté relacionado con él, incluida la pérdida de ingresos, de beneficios o de datos.",
            "La responsabilidad total de Money Jar frente a usted por cualquier reclamación que surja en relación con estos Términos no superará el importe total de las comisiones recibidas por Money Jar en relación con la transacción o el servicio que haya dado lugar a la reclamación durante los 12 meses anteriores a su presentación.",
          ],
        },
        {
          heading: "9. Resolución",
          paragraphs: [
            "Cualquiera de las partes podrá poner fin al uso de los Servicios mediante un preaviso por escrito de 30 días. Money Jar podrá suspender o cancelar su acceso de forma inmediata si incumple estos Términos, si así lo exige la ley o un organismo regulador, o si Money Jar considera razonablemente que su cuenta supone un riesgo de fraude o de causar daños.",
            "Tras la resolución, seguirán siendo aplicables todas las obligaciones de pago pendientes. Las secciones relativas a la propiedad intelectual, la limitación de responsabilidad y la legislación aplicable seguirán vigentes después de la resolución.",
          ],
        },
        {
          heading: "10. Legislación aplicable",
          paragraphs: [
            "Estos Términos se regirán e interpretarán de conformidad con la legislación de Irlanda. Cualquier controversia que surja en virtud de estos Términos o en relación con ellos estará sometida a la jurisdicción exclusiva de los tribunales de Irlanda.",
            "Nada de lo dispuesto en estos Términos afecta a sus derechos legales como empresa que opera de conformidad con la legislación aplicable de Irlanda y de la Unión Europea.",
          ],
        },
        {
          heading: "11. Contacto",
          paragraphs: [
            "Si tiene alguna pregunta sobre estos Términos, póngase en contacto con nosotros en hello@moneyjar.ie o escriba a Money Jar Limited, Irlanda.",
          ],
        },
      ],
    },
    privacy: {
      eyebrow: "Información legal",
      title: "Política de privacidad",
      subtitle: "Última actualización: 17 de noviembre de 2026",
      sections: [
        {
          heading: "1. Introducción",
          paragraphs: [
            "Money Jar Limited («Money Jar», «nosotros») se compromete a proteger la privacidad de las personas cuyos datos personales tratamos. Esta Política de privacidad explica qué datos recopilamos, cómo los utilizamos, cuáles son sus derechos y cómo puede ponerse en contacto con nosotros.",
            "Esta Política se aplica a los visitantes de nuestro sitio web, a las empresas que se registran en la plataforma Money Jar Business o la utilizan, y a los clientes de dichas empresas cuyos datos de pago tratamos en su nombre.",
          ],
        },
        {
          heading: "2. Información que recopilamos",
          paragraphs: [
            "Podemos recopilar y tratar las siguientes categorías de datos personales:",
          ],
          items: [
            {
              label: "Datos de identidad",
              text: "nombre, cargo y nombre de la empresa de los titulares de las cuentas.",
            },
            {
              label: "Datos de contacto",
              text: "dirección de correo electrónico, número de teléfono y dirección comercial.",
            },
            {
              label: "Datos de pago",
              text: "importes de las transacciones, referencias de pago y detalles de la conversión de divisas.",
            },
            {
              label: "Datos técnicos",
              text: "direcciones IP, tipo de navegador y datos de uso recopilados mediante cookies y herramientas de análisis.",
            },
            {
              label: "Datos de clientes",
              text: "datos personales de sus clientes que nos facilita para que podamos procesar sus pagos.",
            },
          ],
        },
        {
          heading: "3. Cómo utilizamos su información",
          paragraphs: [
            "Utilizamos los datos personales para los siguientes fines:",
          ],
          items: [
            {
              text: "Proporcionar y gestionar la plataforma Money Jar Business y los Servicios.",
            },
            {
              text: "Procesar y facilitar transacciones de pago en su nombre.",
            },
            {
              text: "Verificar la identidad y cumplir nuestras obligaciones en materia de prevención del blanqueo de capitales.",
            },
            {
              text: "Comunicarnos con usted sobre su cuenta, sus transacciones y las actualizaciones del servicio.",
            },
            {
              text: "Mejorar y desarrollar nuestra plataforma mediante el análisis agregado de los datos de uso.",
            },
            {
              text: "Cumplir nuestras obligaciones legales y reglamentarias.",
            },
          ],
        },
        {
          heading: "4. Bases jurídicas del tratamiento",
          paragraphs: [
            "Tratamos los datos personales sobre las siguientes bases jurídicas previstas en el Reglamento General de Protección de Datos (RGPD):",
          ],
          items: [
            {
              label: "Ejecución de un contrato",
              text: "tratamiento necesario para prestar los Servicios conforme al acuerdo que tenemos con usted.",
            },
            {
              label: "Obligación legal",
              text: "cumplimiento de los requisitos en materia de prevención del blanqueo de capitales, obligaciones fiscales y otros requisitos reglamentarios.",
            },
            {
              label: "Intereses legítimos",
              text: "mejora y seguridad de nuestros Servicios, prevención del fraude y comunicaciones comerciales.",
            },
            {
              label: "Consentimiento",
              text: "cuando usted haya dado su consentimiento expreso, por ejemplo, para recibir comunicaciones comerciales.",
            },
          ],
        },
        {
          heading: "5. Comunicación de su información",
          paragraphs: [
            "No vendemos sus datos personales. Podemos compartir datos con terceros de confianza únicamente cuando sea necesario para prestar los Servicios, entre ellos:",
          ],
          items: [
            {
              text: "Socios bancarios y de pago que participan en el procesamiento y la conversión de las transacciones.",
            },
            {
              text: "Proveedores de servicios de verificación de identidad y cumplimiento normativo.",
            },
            {
              text: "Proveedores de infraestructura en la nube y de software que tratan datos en nuestro nombre en virtud de acuerdos de tratamiento de datos.",
            },
            {
              text: "Autoridades reguladoras o policiales cuando así lo exija la ley.",
            },
          ],
          after: [
            "Todos los terceros deben tratar sus datos de conformidad con la legislación aplicable en materia de protección de datos y con nuestras instrucciones contractuales.",
          ],
        },
        {
          heading: "6. Transferencias internacionales",
          paragraphs: [
            "Dado que los Servicios implican flujos de pago entre Brasil y Europa, algunos datos personales pueden transferirse o tratarse en países situados fuera del Espacio Económico Europeo (EEE). Cuando se produzcan dichas transferencias, nos aseguraremos de que existan garantías adecuadas, como el uso de cláusulas contractuales tipo aprobadas por la Comisión Europea.",
          ],
        },
        {
          heading: "7. Conservación de datos",
          paragraphs: [
            "Conservamos los datos personales durante el tiempo necesario para cumplir los fines para los que fueron recopilados, incluido el cumplimiento de obligaciones legales, reglamentarias y de información. Los registros financieros y de transacciones suelen conservarse durante un mínimo de siete años, de conformidad con la legislación fiscal y mercantil irlandesa.",
            "Cuando los datos dejan de ser necesarios, se eliminan de forma segura o se anonimizan.",
          ],
        },
        {
          heading: "8. Sus derechos",
          paragraphs: [
            "En virtud del RGPD, usted tiene los siguientes derechos en relación con sus datos personales:",
          ],
          items: [
            {
              label: "Acceso",
              text: "solicitar una copia de los datos que tenemos sobre usted.",
            },
            {
              label: "Rectificación",
              text: "pedirnos que corrijamos los datos inexactos o incompletos.",
            },
            {
              label: "Supresión",
              text: "solicitar que eliminemos sus datos cuando ya no tengamos una base jurídica para conservarlos.",
            },
            {
              label: "Limitación",
              text: "pedirnos que limitemos el tratamiento en determinadas circunstancias.",
            },
            {
              label: "Portabilidad",
              text: "recibir sus datos en un formato estructurado y legible por máquina.",
            },
            {
              label: "Oposición",
              text: "oponerse al tratamiento basado en intereses legítimos.",
            },
          ],
          after: [
            "Para ejercer cualquiera de estos derechos, envíenos un correo electrónico a hello@moneyjar.ie. Responderemos en un plazo de 30 días. También tiene derecho a presentar una reclamación ante la Comisión de Protección de Datos de Irlanda (Data Protection Commission — DPC).",
          ],
        },
        {
          heading: "9. Cookies",
          paragraphs: [
            "Nuestro sitio web utiliza cookies y tecnologías similares para permitir el funcionamiento esencial del sitio, recordar sus preferencias y analizar los patrones de uso. Puede gestionar sus preferencias de cookies desde la configuración de su navegador. La desactivación de determinadas cookies puede afectar al funcionamiento de la plataforma.",
          ],
        },
        {
          heading: "10. Cambios en esta Política",
          paragraphs: [
            "Podemos actualizar esta Política de privacidad periódicamente. Cuando realicemos cambios importantes, notificaremos por correo electrónico a los titulares de cuentas registradas y actualizaremos la fecha de «Última actualización» que aparece al principio de esta página. Le recomendamos que revise esta Política periódicamente.",
          ],
        },
        {
          heading: "11. Contacto",
          paragraphs: [
            "Si tiene alguna pregunta o inquietud, o desea ejercer sus derechos en materia de protección de datos, póngase en contacto con nuestro equipo en hello@moneyjar.ie o escriba a Money Jar Limited, Irlanda.",
          ],
        },
      ],
    },
    chrome: {
      homeAria: "Página de inicio de Money Jar Business",
      backFull: "Volver a Money Jar Business",
      backShort: "Volver",
      alsoSee: "Consulte también",
      view: "Ver",
    },
  },
}

function LegalText({ text }: { text: string }) {
  const parts = text.split("hello@moneyjar.ie")
  if (parts.length === 1) return <>{text}</>

  return (
    <>
      {parts[0]}
      <Button
        asChild
        variant="link"
        className="h-auto p-0 font-medium text-primary underline underline-offset-2 hover:text-accent"
      >
        <a href="mailto:hello@moneyjar.ie">hello@moneyjar.ie</a>
      </Button>
      {parts[1]}
    </>
  )
}

function DocSection({ section }: { section: LegalSectionData }) {
  return (
    <section className="mb-10 border-b border-primary/10 pb-10 last:mb-0 last:border-b-0 last:pb-0">
      <div
        role="heading"
        aria-level={2}
        className="mb-3 text-base font-bold tracking-tight text-primary"
      >
        {section.heading}
      </div>
      <div className="space-y-3 text-sm leading-normal text-ink-muted">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph}>
            <LegalText text={paragraph} />
          </p>
        ))}
        {section.items ? (
          <ul className="list-inside list-disc space-y-1.5 pl-1">
            {section.items.map((item) => (
              <li key={`${item.label ?? ""}-${item.text}`}>
                {item.label ? (
                  <span className="font-medium text-primary">
                    {item.label} —{" "}
                  </span>
                ) : null}
                {item.text}
              </li>
            ))}
          </ul>
        ) : null}
        {section.after?.map((paragraph) => (
          <p key={paragraph}>
            <LegalText text={paragraph} />
          </p>
        ))}
      </div>
    </section>
  )
}

function LegalLayout({
  page,
  chrome,
  navigate,
  other,
}: {
  page: LegalPageData
  chrome: LegalChrome
  navigate: (page: Page) => void
  other: LegalCrossLink
}) {
  return (
    <div className="min-h-screen bg-pure font-sans text-primary">
      <header className="sticky top-0 z-50 border-b border-primary/10 bg-pure shadow-sm shadow-primary/5">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate("home")}
            aria-label={chrome.homeAria}
            className="h-auto p-0 hover:bg-transparent"
          >
            <img
              className="h-7 w-auto"
              src={logoBlue}
              alt="Money Jar Business"
            />
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate("home")}
            className="h-auto gap-1.5 p-0 text-sm font-medium text-ink-muted hover:bg-transparent hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">{chrome.backFull}</span>
            <span className="sm:hidden">{chrome.backShort}</span>
          </Button>
        </div>
      </header>

      <div className="bg-primary py-14 text-pure md:py-16">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {page.eyebrow}
          </p>
          <div
            role="heading"
            aria-level={1}
            className="text-3xl font-bold leading-tight md:text-4xl"
          >
            {page.title}
          </div>
          <p className="mt-3 text-sm text-pure/50">{page.subtitle}</p>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        {page.sections.map((section) => (
          <DocSection key={section.heading} section={section} />
        ))}
      </main>

      <div className="mx-auto max-w-3xl px-5 pb-16 md:px-8">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-soft px-6 py-5">
          <p className="text-sm text-ink-muted">
            {chrome.alsoSee}{" "}
            <Button
              type="button"
              variant="link"
              onClick={() => navigate(other.page)}
              className="h-auto p-0 font-semibold text-primary underline underline-offset-2 hover:text-accent"
            >
              {other.label}
            </Button>
          </p>
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate(other.page)}
            className="h-auto gap-1.5 p-0 text-sm font-semibold text-primary hover:bg-transparent hover:text-accent"
          >
            {chrome.view}{" "}
            <ArrowRight aria-hidden="true" className="size-4 rotate-45" />
          </Button>
        </div>
      </div>

      <Footer navigate={navigate} />
    </div>
  )
}

function TermsPage({ navigate }: { navigate: (page: Page) => void }) {
  const { language } = useLanguage()
  const content = legalContent[language]

  return (
    <LegalLayout
      page={content.terms}
      chrome={content.chrome}
      navigate={navigate}
      other={{ label: content.privacy.title, page: "privacy" }}
    />
  )
}

function PrivacyPage({ navigate }: { navigate: (page: Page) => void }) {
  const { language } = useLanguage()
  const content = legalContent[language]

  return (
    <LegalLayout
      page={content.privacy}
      chrome={content.chrome}
      navigate={navigate}
      other={{ label: content.terms.title, page: "terms" }}
    />
  )
}

function Footer({ navigate }: { navigate: (page: Page) => void }) {
  const { copy } = useLanguage()

  return (
    <footer className="bg-near-black pb-8 pt-10 text-pure">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-pure/10 pb-8 md:flex-row md:items-center">
          <div>
            <img
              className="mb-3 h-7 w-auto opacity-90"
              src={logoWhite}
              alt="Money Jar Business"
            />
            <p className="text-sm text-pure/55">{copy.footer.tagline}</p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-pure/55">
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate("home")}
              className="h-auto p-0 text-pure/55 hover:bg-transparent hover:text-accent"
            >
              {copy.footer.home}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate("terms")}
              className="h-auto p-0 text-pure/55 hover:bg-transparent hover:text-accent"
            >
              {copy.footer.terms}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate("privacy")}
              className="h-auto p-0 text-pure/55 hover:bg-transparent hover:text-accent"
            >
              {copy.footer.privacy}
            </Button>
          </nav>
        </div>
        <div className="pt-6 text-xs text-pure/55">
          <span>{copy.footer.rights}</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [page, setPage] = useState<Page>("home")
  const contactRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "en"
    const savedLanguage = window.localStorage.getItem("money-jar-language")
    return savedLanguage === "pt" || savedLanguage === "es"
      ? savedLanguage
      : "en"
  })

  useEffect(() => {
    window.localStorage.setItem("money-jar-language", language)
    document.documentElement.lang = language === "pt" ? "pt-BR" : language
  }, [language])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [page])

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    })
    window.setTimeout(
      () => {
        headingRef.current?.setAttribute("tabindex", "-1")
        headingRef.current?.focus()
      },
      reduceMotion ? 0 : 350,
    )
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        copy: translations[language],
      }}
    >
      {page === "terms" ? (
        <TermsPage navigate={setPage} />
      ) : page === "privacy" ? (
        <PrivacyPage navigate={setPage} />
      ) : (
        <>
          <Header scrollToContact={scrollToContact} />
          <main className="min-h-screen overflow-hidden bg-pure font-sans text-primary">
            <Hero scrollToContact={scrollToContact} />
            <PaymentSteps />
            <ExchangeCalculatorSection />
            <EducationBenefits />
            <Benefits />
            <TrustProof />
            <FAQSection />
            <SwitchingAndReferral scrollToContact={scrollToContact} />
            <ContactSection sectionRef={contactRef} headingRef={headingRef} />
            <Footer navigate={setPage} />
          </main>
        </>
      )}
    </LanguageContext.Provider>
  )
}
