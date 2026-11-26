export type Lang = "pt" | "en";

export const clinic = {
  name: "Anivet",
  legal: "Beatriz Aniceto Pereira, Lda",
  since: "07/02/2000",
  address: ["Rua Américo Alves de Almeida, n.º 12-A", "2840-096 Aldeia de Paio Pires (Seixal)"],
  landmark: { pt: "Próximo da Junta de Freguesia e do Mercado de Paio Pires.", en: "Near the parish council and the Paio Pires market." },
  phones: [
    { label: "212 215 823", href: "tel:+351212215823" },
    { label: "960 401 002", href: "tel:+351960401002" },
    { label: "210 885 930", href: "tel:+351210885930" },
  ],
  whatsapp: "https://wa.me/351960401002",
  email: "geral@anivet.com.pt",
  facebook: "https://www.facebook.com/pages/Anivet-Consult%C3%B3rio-Veterin%C3%A1rio-de-Beatriz-Aniceto-Pereira-Lda/109081479114989",
  complaints: "https://www.livroreclamacoes.pt/inicio",
  map: "https://www.google.com/maps/search/?api=1&query=Rua+Americo+Alves+de+Almeida+12-A+2840-096+Aldeia+de+Paio+Pires",
};

export function href(lang: Lang, path = "/") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return clean === "/" ? "/en" : `/en${clean}`;
  return clean;
}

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
  clinicServices: string[];
  teamTitle: string;
  teamLead: string;
  core: { name: string; role: string }[];
  collabTitle: string;
  collabs: string[];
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
  heroLead: "Cães e gatos, só por marcação. Consulta, prevenção e pequenas cirurgias em Aldeia de Paio Pires.",
  hoursTitle: "Horário publicado",
  hours: [
    "2.ª, 3.ª, 4.ª e 6.ª feira: 10h–13h e 15h–20h",
    "5.ª feira: 15h–20h",
    "Sábado: 10h–13h",
  ],
  hoursNote: "Domingo e feriados não constam deste horário. Confirme por telefone antes de se deslocar.",
  only: "Não fazemos urgências. Se o animal precisar de hospital, ligue e indicamos um serviço da região.",
  accredited: "Acreditado pela Ordem dos Médicos Veterinários.",
  servicesTitle: "O que tratamos",
  services: [
    { href: "/vacinacao", title: "Vacinação e desparasitação", text: "Plano na primeira consulta, reforço anual e desparasitação interna e externa." },
    { href: "/cirurgia", title: "Castração e cirurgia", text: "Pequenas cirurgias de tecidos moles, sempre por marcação." },
    { href: "/banhos", title: "Banhos e tosquias", text: "Higiene do pêlo, por marcação, para cão e gato." },
    { href: "/clinica", title: "Consultas e análises", text: "Medicina interna, laboratório próprio, microchip, ecografia e oftalmologia." },
  ],
  clinicServices: [
    "Consultas de medicina interna",
    "Vacinas",
    "Cirurgia (castrações, ovariohisterectomias, tecidos moles, remoção de tumores)",
    "Laboratório próprio: hemograma, bioquímica, despiste de doenças infecto-contagiosas, urina e microscopia",
    "Microchipagem",
    "Ecografia, por marcação",
    "Banhos e tosquias, por marcação",
    "Consultas de oftalmologia, por marcação",
    "Serviços fúnebres, por marcação",
  ],
  teamTitle: "Quem vos recebe",
  teamLead: "As apresentações de cada pessoa ainda estão a ser fechadas com a clínica. Os nomes e as funções são os que a Anivet usa.",
  core: [
    { name: "Dra. Beatriz Aniceto Pereira", role: "Médica veterinária e directora clínica" },
    { name: "Amélia Pereira", role: "Enfermeira veterinária" },
    { name: "Paulo Jorge Pereira", role: "Auxiliar clínico veterinário e relações públicas" },
  ],
  collabTitle: "Colaboradores, só por marcação",
  collabs: ["Dra. Carolina Brito Monteiro", "Dr. Rui Oliveira", "Ana Margarida Dionísio"],
  adviceTitle: "Conselhos",
  articles: [
    { title: "A importância da vacinação", text: "O check-up e a vacina protegem também o animal que vive dentro de casa. Quem entra e sai pode trazer agentes. O reforço combina-se na consulta." },
    { title: "O animal sénior", text: "Com a idade aparecem peso, articulações, fígado, rim, coração, tumores, alterações hormonais e dos sentidos. A detecção cedo prolonga o tempo de vida." },
    { title: "Febre da carraça", text: "Uma carraça infectada pode transmitir várias doenças ao cão e também à pessoa. A prevenção é mensal, com o produto escolhido na consulta para a zona e para o animal." },
    { title: "Primeiros socorros", text: "Até chegar ao veterinário, a forma de agir num atropelamento, convulsão ou envenenamento muda o desfecho. Não substituímos o hospital: ligue." },
    { title: "Comportamento do cão", text: "Muitos problemas nascem de tratar o cão como pessoa. Precisa de regras, exercício e afecto, por esta ordem. Um curso de obediência ajuda." },
    { title: "Comportamento do gato", text: "Caçar, emboscar e perseguir são instinto. Cada gato tem o seu temperamento. Quando o comportamento muda, há quase sempre um motivo para a consulta." },
    { title: "Queda de pêlo", text: "A muda da primavera e do outono é normal. A queda localizada, ou que não pára, pode ser doença. Vale a pena mostrar o animal." },
  ],
  bookTitle: "Marcar consulta",
  bookLead: "Não há formulário. A marcação faz-se por telefone ou WhatsApp, para cão ou gato.",
  urgentTitle: "Urgências",
  urgent: "A Anivet não faz serviço de urgência. Fora do horário, ou quando o caso precisa de hospital, ligue para o encaminharmos.",
  footerNote: "Anivet — Serviços Veterinários. Conteúdo clínico da Beatriz Aniceto Pereira, Lda. Site sem preços e sem marcação online.",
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
  heroLead: "Dogs and cats, by appointment only. Consultations, prevention and minor surgery in Aldeia de Paio Pires.",
  hoursTitle: "Published hours",
  hours: [
    "Monday, Tuesday, Wednesday and Friday: 10:00–13:00 and 15:00–20:00",
    "Thursday: 15:00–20:00",
    "Saturday: 10:00–13:00",
  ],
  hoursNote: "Sunday and public holidays are not on this schedule. Please call before you travel.",
  only: "We do not provide emergency care. If your animal needs a hospital, call and we will point you to a service in the area.",
  accredited: "Accredited by the Portuguese Veterinary Order.",
  servicesTitle: "What we do",
  services: [
    { href: "/vacinacao", title: "Vaccination and deworming", text: "A plan at the first visit, a yearly booster, and internal and external parasite control." },
    { href: "/cirurgia", title: "Neutering and surgery", text: "Minor soft-tissue surgery, always by appointment." },
    { href: "/banhos", title: "Baths and grooming", text: "Coat care for dogs and cats, by appointment." },
    { href: "/clinica", title: "Consults and lab work", text: "Internal medicine, in-house lab, microchip, ultrasound and ophthalmology." },
  ],
  clinicServices: [
    "Internal medicine consultations",
    "Vaccines",
    "Surgery (neutering, spaying, soft tissue, tumour removal)",
    "In-house lab: blood count, biochemistry, infectious disease screening, urine and microscopy",
    "Microchipping",
    "Ultrasound, by appointment",
    "Baths and grooming, by appointment",
    "Ophthalmology, by appointment",
    "Aftercare arrangements, by appointment",
  ],
  teamTitle: "Who you will meet",
  teamLead: "Short biographies are still being confirmed with the clinic. Names and roles are the ones Anivet uses.",
  core: [
    { name: "Dra. Beatriz Aniceto Pereira", role: "Veterinary surgeon and clinical director" },
    { name: "Amélia Pereira", role: "Veterinary nurse" },
    { name: "Paulo Jorge Pereira", role: "Veterinary assistant and client care" },
  ],
  collabTitle: "Associates, by appointment only",
  collabs: ["Dra. Carolina Brito Monteiro", "Dr. Rui Oliveira", "Ana Margarida Dionísio"],
  adviceTitle: "Advice",
  articles: [
    { title: "Why vaccination matters", text: "A check-up and vaccines also protect the animal that stays indoors. People coming and going can carry disease in. The booster is set at the visit." },
    { title: "The senior animal", text: "Age brings weight, joints, liver, kidney, heart, tumours, hormones and the senses. Finding disease early adds years." },
    { title: "Tick fever", text: "One infected tick can pass several diseases to the dog and to people. Prevention is monthly, with the product chosen in consultation for your area and your animal." },
    { title: "First aid", text: "Before you reach a vet, what you do in a road accident, a seizure or a poisoning changes the outcome. We are not the hospital: call." },
    { title: "Dog behaviour", text: "Many problems start when a dog is treated like a person. They need rules, exercise and affection, in that order." },
    { title: "Cat behaviour", text: "Hunting and ambushing are instinct. Each cat has a temperament. When behaviour changes, there is usually a reason for a visit." },
    { title: "Hair loss", text: "The spring and autumn moult is normal. Loss in one patch, or loss that does not stop, can be disease. Bring the animal in." },
  ],
  bookTitle: "Book a visit",
  bookLead: "There is no form. Booking is by phone or WhatsApp, for a dog or a cat.",
  urgentTitle: "Emergencies",
  urgent: "Anivet does not run an emergency service. Outside these hours, or when a hospital is needed, call and we will direct you.",
  footerNote: "Anivet — Veterinary services. Clinical content by Beatriz Aniceto Pereira, Lda. No prices and no online booking.",
};

export function copy(lang: Lang): Copy {
  return lang === "en" ? en : pt;
}

export const pages = ["/", "/clinica", "/contactos", "/marcar", "/conselhos", "/vacinacao", "/cirurgia", "/banhos", "/termos"] as const;
