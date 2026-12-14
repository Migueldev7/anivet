export type Lang = "pt" | "en";

export const clinic = {
  name: "Anivet",
  legal: "Beatriz Aniceto Pereira, Lda",
  since: "07/02/2000",
  address: ["Rua Américo Alves de Almeida, n.º 12-A", "2840-096 Aldeia de Paio Pires (Seixal)"],
  landmark: { pt: "Perto da Junta de Freguesia e do Mercado de Paio Pires.", en: "Close to the parish council and the Paio Pires market." },
  phones: [
    { label: "212 215 823", href: "tel:+351212215823" },
    { label: "960 401 002", href: "tel:+351960401002" },
    { label: "210 885 930", href: "tel:+351210885930" },
  ],
  whatsapp: "https://wa.me/351960401002",
  email: "geral@anivet.com.pt",
  facebook: "https://www.facebook.com/anivet.vet",
  instagram: "https://www.instagram.com/anivet2000",
  complaints: "https://www.livroreclamacoes.pt/inicio",
  map: "https://www.google.com/maps/search/?api=1&query=Rua+Americo+Alves+de+Almeida+12-A+2840-096+Aldeia+de+Paio+Pires",
};

export function href(lang: Lang, path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return clean === "/" ? "/en" : `/en${clean}`;
  return clean;
}

export type ServiceItem = { title: string; text: string; href?: string };
export type ServiceGroup = { title: string; items: ServiceItem[] };

type Copy = {
  nav: { href: string; label: string }[];
  call: string;
  whatsapp: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  hoursTitle: string;
  hours: string[];
  hoursNote: string;
  only: string;
  accredited: string;
  servicesTitle: string;
  services: { href: string; title: string; text: string }[];
  allServicesTitle: string;
  allServicesLead: string;
  allServices: ServiceGroup[];
  teamTitle: string;
  teamLead: string;
  core: { name: string; role: string }[];
  collabTitle: string;
  collabs: string[];
  areas: string;
  adviceTitle: string;
  articles: { title: string; text: string }[];
  bookTitle: string;
  bookLead: string;
  urgentTitle: string;
  urgent: string;
  footerNote: string;
};

const pt: Copy = {
  nav: [
    { href: "/", label: "Início" },
    { href: "/clinica", label: "A Clínica" },
    { href: "/vacinacao", label: "Vacinação" },
    { href: "/cirurgia", label: "Cirurgia" },
    { href: "/banhos", label: "Banhos" },
    { href: "/conselhos", label: "Conselhos" },
    { href: "/contactos", label: "Contactos" },
    { href: "/marcar", label: "Marcar" },
  ],
  call: "Ligar",
  whatsapp: "WhatsApp",
  heroKicker: "Consultório veterinário · Seixal",
  heroTitle: "O veterinário de família do Seixal, desde 2000.",
  heroLead: "Cuidamos de cães e gatos num ambiente familiar, com um atendimento pensado para cada animal. Ligue ou mande mensagem para marcar a sua consulta em Aldeia de Paio Pires.",
  hoursTitle: "Horário",
  hours: [
    "2.ª, 3.ª, 4.ª e 6.ª feira: 10h–13h e 15h–20h",
    "5.ª feira: 15h–20h",
    "Sábado: 10h–13h",
  ],
  hoursNote: "Aos domingos e feriados não temos horário publicado. Antes de vir, ligue-nos para confirmar.",
  only: "Não temos serviço de urgência. Se o seu animal precisar de um hospital, ligue-nos e indicamos-lhe um hospital de referência da região.",
  accredited: "Acreditados pela Ordem dos Médicos Veterinários.",
  servicesTitle: "O que tratamos",
  services: [
    { href: "/vacinacao", title: "Vacinação e desparasitação", text: "Planos de proteção à medida do seu patudo, para prevenir doenças graves e proteger também a família." },
    { href: "/cirurgia", title: "Castração e cirurgia", text: "Esterilizações e cirurgias de tecidos moles, sempre por marcação e avaliadas antes em consulta." },
    { href: "/banhos", title: "Banhos e tosquias", text: "Higiene e cuidado num ambiente calmo e afetuoso, para cães e gatos, sempre com marcação." },
    { href: "/clinica", title: "Consultas e análises", text: "Medicina interna, análises clínicas, microchip, ecografia e radiografia, para um diagnóstico rápido." },
  ],
  allServicesTitle: "Tudo o que fazemos pelo seu animal",
  allServicesLead: "Da primeira vacina aos cuidados dos patudos seniores, acompanhamos o seu cão ou gato em todas as fases da vida.",
  allServices: [
    {
      title: "🩺 Serviços Veterinários",
      items: [
        { title: "Consultas de Medicina Interna", href: "/clinica", text: "Acompanhamento médico dedicado e humanizado, focado na prevenção, diagnóstico e tratamento de patologias, garantindo uma vida longa e tranquila ao seu companheiro em todas as fases da sua vida." },
        { title: "Vacinação e Desparasitação", href: "/vacinacao", text: "Criação de planos de proteção individualizados, essenciais para prevenir doenças graves e manter o seu patudo sempre protegido, salvaguardando também a saúde de toda a família." },
        { title: "Identificação Eletrónica (Microchip)", text: "Aplicação segura e rápida de microchip, cumprindo a legislação em vigor e assegurando o registo oficial necessário para a segurança e identificação do animal." },
        { title: "Análises Clínicas", text: "Realização de exames laboratoriais com rigor e celeridade, permitindo à nossa equipa médica obter um diagnóstico preciso para iniciar o tratamento mais adequado o quanto antes." },
        { title: "Consultas de Especialidade", text: "Suporte médico focado em áreas específicas da medicina veterinária, proporcionando uma avaliação aprofundada sempre que o estado de saúde do seu animal o exija." },
        { title: "Ecografia e Radiografia", text: "Meios de diagnóstico por imagem modernos e não invasivos, que nos ajudam a «olhar por dentro» com precisão para cuidar melhor da saúde do seu patudo." },
      ],
    },
    {
      title: "🐾 Cuidados & Bem-Estar",
      items: [
        { title: "Banhos e Tosquias", href: "/banhos", text: "Momentos de cuidado e higiene realizados num ambiente calmo e afetuoso, respeitando sempre o bem-estar e a sensibilidade do seu animal de companhia." },
        { title: "Venda de Artigos de PetShop", text: "Seleção cuidada de alimentação de qualidade e acessórios recomendados pelos nossos médicos veterinários para o conforto e bem-estar diário." },
        { title: "Profilaxia Dentária", text: "Prevenção e tratamento de problemas orais (limpeza de tártaro), fundamentais para evitar dores, infeções e proteger a saúde geral do seu cão ou gato." },
        { title: "Aconselhamento Nutricional", text: "Orientação personalizada para ajudar a escolher a dieta ideal, tendo em conta a idade, o estilo de vida e necessidades específicas de saúde do seu animal." },
        { title: "Acompanhamento Pediátrico e Geriátrico", text: "Cuidado especial e carinhoso dedicado aos primeiros meses de vida e aos nossos queridos patudos seniores, garantindo qualidade de vida em todas as idades." },
        { title: "Serviços Fúnebres", text: "Um apoio sério, respeitoso e profundamente humano num momento tão difícil e sensível de despedida do seu fiel amigo." },
      ],
    },
  ],
  teamTitle: "Quem vos recebe",
  teamLead: "Uma equipa pequena, com ambiente familiar e um atendimento personalizado, para que cada visita seja tranquila para si e para o seu animal.",
  core: [
    { name: "Dra. Beatriz Aniceto Pereira", role: "Médica veterinária" },
    { name: "Amélia Pereira", role: "Enfermeira veterinária" },
    { name: "Paulo Pereira", role: "Auxiliar clínico veterinário e relações públicas" },
  ],
  collabTitle: "Colaboradores, só por marcação",
  collabs: ["Dra. Carolina Brito Monteiro", "Dr. Rui Oliveira", "Ana Margarida Dionísio"],
  areas: "Recebemos famílias de Aldeia de Paio Pires e de todo o Seixal, mas também de Palmela, Lisboa, Quinta do Conde e Sesimbra — e até de quem nos visita dos Açores, da Madeira e do estrangeiro.",
  adviceTitle: "Conselhos",
  articles: [
    { title: "A importância da vacinação", text: "Mesmo o animal que nunca sai de casa precisa de vacinas: quem entra e sai pode trazer doenças sem dar por isso. Na consulta fazemos o check-up e combinamos consigo as datas dos reforços." },
    { title: "O animal sénior", text: "Com os anos, o seu companheiro vai mudando: peso, articulações, fígado, rins, coração, hormonas, visão e audição. Detetar cedo faz toda a diferença e dá-lhe mais anos com qualidade." },
    { title: "Febre da carraça", text: "Basta uma carraça infetada para transmitir várias doenças ao cão — e algumas também às pessoas. A melhor defesa é a prevenção mensal, com o produto que escolhemos juntos na consulta, a pensar na sua zona e no seu animal." },
    { title: "Primeiros socorros", text: "Num atropelamento, numa convulsão ou num envenenamento, o que fizer nos primeiros minutos conta muito. Não somos um hospital, mas ligue-nos: ajudamos a perceber para onde ir." },
    { title: "Comportamento do cão", text: "Muitos problemas começam quando tratamos o cão como uma pessoa. Ele precisa de regras, exercício e carinho — por esta ordem. Um curso de obediência pode ajudar muito." },
    { title: "Comportamento do gato", text: "Caçar, emboscar e perseguir fazem parte do instinto, e cada gato tem a sua personalidade. Se o comportamento muda de repente, quase sempre há uma razão — e vale a pena uma consulta." },
    { title: "Queda de pelo", text: "Na primavera e no outono é normal o pelo cair mais. Mas se cai só numa zona, ou não para de cair, pode ser sinal de doença. Traga-o cá para darmos uma vista de olhos." },
  ],
  bookTitle: "Marcar consulta",
  bookLead: "Marcar é simples: ligue-nos ou mande uma mensagem pelo WhatsApp e combinamos o melhor dia para o seu cão ou gato.",
  urgentTitle: "Urgências",
  urgent: "Não temos serviço de urgência. Fora do horário, ou se o caso precisar de um hospital, ligue-nos e encaminhamos para um hospital de referência da região.",
  footerNote: "Anivet — Serviços Veterinários.",
};

const en: Copy = {
  nav: [
    { href: "/", label: "Home" },
    { href: "/clinica", label: "The clinic" },
    { href: "/vacinacao", label: "Vaccines" },
    { href: "/cirurgia", label: "Surgery" },
    { href: "/banhos", label: "Grooming" },
    { href: "/conselhos", label: "Advice" },
    { href: "/contactos", label: "Contact" },
    { href: "/marcar", label: "Book" },
  ],
  call: "Call",
  whatsapp: "WhatsApp",
  heroKicker: "Veterinary practice · Seixal",
  heroTitle: "The family vet of Seixal, since 2000.",
  heroLead: "We care for dogs and cats in a family atmosphere, with attention tailored to each animal. Call or message us to book your visit in Aldeia de Paio Pires.",
  hoursTitle: "Opening hours",
  hours: [
    "Monday, Tuesday, Wednesday and Friday: 10:00–13:00 and 15:00–20:00",
    "Thursday: 15:00–20:00",
    "Saturday: 10:00–13:00",
  ],
  hoursNote: "We have no published hours on Sundays and public holidays. Please call us before you come.",
  only: "We don't run an emergency service. If your pet needs a hospital, call us and we'll point you to a trusted hospital in the area.",
  accredited: "Accredited by the Portuguese Veterinary Order.",
  servicesTitle: "What we do",
  services: [
    { href: "/vacinacao", title: "Vaccination and deworming", text: "Protection plans tailored to your pet, to prevent serious disease and keep the whole family safe." },
    { href: "/cirurgia", title: "Neutering and surgery", text: "Neutering and soft-tissue surgery, always by appointment and assessed first at a consultation." },
    { href: "/banhos", title: "Baths and grooming", text: "Gentle care and grooming in a calm, caring setting, for dogs and cats, always by appointment." },
    { href: "/clinica", title: "Consults and lab work", text: "Internal medicine, lab tests, microchip, ultrasound and X-ray, for a fast diagnosis." },
  ],
  allServicesTitle: "Everything we do for your pet",
  allServicesLead: "From the first vaccine to caring for our senior friends, we look after your dog or cat at every stage of life.",
  allServices: [
    {
      title: "🩺 Veterinary Services",
      items: [
        { title: "Internal Medicine Consultations", href: "/clinica", text: "Dedicated, caring medical follow-up focused on preventing, diagnosing and treating illness, so your companion can enjoy a long, calm life at every stage." },
        { title: "Vaccination and Deworming", href: "/vacinacao", text: "Individual protection plans, essential to prevent serious disease and keep your pet protected — and the health of the whole family too." },
        { title: "Electronic ID (Microchip)", text: "Quick, safe microchip placement, in line with current law, with the official registration your pet needs to stay safe and identifiable." },
        { title: "Lab Tests", text: "Accurate, prompt laboratory tests so our medical team can reach a precise diagnosis and start the right treatment as soon as possible." },
        { title: "Specialist Consultations", text: "Medical support focused on specific areas of veterinary medicine, for an in-depth assessment whenever your pet's health calls for it." },
        { title: "Ultrasound and X-ray", text: "Modern, non-invasive imaging that helps us «look inside» with precision, to take better care of your pet's health." },
      ],
    },
    {
      title: "🐾 Care & Wellbeing",
      items: [
        { title: "Baths and Grooming", href: "/banhos", text: "Moments of care and hygiene in a calm, caring setting, always respecting your pet's wellbeing and sensitivity." },
        { title: "Pet Shop", text: "A careful selection of quality food and accessories recommended by our vets for everyday comfort and wellbeing." },
        { title: "Dental Care", text: "Preventing and treating mouth problems (tartar cleaning), essential to avoid pain and infection and protect your dog's or cat's overall health." },
        { title: "Nutrition Advice", text: "Personal guidance to help you choose the right diet for your pet's age, lifestyle and specific health needs." },
        { title: "Puppy, Kitten and Senior Care", text: "Special, loving care for the first months of life and for our dear senior pets, for a good quality of life at every age." },
        { title: "Aftercare and Farewell", text: "Serious, respectful and deeply human support at such a hard and sensitive moment of saying goodbye to your faithful friend." },
      ],
    },
  ],
  teamTitle: "Who you'll meet",
  teamLead: "A small team with a family atmosphere and personal attention, so every visit is calm for you and your pet.",
  core: [
    { name: "Dra. Beatriz Aniceto Pereira", role: "Veterinary surgeon" },
    { name: "Amélia Pereira", role: "Veterinary nurse" },
    { name: "Paulo Pereira", role: "Veterinary assistant and client care" },
  ],
  collabTitle: "Associates, by appointment only",
  collabs: ["Dra. Carolina Brito Monteiro", "Dr. Rui Oliveira", "Ana Margarida Dionísio"],
  areas: "Families come to us from Aldeia de Paio Pires and all over Seixal, but also from Palmela, Lisbon, Quinta do Conde and Sesimbra — and even from the Azores, Madeira and abroad.",
  adviceTitle: "Advice",
  articles: [
    { title: "Why vaccination matters", text: "Even a pet that never goes outside needs vaccines: people coming and going can bring disease in without noticing. At the visit we do a check-up and agree the booster dates with you." },
    { title: "The senior pet", text: "Over the years your companion changes: weight, joints, liver, kidneys, heart, hormones, sight and hearing. Spotting problems early makes all the difference and adds good years." },
    { title: "Tick fever", text: "One infected tick can pass several diseases to a dog — and some to people too. The best defence is monthly prevention, with a product we choose together at the visit for your area and your pet." },
    { title: "First aid", text: "In a road accident, a seizure or a poisoning, what you do in the first minutes matters a lot. We're not a hospital, but call us: we'll help you work out where to go." },
    { title: "Dog behaviour", text: "Many problems start when we treat a dog like a person. Dogs need rules, exercise and affection — in that order. An obedience course can help a lot." },
    { title: "Cat behaviour", text: "Hunting, ambushing and chasing are instinct, and every cat has its own personality. If behaviour suddenly changes, there's usually a reason — and it's worth a visit." },
    { title: "Hair loss", text: "In spring and autumn it's normal for more hair to fall out. But if it's only in one patch, or it won't stop, it may be a sign of illness. Bring them in and we'll take a look." },
  ],
  bookTitle: "Book a visit",
  bookLead: "Booking is easy: call us or send a WhatsApp message and we'll find the best day for your dog or cat.",
  urgentTitle: "Emergencies",
  urgent: "We don't run an emergency service. Outside our hours, or if your pet needs a hospital, call us and we'll direct you to a trusted hospital in the area.",
  footerNote: "Anivet — Veterinary services.",
};

export function copy(lang: Lang): Copy {
  return lang === "en" ? en : pt;
}

export const pages = ["/", "/clinica", "/contactos", "/marcar", "/conselhos", "/vacinacao", "/cirurgia", "/banhos", "/termos"] as const;
