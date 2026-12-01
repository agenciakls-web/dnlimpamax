export const contact = {
  phone: "+55 21 97650-2597",
  phoneHref: "https://wa.me/5521976502597?text=Ol%C3%A1%2C%20vim%20pelo%20site!",
  whatsappNumber: "5521976502597",
  email: "dnlimpamax@gmail.com",
  emailHref: "mailto:dnlimpamax@gmail.com",
  whatsappHref:
    "https://wa.me/5521976502597?text=Ol%C3%A1%2C%20vim%20pelo%20site!",
}

export function getServiceWhatsAppHref(serviceTitle) {
  const message = encodeURIComponent("Olá, vim pelo site!")
  return `https://wa.me/${contact.whatsappNumber}?text=${message}`
}

export const services = [
  {
    slug: "higienizacao-de-estofados",
    title: "Higienização de estofados",
    description: "Limpeza cuidadosa para sofás, poltronas e estofados do dia a dia.",
    lead: "Renove o cuidado com sofás, poltronas e outros estofados com um atendimento pensado para cada peça.",
    detailTitle: "Mais cuidado para os estofados que fazem parte da sua rotina.",
    detailDescription: "A equipe entende o tipo de estofado e a necessidade de cada ambiente para orientar o serviço mais adequado, com atenção aos materiais e ao uso diário.",
    benefits: [
      "Atendimento para sofás, poltronas e outros estofados.",
      "Cuidado orientado pelo material e pela necessidade da peça.",
      "Conversa direta com a equipe para combinar o melhor atendimento.",
    ],
    image: "/img/servicos/higienizacao.png",
    alt: "Sofá preparado para higienização profissional",
  },
  {
    slug: "impermeabilizacao",
    title: "Impermeabilização",
    description: "Uma camada extra de proteção para ajudar a cuidar do seu estofado.",
    lead: "Ajude a proteger seu estofado do uso cotidiano com um serviço de impermeabilização avaliado para cada material.",
    detailTitle: "Proteção adicional para conservar seu estofado.",
    detailDescription: "A impermeabilização pode ajudar a reduzir a absorção de líquidos. A indicação e o atendimento são definidos considerando o tecido e as condições da peça.",
    benefits: [
      "Uma camada extra de proteção para o estofado.",
      "Orientação da equipe sobre a compatibilidade do material.",
      "Mais tranquilidade no cuidado com peças de uso frequente.",
    ],
    image: "/img/servicos/impermeabilizacao.png",
    alt: "Estofado recebendo tratamento de impermeabilização",
  },
  {
    slug: "hidratacao-de-couro",
    title: "Hidratação de couro",
    description: "Cuidado especial para manter a aparência dos móveis de couro.",
    lead: "Dê atenção especial aos seus móveis de couro com um cuidado adequado ao material e à condição da peça.",
    detailTitle: "Um cuidado delicado para valorizar o couro.",
    detailDescription: "Sofás e poltronas de couro precisam de atenção específica. A equipe avalia a peça e orienta a melhor forma de cuidar da aparência e da conservação do material.",
    benefits: [
      "Cuidado direcionado a móveis de couro.",
      "Avaliação das condições da peça antes do atendimento.",
      "Orientação para manter uma rotina de conservação adequada.",
    ],
    image: "/img/servicos/hidratacao.png",
    alt: "Poltrona de couro após cuidado especializado",
  },
  {
    slug: "limpeza-de-tapetes",
    title: "Tapetes",
    description: "Limpeza profissional para tapetes de diferentes ambientes.",
    lead: "Cuide dos tapetes da sua casa ou empresa com atendimento profissional e atenção às características de cada peça.",
    detailTitle: "Cuidado sob medida para cada tapete.",
    detailDescription: "Tamanho, material e uso variam de um tapete para outro. Converse com a DN Limpa Max para explicar sua necessidade e receber orientação sobre o atendimento.",
    benefits: [
      "Atendimento para tapetes de diferentes ambientes.",
      "Atenção às características e ao material da peça.",
      "Orientação prática antes de solicitar o serviço.",
    ],
    image: "/img/servicos/tapete.png",
    alt: "Tapete sendo limpo por profissional",
  },
  {
    slug: "limpeza-de-ar-condicionado",
    title: "Ar-condicionado",
    description: "Limpeza para contribuir com o cuidado e a manutenção do aparelho.",
    lead: "Inclua a limpeza do ar-condicionado na rotina de cuidado do seu ambiente com orientação da equipe DN Limpa Max.",
    detailTitle: "Mais atenção à limpeza do seu aparelho.",
    detailDescription: "A limpeza contribui para o cuidado e a manutenção do equipamento. Fale com a equipe para explicar o modelo do aparelho e entender como funciona o atendimento.",
    benefits: [
      "Serviço voltado à limpeza do aparelho.",
      "Orientação inicial conforme o tipo de equipamento.",
      "Agendamento combinado diretamente com a equipe.",
    ],
    image: "/img/servicos/arcondicionado.png",
    alt: "Unidade de ar-condicionado em manutenção",
  },
  {
    slug: "higienizacao-de-camas-e-colchoes",
    title: "Camas e colchões",
    description: "Higienização cuidadosa para um dos espaços mais usados da casa.",
    lead: "Leve mais cuidado ao quarto com uma higienização profissional de camas e colchões, pensada para a sua necessidade.",
    detailTitle: "Um cuidado importante para o espaço de descanso.",
    detailDescription: "Colchões estão presentes na rotina todos os dias. Converse com a equipe sobre o modelo e as condições da peça para receber orientação antes de agendar.",
    benefits: [
      "Atendimento para camas e colchões.",
      "Cuidado planejado conforme a peça e a necessidade informada.",
      "Mais praticidade para incluir o quarto na rotina de limpeza.",
    ],
    image: "/img/servicos/colchao.png",
    alt: "Colchão preparado para higienização",
  },
  {
    slug: "limpeza-de-cadeiras",
    title: "Cadeiras",
    description: "Renove cadeiras estofadas de casa, escritório e sala de jantar.",
    lead: "Cuide das cadeiras estofadas de casa ou do trabalho com um serviço pensado para o tipo e a quantidade de peças.",
    detailTitle: "Cadeiras cuidadas para receber bem todos os dias.",
    detailDescription: "Cadeiras de jantar, escritório ou recepção têm usos diferentes. Conte à equipe quais peças precisam de atenção para receber uma orientação adequada.",
    benefits: [
      "Atendimento para cadeiras de diferentes ambientes.",
      "Possibilidade de conversar sobre várias peças no mesmo orçamento.",
      "Orientação de acordo com o estofado e o uso de cada cadeira.",
    ],
    image: "/img/servicos/cadeira.png",
    alt: "Cadeira estofada após limpeza",
  },
  {
    slug: "limpeza-especializada",
    title: "Limpeza especializada",
    description: "Conte com uma equipe preparada para avaliar cada necessidade.",
    lead: "Tem uma peça ou superfície que precisa de atenção especial? Conte à equipe o que você precisa e receba orientação.",
    detailTitle: "Uma solução conversada para a sua necessidade.",
    detailDescription: "Cada ambiente e material pode exigir um cuidado diferente. A equipe DN Limpa Max entende o seu caso e ajuda a identificar o próximo passo antes de combinar o atendimento.",
    benefits: [
      "Espaço para explicar necessidades específicas.",
      "Orientação inicial antes de definir o serviço.",
      "Atendimento próximo, combinado diretamente com a equipe.",
    ],
    image: "/img/servicos/limpeza.png",
    alt: "Profissional realizando limpeza especializada",
  },
]

export const navigation = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Serviços" },
  { href: "/sobre", label: "Sobre nós" },
  { href: "/contato", label: "Contato" },
]
