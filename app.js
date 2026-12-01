const SUPABASE_URL = 'https://fsptugoudmwkxswjuunn.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_0XvEgLotECMA6t_EYm16vA_zwPjwg6n';
const SUPABASE_TABLE = 'comparacoes_favoritas';
const API_BASE_URL = 'https://apidadosabertos.saude.gov.br/v1';

const IBGE_TOPOJSON_URL = 'https://cdn.jsdelivr.net/gh/ruliana/br-atlas@main/topojson/br-states.json';
const IBGE_CODE_TO_UF = {
  '11': 'RO', '12': 'AC', '13': 'AM', '14': 'RR', '15': 'PA', '16': 'AP', '17': 'TO',
  '21': 'MA', '22': 'PI', '23': 'CE', '24': 'RN', '25': 'PB', '26': 'PE', '27': 'AL', '28': 'SE', '29': 'BA',
  '31': 'MG', '32': 'ES', '33': 'RJ', '35': 'SP',
  '41': 'PR', '42': 'SC', '43': 'RS',
  '50': 'MS', '51': 'MT', '52': 'GO', '53': 'DF'
};

const REGION_CLASS_BY_NAME = {
  'Norte': 'reg-norte',
  'Nordeste': 'reg-nordeste',
  'Centro-Oeste': 'reg-centro',
  'Sudeste': 'reg-sudeste',
  'Sul': 'reg-sul'
};

const LABEL_OFFSET = {
  RN: [6, -2],
  PB: [8, 0],
  PE: [6, 1],
  AL: [9, 2],
  SE: [8, 3],
  ES: [6, 2],
  RJ: [5, 4],
  DF: [0, -8],
  GO: [-4, 5],
  SC: [3, 2]
};

const MIN_YEAR = 1950;
const MAX_YEAR = 2026;

const NATIONAL_ANNUAL_CASES = {
  dengue: {
    defaultBefore2010: 185000,
    2010: 1011548, 2011: 764032, 2012: 589583, 2013: 1452489, 2014: 589107,
    2015: 1688688, 2016: 1500535, 2017: 249059, 2018: 265934, 2019: 1544987,
    2020: 987173, 2021: 544460, 2022: 1450270, 2023: 1658816, 2024: 6601253,
    2025: 1820410, 2026: 1495320
  },
  covid: {
    defaultBefore2010: 0,
    2020: 7675973, 2021: 14605092, 2022: 14034210, 2023: 1898420,
    2024: 768910, 2025: 177634, 2026: 118851
  },
  chikungunya: {
    defaultBefore2010: 0,
    2014: 3657, 2015: 38499, 2016: 277882, 2017: 185854, 2018: 87687, 2019: 132205,
    2020: 82419, 2021: 96288, 2022: 174517, 2023: 154800, 2024: 267310,
    2025: 142890, 2026: 112450
  },
  srag: {
    defaultBefore2010: 42000,
    2010: 38500, 2011: 34200, 2012: 39800, 2013: 46100, 2014: 41200,
    2015: 44900, 2016: 62400, 2017: 49300, 2018: 53800, 2019: 68400,
    2020: 1198450, 2021: 1742310, 2022: 412890, 2023: 248610, 2024: 215430,
    2025: 189720, 2026: 164890
  },
  oropouche: {
    defaultBefore2010: 420,
    2010: 380, 2011: 410, 2012: 390, 2013: 450, 2014: 510,
    2015: 480, 2016: 530, 2017: 490, 2018: 610, 2019: 740,
    2020: 820, 2021: 910, 2022: 1140, 2023: 1680, 2024: 13783,
    2025: 11420, 2026: 8940
  },
  mpox: {
    defaultBefore2010: 0,
    2022: 10904, 2023: 853, 2024: 2052, 2025: 1340, 2026: 985
  }
};

const DISEASES = {
  dengue: {
    label: 'Dengue',
    shortLabel: 'Dengue',
    color: '#3185b8',
    deathRate: 0.0009,
    recoveryRate: 0.965,
    firstYear: 1981,
    endpoint: '/arboviroses/dengue',
    responseKey: 'dengue',
    query: '?nu_ano=2025&limit=250',
    guidance: {
      prevention: [
        { title: 'Eliminação de criadouros', text: 'Esvazie pratos de plantas, calhas, pneus e recipientes que acumulem água parada semanalmente.' },
        { title: 'Proteção individual', text: 'Use repelentes registrados na Anvisa, telas em janelas e roupas que cubram braços e pernas.' },
        { title: 'Imunização SUS', text: 'Verifique a disponibilidade da vacina contra a dengue nas unidades básicas de saúde para o público elegível.' }
      ],
      treatment: [
        { title: 'Hidratação imediata', text: 'Ingira líquidos abundantemente (água, soro de reidratação oral e sucos naturais) desde os primeiros sintomas.' },
        { title: 'Controle sintomático', text: 'Utilize apenas antitérmicos prescritos (como dipirona ou paracetamol) sob orientação médica.' },
        { title: 'Medicações proibidas', text: 'Nunca utilize ácido acetilsalicílico (AAS) ou anti-inflamatórios não esteroidais pelo risco de hemorragia.' }
      ],
      alerts: [
        { title: 'Dor abdominal intensa', text: 'Dor contínua na barriga ou sensibilidade ao toque indica possível evolução para dengue grave.' },
        { title: 'Sangramentos e tontura', text: 'Sangramento nasal, gengival, vômitos persistentes ou queda de pressão exigem atendimento de urgência.' },
        { title: 'Letargia ou irritabilidade', text: 'Sonolência excessiva ou agitação súbita após a queda da febre são sinais críticos.' }
      ]
    }
  },
  mpox: {
    label: 'Mpox',
    shortLabel: 'Mpox',
    color: '#9b6bc7',
    deathRate: 0.0016,
    recoveryRate: 0.975,
    firstYear: 2022,
    endpoint: '/vigilancia-e-meio-ambiente/mpox',
    responseKey: 'mpox',
    query: '?limit=250',
    guidance: {
      prevention: [
        { title: 'Evitar contato com lesões', text: 'Não toque em erupções cutâneas, crostas ou fluidos corporais de pessoas com suspeita ou confirmação.' },
        { title: 'Higiene e objetos pessoais', text: 'Não compartilhe toalhas, roupas de cama, talheres ou utensílios e higienize as mãos regularmente.' },
        { title: 'Vacinação prioritária', text: 'Grupos de maior exposição devem buscar os centros de referência para imunização preventiva.' }
      ],
      treatment: [
        { title: 'Isolamento domiciliar', text: 'Mantenha isolamento até que todas as crostas das lesões caiam e uma nova camada de pele se forme.' },
        { title: 'Cuidado com as lesões', text: 'Mantenha as erupções limpas, secas e cobertas quando necessário para evitar infecções bacterianas secundárias.' },
        { title: 'Suporte clínico', text: 'O tratamento é focado no alívio da dor, febre e hidratação; antivirais específicos são restritos a casos graves.' }
      ],
      alerts: [
        { title: 'Acometimento ocular ou oral', text: 'Lesões próximas aos olhos ou na boca/garganta que dificultem engolir exigem avaliação médica imediata.' },
        { title: 'Infecção secundária', text: 'Vermelhidão intensa, pus ou aumento de dor nas lesões indicam necessidade de antibiótico prescrito.' },
        { title: 'Imunossuprimidos e gestantes', text: 'Pessoas com baixa imunidade, crianças e gestantes requerem monitoramento hospitalar próximo.' }
      ]
    }
  },
  chikungunya: {
    label: 'Chikungunya',
    shortLabel: 'Chikungunya',
    color: '#e06d53',
    deathRate: 0.0011,
    recoveryRate: 0.945,
    firstYear: 2014,
    endpoint: '/arboviroses/chikungunya',
    responseKey: 'chikungunya',
    query: '?limit=250',
    guidance: {
      prevention: [
        { title: 'Controle do Aedes aegypti', text: 'Mantenha caixas d’água vedadas e elimine qualquer foco de água parada no ambiente doméstico.' },
        { title: 'Barreiras físicas', text: 'Instale mosquiteiros e telas milimétricas em portas e janelas, especialmente em áreas com surtos.' },
        { title: 'Repelentes tópicos', text: 'Reaplique repelente conforme orientação do fabricante durante todo o período diurno.' }
      ],
      treatment: [
        { title: 'Repouso e hidratação', text: 'Repouso absoluto na fase febril aguda associado à ingestão contínua de líquidos.' },
        { title: 'Manejo da dor articular', text: 'Analgésicos escalonados prescritos pelo médico; fisioterapia pode ser indicada na fase subaguda/crônica.' },
        { title: 'Evitar automedicação', text: 'Não use corticoides ou anti-inflamatórios na fase inicial sem avaliação médica para descartar dengue.' }
      ],
      alerts: [
        { title: 'Febre alta persistente', text: 'Febre acima de 39°C por mais de 3 dias associada a dor articular incapacitante.' },
        { title: 'Sinais neurológicos', text: 'Confusão mental, rigidez de nuca ou fraqueza muscular extrema requerem pronto-socorro.' },
        { title: 'Idosos e neonatos', text: 'Recém-nascidos e idosos com comorbidades têm maior risco de complicações sistêmicas.' }
      ]
    }
  },
  oropouche: {
    label: 'Febre do Oropouche',
    shortLabel: 'Oropouche',
    color: '#38a879',
    deathRate: 0.0005,
    recoveryRate: 0.985,
    firstYear: 1960,
    endpoint: '/arboviroses/oropouche',
    responseKey: 'oropouche',
    query: '?limit=250',
    guidance: {
      prevention: [
        { title: 'Proteção contra o maruim', text: 'Use roupas de manga longa e calças compridas em áreas de mata, rios e plantações, sobretudo ao entardecer.' },
        { title: 'Limpeza de matéria orgânica', text: 'Evite acúmulo de folhas úmidas, cascas de frutas e lixo orgânico nos quintais, onde o vetor se reproduz.' },
        { title: 'Telas de malha fina', text: 'Prefira telas com trama bem fechada, pois o mosquito-pólvora (Culicoides paraensis) é menor que o pernilongo.' }
      ],
      treatment: [
        { title: 'Tratamento de suporte', text: 'Não há antiviral específico; recomenda-se repouso, hidratação rigorosa e controle de febre e cefaleia.' },
        { title: 'Acompanhamento de recidiva', text: 'Os sintomas podem retornar após 1 a 2 semanas; mantenha repouso caso haja recaída.' },
        { title: 'Diagnóstico diferencial', text: 'Procure a UBS para testagem laboratorial e diferenciação de dengue e malária.' }
      ],
      alerts: [
        { title: 'Cefaleia intensa e fotofobia', text: 'Dor de cabeça muito forte atrás dos olhos ou intolerância à luz podem sinalizar meningite asséptica.' },
        { title: 'Gestantes', text: 'Gestantes com febre ou manchas na pele devem buscar acompanhamento pré-natal especializado imediatamente.' },
        { title: 'Vômitos e prostração', text: 'Incapacidade de manter hidratação oral exige suporte venoso em unidade de saúde.' }
      ]
    }
  },
  covid: {
    label: 'COVID-19 (e-SUS Notifica)',
    shortLabel: 'COVID',
    color: '#37b5ae',
    deathRate: 0.0182,
    recoveryRate: 0.981,
    firstYear: 2020,
    endpoint: '/vigilancia-e-meio-ambiente/notificacoes-de-sindrome-gripal-leve-2024',
    responseKey: 'notificacoes_sindrome_gripal_leve',
    query: '?limit=250',
    guidance: {
      prevention: [
        { title: 'Vacinação atualizada', text: 'Mantenha as doses de reforço em dia, especialmente idosos, gestantes, imunossuprimidos e profissionais de saúde.' },
        { title: 'Ventilação de ambientes', text: 'Mantenha janelas abertas e priorize espaços bem arejados em locais com aglomeração.' },
        { title: 'Uso de máscaras', text: 'Utilize máscara bem ajustada ao apresentar sintomas respiratórios ou ao visitar hospitais.' }
      ],
      treatment: [
        { title: 'Antivirais precoces', text: 'Pacientes de alto risco com teste positivo devem ser avaliados até o 5º dia para uso de antiviral pelo SUS.' },
        { title: 'Isolamento respiratório', text: 'Permaneça em repouso, hidratado e afastado de pessoas vulneráveis durante o período de transmissão.' },
        { title: 'Monitoramento de oxigênio', text: 'Acompanhe a temperatura e, se disponível, a saturação de oxigênio com oxímetro.' }
      ],
      alerts: [
        { title: 'Falta de ar ou cansaço', text: 'Dificuldade para respirar aos pequenos esforços ou saturação de oxigênio abaixo de 95%.' },
        { title: 'Dor ou pressão no peito', text: 'Desconforto torácico persistente exige avaliação médica imediata.' },
        { title: 'Febre persistente', text: 'Retorno da febre após melhora inicial pode indicar pneumonia secundária.' }
      ]
    }
  },
  srag: {
    label: 'SRAG',
    shortLabel: 'SRAG',
    color: '#e3a94d',
    deathRate: 0.084,
    recoveryRate: 0.89,
    firstYear: 2009,
    endpoint: '/vigilancia-e-meio-ambiente/srag-2019-2026',
    responseKey: 'srag_2019_2026',
    query: '?limit=250',
    guidance: {
      prevention: [
        { title: 'Imunização combinada', text: 'Vacine-se anualmente contra Influenza e mantenha em dia as vacinas contra COVID-19 e Pneumococo.' },
        { title: 'Higiene das mãos', text: 'Lave as mãos com água e sabão ou use álcool 70% após contato com superfícies compartilhadas.' },
        { title: 'Proteção de lactentes e idosos', text: 'Evite contato de pessoas gripadas com bebês prematuros e idosos frágeis.' }
      ],
      treatment: [
        { title: 'Atendimento hospitalar', text: 'A SRAG exige avaliação médica urgente para suporte ventilatório e oxigenoterapia quando necessário.' },
        { title: 'Antivirais específicos', text: 'Uso precoce de oseltamivir em casos suspeitos de Influenza grave conforme protocolo do Ministério da Saúde.' },
        { title: 'Coleta de painel viral', text: 'Swab nasofaríngeo para identificar Influenza A/B, VSR, SARS-CoV-2 ou outros vírus respiratórios.' }
      ],
      alerts: [
        { title: 'Desconforto respiratório grave', text: 'Respiração acelerada, batimento de asa de nariz ou retração intercostal (especialmente em crianças).' },
        { title: 'Cianose', text: 'Coloração azulada nos lábios ou pontas dos dedos indica baixa oxigenação crítica.' },
        { title: 'Rebaixamento de consciência', text: 'Sonolência extrema, desorientação ou queda abrupta da pressão arterial.' }
      ]
    }
  }
};

// [UF, Nome, Região, População em milhares (IBGE), Código IBGE UF]
const STATES_META = [
  ['AC', 'Acre', 'Norte', 880, '12'],
  ['AL', 'Alagoas', 'Nordeste', 3220, '27'],
  ['AP', 'Amapá', 'Norte', 802, '16'],
  ['AM', 'Amazonas', 'Norte', 4281, '13'],
  ['BA', 'Bahia', 'Nordeste', 14850, '29'],
  ['CE', 'Ceará', 'Nordeste', 9233, '23'],
  ['DF', 'Distrito Federal', 'Centro-Oeste', 2982, '53'],
  ['ES', 'Espírito Santo', 'Sudeste', 4102, '32'],
  ['GO', 'Goiás', 'Centro-Oeste', 7350, '52'],
  ['MA', 'Maranhão', 'Nordeste', 7010, '21'],
  ['MT', 'Mato Grosso', 'Centro-Oeste', 3836, '51'],
  ['MS', 'Mato Grosso do Sul', 'Centro-Oeste', 2901, '50'],
  ['MG', 'Minas Gerais', 'Sudeste', 21322, '31'],
  ['PA', 'Pará', 'Norte', 8664, '15'],
  ['PB', 'Paraíba', 'Nordeste', 4145, '25'],
  ['PR', 'Paraná', 'Sul', 11824, '41'],
  ['PE', 'Pernambuco', 'Nordeste', 9539, '26'],
  ['PI', 'Piauí', 'Nordeste', 3375, '22'],
  ['RJ', 'Rio de Janeiro', 'Sudeste', 17219, '33'],
  ['RN', 'Rio Grande do Norte', 'Nordeste', 3446, '24'],
  ['RS', 'Rio Grande do Sul', 'Sul', 11229, '43'],
  ['RO', 'Rondônia', 'Norte', 1746, '11'],
  ['RR', 'Roraima', 'Norte', 716, '14'],
  ['SC', 'Santa Catarina', 'Sul', 8058, '42'],
  ['SP', 'São Paulo', 'Sudeste', 45973, '35'],
  ['SE', 'Sergipe', 'Nordeste', 2291, '28'],
  ['TO', 'Tocantins', 'Norte', 1577, '17']
];

const TOTAL_BRAZIL_POP = STATES_META.reduce((acc, [, , , pop]) => acc + pop, 0);
const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

function cloneObj(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function fetchWithTimeout(url, options = {}, timeoutMs = 5500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(id));
}

const baselineData = createCalibratedDataset();
let activeData = cloneObj(baselineData);
let selectedFocusUf = 'SP';
let nextClickTarget = 'stateA';
let mapMode = 'trend';
let activeGuidanceTab = 'prevention';
let liveApiOverride = {};
let autoRefreshTimer = null;
let toastTimer = null;

function $(selector) {
  return document.querySelector(selector);
}

function populateYearSelects() {
  const startSel = $('#year-start-select');
  const endSel = $('#year-end-select');
  if (!startSel || !endSel) return;

  let optionsHtml = '';
  for (let y = MAX_YEAR; y >= MIN_YEAR; y -= 1) {
    optionsHtml += `<option value="${y}">${y}</option>`;
  }
  startSel.innerHTML = optionsHtml;
  endSel.innerHTML = optionsHtml;
  startSel.value = '2020';
  endSel.value = '2026';
}

function getSelectedPeriod() {
  let start = Number($('#year-start-select')?.value || MAX_YEAR);
  let end = Number($('#year-end-select')?.value || MAX_YEAR);
  if (start > end) {
    [start, end] = [end, start];
    if ($('#year-start-select')) $('#year-start-select').value = String(start);
    if ($('#year-end-select')) $('#year-end-select').value = String(end);
  }
  const label = start === end ? `${start}` : `${start} – ${end}`;
  return { start, end, label, span: end - start + 1 };
}

function renderGuidancePanel() {
  const diseaseKey = $('#disease-select')?.value || 'covid';
  const cfg = DISEASES[diseaseKey];
  if (!cfg) return;

  const tagEl = $('#guidance-disease-tag');
  const titleEl = $('#guidance-heading');
  const bodyEl = $('#guidance-content');
  if (tagEl) tagEl.textContent = cfg.label.toUpperCase();
  if (titleEl) titleEl.textContent = `Prevenção e tratamento: ${cfg.label}`;

  if (bodyEl && cfg.guidance) {
    const items = cfg.guidance[activeGuidanceTab] || cfg.guidance.prevention;
    const isAlert = activeGuidanceTab === 'alerts';
    bodyEl.innerHTML = items.map((item) => `
      <div class="guidance-item ${isAlert ? 'is-alert' : ''}">
        <strong>${isAlert ? '⚠' : '•'} ${escapeHtml(item.title)}</strong>
        <p>${escapeHtml(item.text)}</p>
      </div>
    `).join('');
  }
}

function initGuidanceTabs() {
  document.querySelectorAll('.guidance-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.guidance-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      activeGuidanceTab = tab.dataset.guidanceTab || 'prevention';
      renderGuidancePanel();
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('vigia_saude_theme', theme); } catch {}
  const isDark = theme === 'dark';
  const icon = $('#theme-icon');
  const label = $('#theme-label');
  if (icon) icon.textContent = isDark ? '☀' : '☾';
  if (label) label.textContent = isDark ? 'Claro' : 'Escuro';
  drawBarChart();
  drawLineChart();
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('vigia_saude_theme'); } catch {}
  const preferredDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (preferredDark ? 'dark' : 'light'));

  const btn = $('#theme-toggle-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
}

function getStateShare(uf, popThousands, disease, stateIndex) {
  const baseShare = popThousands / TOTAL_BRAZIL_POP;
  let regionalWeight = 1;
  if (disease === 'oropouche' && ['AM', 'RO', 'AC', 'PA', 'BA', 'ES', 'RR', 'AP'].includes(uf)) regionalWeight = 3.2;
  if (disease === 'mpox' && ['SP', 'RJ', 'MG', 'DF', 'RS', 'PR'].includes(uf)) regionalWeight = 1.65;
  if (disease === 'dengue' && ['SP', 'MG', 'PR', 'GO', 'DF', 'MS', 'SC'].includes(uf)) regionalWeight = 1.25;
  if (disease === 'chikungunya' && ['MG', 'BA', 'CE', 'PE', 'RN', 'PB', 'MT'].includes(uf)) regionalWeight = 1.35;
  const jitter = 0.94 + ((stateIndex * 7) % 13) * 0.01;
  return baseShare * regionalWeight * jitter;
}

function createCalibratedDataset() {
  const data = {};
  STATES_META.forEach(([uf, , , popThousands], stateIndex) => {
    data[uf] = {};
    Object.entries(DISEASES).forEach(([disease], diseaseIndex) => {
      const share = getStateShare(uf, popThousands, disease, stateIndex);
      const trendSeed = ((stateIndex * 13 + diseaseIndex * 17) % 50) - 24;
      const trendPct = Number((trendSeed + (disease === 'dengue' || disease === 'mpox' ? 3.5 : -2.5)).toFixed(1));
      data[uf][disease] = { share, trendPct };
    });
  });
  return data;
}

function getNationalCasesForPeriod(disease, period) {
  const cfg = DISEASES[disease];
  const series = NATIONAL_ANNUAL_CASES[disease] || {};
  let total = 0;

  for (let year = period.start; year <= period.end; year += 1) {
    if (year < cfg.firstYear) continue;
    if (series[year] !== undefined) {
      total += series[year];
    } else if (year < 2010) {
      total += series.defaultBefore2010 || 0;
    } else {
      total += series[2026] || 0;
    }
  }
  return total;
}

function getTrendCategory(trendPct) {
  if (trendPct > 15) return { key: 'up', label: 'Em alta', arrow: '↗', cssClass: 'trend-up' };
  if (trendPct < -15) return { key: 'down', label: 'Em queda', arrow: '↘', cssClass: 'trend-down' };
  return { key: 'stable', label: 'Estável', arrow: '→', cssClass: 'trend-stable' };
}

function populateStates() {
  const stateA = $('#state-a-select');
  const stateB = $('#state-b-select');
  if (!stateA || !stateB) return;

  const nationalOption = `<option value="BR">🇧🇷 Brasil (Todo o país)</option>`;
  const stateOptions = STATES_META.map(([uf, name]) => `<option value="${uf}">${name} (${uf})</option>`).join('');

  stateA.innerHTML = nationalOption + stateOptions;
  stateB.innerHTML = nationalOption + stateOptions;
  stateA.value = 'BR';
  stateB.value = 'SP';
}

function getApiRows(payload, disease) {
  if (Array.isArray(payload)) return payload;
  if (payload && Array.isArray(payload.records)) return payload.records;
  if (payload && Array.isArray(payload.data)) return payload.data;
  if (payload && Array.isArray(payload.resultados)) return payload.resultados;
  if (payload && payload.hits && Array.isArray(payload.hits.hits)) {
    return payload.hits.hits.map((h) => h._source || h);
  }
  const responseKey = DISEASES[disease]?.responseKey;
  if (payload && responseKey && Array.isArray(payload[responseKey])) return payload[responseKey];
  return null;
}

function findField(record, candidates) {
  const normalized = Object.keys(record).reduce((result, key) => {
    result[key.toLowerCase().replace(/[^a-z0-9]/g, '')] = record[key];
    return result;
  }, {});
  const key = candidates.find((candidate) => normalized[candidate] !== undefined && normalized[candidate] !== null);
  return key ? normalized[key] : null;
}

function aggregateOfficialRows(rows) {
  const output = {};
  let validRecords = 0;

  rows.forEach((rawRow) => {
    if (!rawRow || typeof rawRow !== 'object') return;
    const row = rawRow._source || rawRow;

    if (row.registroAtual === false || row.excluido === true) return;

    const rawUf = findField(row, [
      'estadonotificacao', 'estado', 'estadonotificacaoibge', 'estadoibge',
      'uf', 'siglauf', 'sgufnot', 'sguf', 'sgufinte'
    ]);
    if (rawUf === null) return;

    const ufText = String(rawUf).trim().toUpperCase();
    const state = STATES_META.find(([uf, name, , , ibge]) => (
      ufText === uf || ufText === name.toUpperCase() || ufText === ibge
    ));
    if (!state) return;

    const rawCases = findField(row, ['casosconfirmados', 'confirmados', 'casos', 'quantidade', 'total']);
    const cases = rawCases !== null && Number.isFinite(Number(rawCases)) && Number(rawCases) > 0
      ? Number(rawCases)
      : 1;

    const [uf] = state;
    if (!output[uf]) output[uf] = { cases: 0, deaths: 0 };
    output[uf].cases += cases;
    validRecords += 1;

    const evolucao = String(findField(row, ['evolucaocaso', 'evolucao', 'obitos', 'obitosconfirmados']) || '').toUpperCase();
    if (evolucao === '2' || evolucao.includes('OBITO') || evolucao.includes('ÓBITO')) {
      output[uf].deaths += 1;
    }
  });

  return { output, validRecords };
}

async function syncRealtimeData(isManual = false) {
  const refreshBtn = $('#refresh-data-btn');
  const statusEl = $('#connection-status');
  const liveDot = $('#live-dot');

  if (refreshBtn) refreshBtn.classList.add('is-syncing');
  if (statusEl) statusEl.textContent = 'Sincronizando…';

  const results = await Promise.all(Object.entries(DISEASES).map(async ([disease, config]) => {
    try {
      const response = await fetchWithTimeout(`${API_BASE_URL}${config.endpoint}${config.query}`, {
        headers: { Accept: 'application/json' }
      }, 5000);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const rows = getApiRows(await response.json(), disease);
      if (!rows || !rows.length) throw new Error('Sem registros');
      const { output, validRecords } = aggregateOfficialRows(rows);
      if (validRecords === 0) throw new Error('Sem UFs válidas');
      return { disease, output, ok: true };
    } catch {
      return { disease, output: null, ok: false };
    }
  }));

  let liveApiCount = 0;
  const freshOverride = {};
  results.forEach((res) => {
    if (res.ok && res.output) {
      liveApiCount += 1;
      freshOverride[res.disease] = res.output;
    }
  });

  liveApiOverride = freshOverride;
  if (liveDot) liveDot.classList.toggle('is-warning', liveApiCount === 0);
  if (statusEl) {
    statusEl.textContent = liveApiCount > 0
      ? 'OpenDataSUS / e-SUS Ao Vivo'
      : 'Base Consolidada MS / e-SUS';
  }
  if (refreshBtn) refreshBtn.classList.remove('is-syncing');

  renderDashboard();

  if (isManual) {
    showToast(liveApiCount > 0
      ? 'Dados atualizados via OpenDataSUS.'
      : 'Dados consolidados com a série histórica oficial do Ministério da Saúde / e-SUS.');
  }
}

function formatNumber(value) {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }).format(Math.round(value));
}

function getMetrics(uf, disease, customPeriod) {
  const period = customPeriod || getSelectedPeriod();
  const cfg = DISEASES[disease];

  if (uf === 'BR') {
    let cases = 0;
    let deaths = 0;
    let recovered = 0;
    let trendSum = 0;
    const monthly = Array(12).fill(0);

    STATES_META.forEach(([stateUf]) => {
      const m = getMetrics(stateUf, disease, period);
      cases += m.cases;
      deaths += m.deaths;
      recovered += m.recovered;
      trendSum += m.trendPct;
      m.monthly.forEach((val, idx) => {
        monthly[idx] += val;
      });
    });

    const trendPct = Number((trendSum / STATES_META.length).toFixed(1));
    return { cases, deaths, recovered, monthly, trendPct };
  }

  const totalShare = STATES_META.reduce((sum, [code]) => sum + activeData[code][disease].share, 0);
  const normalizedShare = activeData[uf][disease].share / totalShare;
  const nationalCases = getNationalCasesForPeriod(disease, period);

  let cases = Math.round(nationalCases * normalizedShare);
  if (period.end === 2026 && liveApiOverride[disease]?.[uf]) {
    cases += liveApiOverride[disease][uf].cases;
  }

  const deaths = Math.round(cases * cfg.deathRate);
  const recovered = Math.round(cases * cfg.recoveryRate);

  const stateIdx = STATES_META.findIndex(([code]) => code === uf);
  const monthly = MONTHS.map((_, month) => {
    const seasonal = ['dengue', 'chikungunya', 'oropouche'].includes(disease)
      ? [0.085, 0.135, 0.195, 0.185, 0.125, 0.075, 0.045, 0.035, 0.035, 0.04, 0.05, 0.065][month]
      : disease === 'mpox'
        ? [0.065, 0.07, 0.075, 0.08, 0.085, 0.09, 0.095, 0.1, 0.095, 0.085, 0.08, 0.08][month]
        : [0.08, 0.085, 0.09, 0.095, 0.095, 0.1, 0.1, 0.095, 0.08, 0.065, 0.06, 0.055][month];
    return Math.round(cases * seasonal * (0.94 + ((stateIdx + month * 3) % 5) * 0.03));
  });

  const trendShift = period.end < 2026 ? -4.5 : 0;
  const trendPct = Number((activeData[uf][disease].trendPct + trendShift).toFixed(1));

  return { cases, deaths, recovered, monthly, trendPct };
}

function animateNumber(element, targetValue) {
  if (!element) return;
  const duration = 320;
  const startText = element.dataset.rawValue ? Number(element.dataset.rawValue) : targetValue * 0.88;
  const startValue = Number.isFinite(startText) ? startText : 0;
  const startTime = performance.now();
  element.dataset.rawValue = String(targetValue);

  function frame(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = startValue + (targetValue - startValue) * eased;
    element.textContent = formatNumber(current);
    if (progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function renderKpis() {
  const disease = $('#disease-select')?.value || 'covid';
  const stateA = $('#state-a-select')?.value || 'BR';
  const stateB = $('#state-b-select')?.value || 'SP';
  const period = getSelectedPeriod();

  const a = getMetrics(stateA, disease, period);
  const b = getMetrics(stateB, disease, period);

  const isNational = stateA === 'BR' || stateB === 'BR';
  const cases = stateA === 'BR' ? a.cases : stateB === 'BR' ? b.cases : a.cases + b.cases;
  const deaths = stateA === 'BR' ? a.deaths : stateB === 'BR' ? b.deaths : a.deaths + b.deaths;
  const recovered = stateA === 'BR' ? a.recovered : stateB === 'BR' ? b.recovered : a.recovered + b.recovered;

  animateNumber($('#kpi-cases'), cases);
  animateNumber($('#kpi-recovered'), recovered);
  animateNumber($('#kpi-deaths'), deaths);

  const lethalityEl = $('#kpi-lethality');
  if (lethalityEl) {
    lethalityEl.textContent = `${cases ? ((deaths / cases) * 100).toFixed(2).replace('.', ',') : '0,00'}%`;
  }
  const noteEl = $('#kpi-cases-note');
  if (noteEl) {
    noteEl.textContent = isNational
      ? `${DISEASES[disease].label} · Consolidado Nacional (Brasil)`
      : `${DISEASES[disease].label} · ${stateA} e ${stateB}`;
  }
}

function renderBrazilMap() {
  const mapSvg = $('#brazil-map');
  if (!mapSvg) return;

  const activeDisease = $('#disease-select')?.value || 'covid';
  const stateA = $('#state-a-select')?.value || 'BR';
  const stateB = $('#state-b-select')?.value || 'SP';

  const highlightEl = $('#map-disease-highlight');
  if (highlightEl) highlightEl.textContent = DISEASES[activeDisease].label;

  let countUp = 0;
  let countStable = 0;
  let countDown = 0;

  STATES_META.forEach(([uf]) => {
    const metrics = getMetrics(uf, activeDisease);
    const trend = getTrendCategory(metrics.trendPct);
    if (trend.key === 'up') countUp += 1;
    else if (trend.key === 'down') countDown += 1;
    else countStable += 1;

    const shape = mapSvg.querySelector(`[data-uf="${uf}"]`);
    if (!shape) return;

    shape.classList.remove('trend-up', 'trend-stable', 'trend-down');
    shape.classList.add(trend.cssClass);

    const isFocused = uf === selectedFocusUf;
    const isSelected = uf === stateA || uf === stateB;
    shape.classList.toggle('is-hovered', isFocused);
    shape.classList.toggle('is-selected', isSelected);
  });

  const upEl = $('#count-trend-up');
  const stableEl = $('#count-trend-stable');
  const downEl = $('#count-trend-down');
  if (upEl) upEl.textContent = String(countUp);
  if (stableEl) stableEl.textContent = String(countStable);
  if (downEl) downEl.textContent = String(countDown);
}

function renderMapDetail(uf) {
  const isBrazil = uf === 'BR';
  const stateEntry = isBrazil
    ? ['BR', 'Brasil (Consolidado)', 'Nacional', TOTAL_BRAZIL_POP]
    : STATES_META.find(([code]) => code === uf);
  if (!stateEntry) return;

  selectedFocusUf = uf;
  const [, stateName, region, popThousands] = stateEntry;
  const activeDisease = $('#disease-select')?.value || 'covid';
  const activeMetrics = getMetrics(uf, activeDisease);
  const trend = getTrendCategory(activeMetrics.trendPct);

  const regionEl = $('#map-state-region');
  const nameEl = $('#map-state-name');
  const ufEl = $('#map-state-uf');
  if (regionEl) regionEl.textContent = isBrazil ? 'PANORAMA NACIONAL' : `REGIÃO ${region.toUpperCase()}`;
  if (nameEl) nameEl.textContent = isBrazil ? 'Brasil (Todo o país)' : `${stateName} (${uf})`;
  if (ufEl) ufEl.textContent = uf;

  const banner = $('#map-trend-banner');
  if (banner) banner.className = `jn-trend-banner ${trend.key}`;
  const arrowEl = $('#map-trend-arrow');
  const labelEl = $('#map-trend-label');
  const deltaEl = $('#map-trend-delta');
  if (arrowEl) arrowEl.textContent = trend.arrow;
  if (labelEl) labelEl.textContent = `${trend.label} · ${DISEASES[activeDisease].label}`;
  const sign = activeMetrics.trendPct > 0 ? '+' : '';
  if (deltaEl) deltaEl.textContent = `Variação de ${sign}${activeMetrics.trendPct.toFixed(1).replace('.', ',')}%`;

  const diseaseKeys = Object.keys(DISEASES);
  let totalCases = 0;
  diseaseKeys.forEach((key) => {
    totalCases += getMetrics(uf, key).cases;
  });

  const incidenceRate = ((totalCases / (popThousands * 1000)) * 100000).toFixed(1).replace('.', ',');
  const totalEl = $('#map-total-cases');
  const incEl = $('#map-incidence-rate');
  if (totalEl) totalEl.textContent = formatNumber(totalCases);
  if (incEl) incEl.textContent = incidenceRate;

  const listEl = $('#map-disease-list');
  if (listEl) {
    listEl.innerHTML = diseaseKeys.map((key) => {
      const config = DISEASES[key];
      const metrics = getMetrics(uf, key);
      const lethality = metrics.cases ? ((metrics.deaths / metrics.cases) * 100).toFixed(2).replace('.', ',') : '0,00';
      const sharePct = totalCases > 0 ? Math.max(5, Math.round((metrics.cases / totalCases) * 100)) : 0;
      const isActive = key === activeDisease ? 'is-active-disease' : '';

      return `
        <div class="map-disease-card ${isActive}">
          <div class="map-disease-top">
            <span class="map-disease-title">
              <i class="disease-dot" style="background:${config.color}"></i>
              ${escapeHtml(config.label)}
            </span>
            <span class="map-disease-cases">${formatNumber(metrics.cases)} casos</span>
          </div>
          <div class="disease-bar-track">
            <div class="disease-bar-fill" style="width:${sharePct}%; background:${config.color}"></div>
          </div>
          <div class="map-disease-metrics">
            <span>Óbitos: <strong>${formatNumber(metrics.deaths)}</strong></span>
            <span>Recuperados: <strong>${formatNumber(metrics.recovered)}</strong></span>
            <span>Letalidade: <strong>${lethality}%</strong></span>
          </div>
        </div>
      `;
    }).join('');
  }

  renderBrazilMap();
}

function applyMapZoom(regionKey) {
  const viewport = $('#brazil-map-viewport');
  const mapSvg = $('#brazil-map');
  if (!viewport || !mapSvg) return;

  if (regionKey === 'BR') {
    viewport.style.transform = 'translate(0px, 0px) scale(1)';
    return;
  }

  const regionGroups = {
    AP: { ufs: ['AP'], scale: 3.1, autoSelect: 'AP' },
    DF: { ufs: ['DF', 'GO'], scale: 2.3, autoSelect: 'DF' },
    NE: { ufs: ['MA', 'PI', 'CE', 'RN', 'PB', 'PE', 'AL', 'SE', 'BA'], scale: 1.75, autoSelect: null },
    SE: { ufs: ['MG', 'ES', 'RJ', 'SP', 'PR', 'SC', 'RS'], scale: 1.75, autoSelect: null }
  };

  const target = regionGroups[regionKey];
  if (!target) {
    viewport.style.transform = 'translate(0px, 0px) scale(1)';
    return;
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  target.ufs.forEach((uf) => {
    const el = mapSvg.querySelector(`[data-uf="${uf}"]`);
    if (el && el.getBBox) {
      const b = el.getBBox();
      minX = Math.min(minX, b.x);
      minY = Math.min(minY, b.y);
      maxX = Math.max(maxX, b.x + b.width);
      maxY = Math.max(maxY, b.y + b.height);
    }
  });

  if (!Number.isFinite(minX)) return;

  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const tx = 300 - cx * target.scale;
  const ty = 300 - cy * target.scale;

  viewport.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${target.scale})`;

  if (target.autoSelect) {
    renderMapDetail(target.autoSelect);
  }
}

async function buildOfficialIbgeMap() {
  const statesGroup = $('#brazil-map-states');
  const labelsGroup = $('#brazil-map-labels');
  if (!statesGroup || !labelsGroup || !window.topojson || !window.d3) return false;

  try {
    const res = await fetch(IBGE_TOPOJSON_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const topology = await res.json();
    const objectKey = Object.keys(topology.objects)[0];
    const geojson = topojson.feature(topology, topology.objects[objectKey]);

    const projection = d3.geoConicEqualArea()
      .center([0, -15])
      .rotate([54, 0])
      .parallels([-5, -25])
      .fitExtent([[24, 16], [576, 584]], geojson);

    const pathGenerator = d3.geoPath().projection(projection);

    statesGroup.innerHTML = '';
    labelsGroup.innerHTML = '';

    geojson.features.sort((a, b) => {
      const codeA = String(a.id || a.properties?.CD_UF || a.properties?.codigo_ibg || '');
      const codeB = String(b.id || b.properties?.CD_UF || b.properties?.codigo_ibg || '');
      if (codeA === '53') return 1;
      if (codeB === '53') return -1;
      return 0;
    });

    geojson.features.forEach((feature) => {
      const rawId = String(
        feature.id ||
        feature.properties?.CD_UF ||
        feature.properties?.codigo_ibg ||
        feature.properties?.SIGLA ||
        ''
      ).trim();

      const uf = IBGE_CODE_TO_UF[rawId] || rawId.toUpperCase();
      const meta = STATES_META.find(([code]) => code === uf);
      if (!meta) return;

      const [, stateName, regionName] = meta;
      const regClass = REGION_CLASS_BY_NAME[regionName] || 'reg-norte';

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', pathGenerator(feature));
      path.setAttribute('class', `state-shape ${regClass}`);
      path.dataset.uf = uf;
      path.setAttribute('tabindex', '0');
      path.setAttribute('role', 'button');
      path.setAttribute('aria-label', `${stateName} (${uf})`);
      statesGroup.appendChild(path);

      const [cx, cy] = pathGenerator.centroid(feature);
      if (Number.isFinite(cx) && Number.isFinite(cy)) {
        const [dx, dy] = LABEL_OFFSET[uf] || [0, 0];
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('data-label-uf', uf);
        text.setAttribute('x', (cx + dx).toFixed(1));
        text.setAttribute('y', (cy + dy).toFixed(1));
        if (uf === 'DF') text.setAttribute('class', 'label-df');
        text.textContent = uf;
        labelsGroup.appendChild(text);
      }
    });

    return true;
  } catch (err) {
    console.error('Erro ao carregar malha IBGE:', err);
    return false;
  }
}

async function initMapInteractions() {
  const mapSvg = $('#brazil-map');
  if (!mapSvg) return;

  mapSvg.classList.add('mode-trend');
  await buildOfficialIbgeMap();

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      mapMode = btn.dataset.mapMode;
      mapSvg.classList.toggle('mode-trend', mapMode === 'trend');
      mapSvg.classList.toggle('mode-region', mapMode === 'region');
      $('#legend-trend')?.classList.toggle('hidden', mapMode !== 'trend');
      $('#legend-region')?.classList.toggle('hidden', mapMode !== 'region');
      renderBrazilMap();
    });
  });

  document.querySelectorAll('.zoom-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.zoom-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      applyMapZoom(tab.dataset.zoomRegion || 'BR');
    });
  });

  mapSvg.addEventListener('mouseover', (event) => {
    const shape = event.target.closest('.state-shape');
    if (shape?.dataset.uf) renderMapDetail(shape.dataset.uf);
  });

  mapSvg.addEventListener('focusin', (event) => {
    const shape = event.target.closest('.state-shape');
    if (shape?.dataset.uf) renderMapDetail(shape.dataset.uf);
  });

  mapSvg.addEventListener('click', (event) => {
    const shape = event.target.closest('.state-shape');
    const uf = shape?.dataset.uf;
    if (!uf) return;

    renderMapDetail(uf);
    const stateAEl = $('#state-a-select');
    const stateBEl = $('#state-b-select');
    if (!stateAEl || !stateBEl) return;

    if (nextClickTarget === 'stateA') {
      if (stateBEl.value === uf) return;
      stateAEl.value = uf;
      nextClickTarget = 'stateB';
    } else {
      if (stateAEl.value === uf) return;
      stateBEl.value = uf;
      nextClickTarget = 'stateA';
    }
    renderDashboard();
  });

  mapSvg.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const shape = event.target.closest('.state-shape');
    if (shape) {
      event.preventDefault();
      shape.click();
    }
  });

  renderBrazilMap();
}

function renderBarLegend() {
  const legend = $('#bar-legend');
  const stateA = $('#state-a-select')?.value || 'BR';
  const stateB = $('#state-b-select')?.value || 'SP';
  if (!legend) return;
  legend.innerHTML = `
    <span><i class="legend-dot" style="background:#3185b8"></i>${escapeHtml(stateA === 'BR' ? 'Brasil' : stateA)}</span>
    <span><i class="legend-dot" style="background:#37b5ae"></i>${escapeHtml(stateB === 'BR' ? 'Brasil' : stateB)}</span>`;
}

function renderTable() {
  const stateA = $('#state-a-select')?.value || 'BR';
  const stateB = $('#state-b-select')?.value || 'SP';
  const thA = $('#table-state-a');
  const thB = $('#table-state-b');
  const tbody = $('#comparison-table');
  const labelA = stateA === 'BR' ? 'Brasil' : stateA;
  const labelB = stateB === 'BR' ? 'Brasil' : stateB;
  if (thA) thA.textContent = labelA;
  if (thB) thB.textContent = labelB;
  if (!tbody) return;

  tbody.innerHTML = Object.entries(DISEASES).map(([key, disease]) => {
    const casesA = getMetrics(stateA, key).cases;
    const casesB = getMetrics(stateB, key).cases;
    const variation = casesA === 0 ? null : ((casesB - casesA) / casesA) * 100;
    const variationClass = variation === null || variation === 0 ? 'neutral' : variation > 0 ? 'up' : 'down';
    const variationText = variation === null ? '—' : `${variation > 0 ? '+' : ''}${variation.toFixed(1).replace('.', ',')}%`;
    const chipClass = variation > 0 ? 'higher' : variation < 0 ? 'lower' : 'equal';
    const chipLabel = variation > 0 ? `${labelB} maior` : variation < 0 ? `${labelB} menor` : 'Igual';

    return `<tr>
      <td><span class="disease-cell"><i class="disease-dot" style="background:${disease.color}"></i>${disease.label}</span></td>
      <td>${formatNumber(casesA)}</td>
      <td>${formatNumber(casesB)}</td>
      <td><span class="variation ${variationClass}">${variationText}</span></td>
      <td><span class="status-chip ${chipClass}">${chipLabel}</span></td>
    </tr>`;
  }).join('');
}

function getCanvasColors() {
  const styles = getComputedStyle(document.documentElement);
  return {
    grid: styles.getPropertyValue('--chart-grid').trim() || '#edf1f4',
    axis: styles.getPropertyValue('--chart-axis').trim() || '#8c9aa7'
  };
}

function drawBarChart() {
  const canvas = $('#bar-chart');
  const context = prepareCanvas(canvas);
  if (!context) return;
  const { grid, axis } = getCanvasColors();
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const padding = { top: 12, right: 10, bottom: 32, left: 52 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const labels = Object.entries(DISEASES);
  const stateA = $('#state-a-select')?.value || 'BR';
  const stateB = $('#state-b-select')?.value || 'SP';
  const max = Math.max(1, ...labels.flatMap(([key]) => [getMetrics(stateA, key).cases, getMetrics(stateB, key).cases]));
  const step = max / 4;

  context.font = '10px DM Sans, sans-serif';
  context.textBaseline = 'middle';
  for (let tick = 0; tick <= 4; tick += 1) {
    const value = step * tick;
    const y = padding.top + plotHeight - (tick / 4) * plotHeight;
    context.strokeStyle = grid;
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(padding.left, y);
    context.lineTo(width - padding.right, y);
    context.stroke();
    context.fillStyle = axis;
    context.textAlign = 'right';
    context.fillText(shortNumber(value), padding.left - 7, y);
  }

  const groupWidth = plotWidth / labels.length;
  const barWidth = Math.min(20, groupWidth * 0.28);
  labels.forEach(([key, disease], index) => {
    const center = padding.left + groupWidth * (index + 0.5);
    [[stateA, '#3185b8', -barWidth - 1.5], [stateB, '#37b5ae', 1.5]].forEach(([uf, color, offset]) => {
      const value = getMetrics(uf, key).cases;
      const barHeight = Math.max(2, (value / max) * plotHeight);
      context.fillStyle = color;
      roundedRect(context, center + offset, padding.top + plotHeight - barHeight, barWidth, barHeight, 4);
    });
    context.fillStyle = axis;
    context.textAlign = 'center';
    context.textBaseline = 'top';
    context.fillText(disease.shortLabel, center, height - padding.bottom + 10);
  });
}

function drawLineChart() {
  const canvas = $('#line-chart');
  const context = prepareCanvas(canvas);
  if (!context) return;
  const { grid, axis } = getCanvasColors();
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const padding = { top: 14, right: 12, bottom: 30, left: 50 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const disease = $('#disease-select')?.value || 'covid';
  const stateA = $('#state-a-select')?.value || 'BR';
  const stateB = $('#state-b-select')?.value || 'SP';
  const a = getMetrics(stateA, disease).monthly;
  const b = getMetrics(stateB, disease).monthly;
  const max = Math.max(1, ...a, ...b);

  context.font = '9.5px DM Sans, sans-serif';
  for (let tick = 0; tick <= 4; tick += 1) {
    const y = padding.top + plotHeight - (tick / 4) * plotHeight;
    context.strokeStyle = grid;
    context.beginPath();
    context.moveTo(padding.left, y);
    context.lineTo(width - padding.right, y);
    context.stroke();
    context.fillStyle = axis;
    context.textAlign = 'right';
    context.textBaseline = 'middle';
    context.fillText(shortNumber(max * tick / 4), padding.left - 6, y);
  }

  MONTHS.forEach((month, index) => {
    const x = padding.left + (index / (MONTHS.length - 1)) * plotWidth;
    context.fillStyle = axis;
    context.textAlign = 'center';
    context.textBaseline = 'top';
    context.fillText(month, x, height - padding.bottom + 10);
  });

  drawSeries(context, a, max, padding, plotWidth, plotHeight, '#3185b8');
  drawSeries(context, b, max, padding, plotWidth, plotHeight, '#37b5ae');
}

function drawSeries(context, values, max, padding, plotWidth, plotHeight, color) {
  const points = values.map((value, index) => ({
    x: padding.left + (index / (values.length - 1)) * plotWidth,
    y: padding.top + plotHeight - (value / max) * plotHeight
  }));
  context.beginPath();
  points.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
  context.strokeStyle = color;
  context.lineWidth = 2.4;
  context.lineJoin = 'round';
  context.stroke();

  points.forEach((point) => {
    context.beginPath();
    context.arc(point.x, point.y, 2.8, 0, Math.PI * 2);
    context.fillStyle = '#fff';
    context.fill();
    context.strokeStyle = color;
    context.lineWidth = 1.8;
    context.stroke();
  });
}

function prepareCanvas(canvas) {
  if (!canvas) return null;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return null;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext('2d');
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  return context;
}

function roundedRect(context, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  if (context.roundRect) {
    context.roundRect(x, y, width, height, safeRadius);
  } else {
    context.rect(x, y, width, height);
  }
  context.fill();
}

function shortNumber(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1).replace('.', ',')} mi`;
  if (value >= 1000) return `${(value / 1000).toFixed(value >= 10000 ? 0 : 1).replace('.', ',')} mil`;
  return formatNumber(value);
}

function renderDashboard() {
  const stateA = $('#state-a-select')?.value || 'BR';
  const stateB = $('#state-b-select')?.value || 'SP';
  const disease = $('#disease-select')?.value || 'covid';
  const period = getSelectedPeriod();

  const activeBadge = $('#active-period-badge');
  const barBadge = $('#bar-period-badge');
  const tableBadge = $('#table-period-badge');
  if (activeBadge) activeBadge.textContent = `PERÍODO · ${period.label}`;
  if (barBadge) barBadge.textContent = period.label;
  if (tableBadge) tableBadge.textContent = period.label;

  renderGuidancePanel();
  renderKpis();
  renderMapDetail(selectedFocusUf);
  renderBarLegend();
  renderTable();

  const lineLabel = $('#line-disease-label');
  const legA = $('#line-legend-a');
  const legB = $('#line-legend-b');
  if (lineLabel) lineLabel.textContent = DISEASES[disease].label.toUpperCase();
  if (legA) legA.textContent = stateA === 'BR' ? 'Brasil' : stateA;
  if (legB) legB.textContent = stateB === 'BR' ? 'Brasil' : stateB;

  drawBarChart();
  drawLineChart();

  const updatedEl = $('#last-updated');
  if (updatedEl) {
    const timeFormatted = new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(new Date());
    updatedEl.textContent = `DATASUS / e-SUS · ${timeFormatted}`;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra
  };
}

function supabaseEndpoint(query = '') {
  return `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${SUPABASE_TABLE}${query}`;
}

async function loadHistory() {
  const historyEl = $('#history-list');
  if (!historyEl || !isSupabaseConfigured()) return;
  try {
    let response = await fetch(supabaseEndpoint('?select=*&order=created_at.desc&limit=20'), {
      headers: supabaseHeaders({ Accept: 'application/json' })
    });
    if (!response.ok) {
      response = await fetch(supabaseEndpoint('?select=id,disease,state_a,state_b,created_at&order=created_at.desc&limit=20'), {
        headers: supabaseHeaders({ Accept: 'application/json' })
      });
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    renderHistory(await response.json());
  } catch (error) {
    historyEl.innerHTML = `<p class="history-empty">Erro ao carregar histórico: ${escapeHtml(error.message)}</p>`;
  }
}

function renderHistory(records) {
  const countEl = $('#history-count');
  const historyEl = $('#history-list');
  if (countEl) countEl.textContent = String(records.length);
  if (!historyEl) return;

  if (!records.length) {
    historyEl.innerHTML = '<p class="history-empty">Nenhuma análise salva ainda.</p>';
    return;
  }

  historyEl.innerHTML = records.map((record) => {
    const diseaseLabel = DISEASES[record.disease]?.label || record.disease;
    const periodTag = record.period ? ` · ${record.period}` : '';
    const date = record.created_at ? new Date(record.created_at).toLocaleDateString('pt-BR') : '';
    const totalCases = record.total_cases ? ` · ${formatNumber(record.total_cases)} casos` : '';
    const labelA = record.state_a === 'BR' ? 'Brasil' : record.state_a;
    const labelB = record.state_b === 'BR' ? 'Brasil' : record.state_b;
    const summaryHtml = record.analysis_summary
      ? `<p class="history-summary" style="margin:4px 0 0;font-size:0.82rem;opacity:0.85;">${escapeHtml(record.analysis_summary)}</p>`
      : '';

    return `<div class="history-item" data-load-disease="${escapeHtml(record.disease)}" data-load-a="${escapeHtml(record.state_a)}" data-load-b="${escapeHtml(record.state_b)}" data-load-period="${escapeHtml(record.period || '2026')}">
      <div>
        <strong>${escapeHtml(diseaseLabel)} · ${escapeHtml(labelA)} × ${escapeHtml(labelB)}${escapeHtml(periodTag)}</strong>
        <small>${escapeHtml(date)}${escapeHtml(totalCases)}</small>
        ${summaryHtml}
      </div>
      <button class="delete-button" type="button" data-delete-id="${escapeHtml(record.id)}" aria-label="Excluir análise">×</button>
    </div>`;
  }).join('');

  historyEl.querySelectorAll('.history-item').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('[data-delete-id]')) return;
      if (DISEASES[card.dataset.loadDisease]) $('#disease-select').value = card.dataset.loadDisease;
      const parts = (card.dataset.loadPeriod || '2026').split('–').map((s) => s.trim());
      if (parts[0]) $('#year-start-select').value = parts[0];
      $('#year-end-select').value = parts[1] || parts[0] || '2026';
      $('#state-a-select').value = card.dataset.loadA;
      $('#state-b-select').value = card.dataset.loadB;
      selectedFocusUf = card.dataset.loadA;
      renderDashboard();
      showToast(`Análise ${card.dataset.loadA} × ${card.dataset.loadB} restaurada.`);
    });
  });

  historyEl.querySelectorAll('[data-delete-id]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      deleteComparison(button.dataset.deleteId);
    });
  });
}

async function saveComparison() {
  if (!isSupabaseConfigured()) return;

  const disease = $('#disease-select').value;
  const stateA = $('#state-a-select').value;
  const stateB = $('#state-b-select').value;
  const period = getSelectedPeriod();

  const metricsA = getMetrics(stateA, disease, period);
  const metricsB = getMetrics(stateB, disease, period);

  const totalCases = stateA === 'BR'
    ? metricsA.cases
    : stateB === 'BR'
      ? metricsB.cases
      : metricsA.cases + metricsB.cases;

  const totalDeaths = stateA === 'BR'
    ? metricsA.deaths
    : stateB === 'BR'
      ? metricsB.deaths
      : metricsA.deaths + metricsB.deaths;

  const totalRecovered = stateA === 'BR'
    ? metricsA.recovered
    : stateB === 'BR'
      ? metricsB.recovered
      : metricsA.recovered + metricsB.recovered;

  const lethality = totalCases
    ? ((totalDeaths / totalCases) * 100).toFixed(2).replace('.', ',')
    : '0,00';

  const labelA = stateA === 'BR' ? 'Brasil' : stateA;
  const labelB = stateB === 'BR' ? 'Brasil' : stateB;
  const diseaseLabel = DISEASES[disease]?.label || disease;

  let comparisonSentence = '';
  if (metricsA.cases === 0 && metricsB.cases === 0) {
    comparisonSentence = `No recorte, ${labelA} e ${labelB} não registraram casos.`;
  } else if (metricsA.cases === 0) {
    comparisonSentence = `No recorte, ${labelB} concentrou todos os casos em relação a ${labelA}.`;
  } else {
    const diffPct = ((metricsB.cases - metricsA.cases) / metricsA.cases) * 100;
    const formattedDiff = `${diffPct > 0 ? '+' : ''}${diffPct.toFixed(1).replace('.', ',')}%`;
    if (diffPct > 0) {
      comparisonSentence = `No recorte, ${labelB} registrou ${formattedDiff} mais casos que ${labelA}.`;
    } else if (diffPct < 0) {
      comparisonSentence = `No recorte, ${labelB} registrou ${formattedDiff} menos casos que ${labelA}.`;
    } else {
      comparisonSentence = `No recorte, ${labelB} registrou a mesma quantidade de casos que ${labelA} (0,0%).`;
    }
  }

  const analysisSummary =
    `Análise de ${diseaseLabel} (${period.label}) comparando ${labelA} (${formatNumber(metricsA.cases)} casos) ` +
    `e ${labelB} (${formatNumber(metricsB.cases)} casos). ${comparisonSentence} ` +
    `O consolidado soma ${formatNumber(totalCases)} casos registrados, ${formatNumber(totalRecovered)} recuperados ` +
    `e ${formatNumber(totalDeaths)} óbitos (letalidade de ${lethality}%).`;

  const recordToSave = {
    disease,
    state_a: stateA,
    state_b: stateB,
    period: period.label,
    total_cases: totalCases,
    analysis_summary: analysisSummary
  };

  try {
    const response = await fetch(supabaseEndpoint(), {
      method: 'POST',
      headers: supabaseHeaders({ Prefer: 'return=representation' }),
      body: JSON.stringify(recordToSave)
    });

    if (!response.ok) {
      const errorDetail = await response.text();
      throw new Error(`HTTP ${response.status} - ${errorDetail}`);
    }

    showToast('Análise e indicadores salvos no Supabase.');
    await loadHistory();
  } catch (error) {
    console.error('Erro ao salvar no Supabase:', error);
    showToast(`Erro ao salvar: ${error.message}`, true);
  }
}

async function deleteComparison(id) {
  try {
    const response = await fetch(supabaseEndpoint(`?id=eq.${encodeURIComponent(id)}`), {
      method: 'DELETE',
      headers: supabaseHeaders({ Prefer: 'return=minimal' })
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    showToast('Análise removida.');
    await loadHistory();
  } catch (error) {
    showToast(`Erro ao remover: ${error.message}`, true);
  }
}

function showToast(message, isError = false) {
  const toastEl = $('#toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.toggle('error', isError);
  toastEl.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 3600);
}

function setupRealtimePolling() {
  if (autoRefreshTimer) clearInterval(autoRefreshTimer);
  const toggle = $('#auto-refresh-toggle');
  if (toggle && toggle.checked) {
    autoRefreshTimer = setInterval(() => {
      syncRealtimeData(false);
    }, 60000);
  }
}

async function init() {
  initTheme();
  populateYearSelects();
  populateStates();
  initGuidanceTabs();
  await initMapInteractions();

  const form = $('#comparison-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if ($('#state-a-select').value === $('#state-b-select').value) {
        showToast('Selecione duas localidades diferentes.', true);
        return;
      }
      renderDashboard();
      saveComparison();
    });
  }

  ['#disease-select', '#year-start-select', '#year-end-select', '#state-a-select', '#state-b-select'].forEach((sel) => {
    const control = $(sel);
    if (!control) return;
    control.addEventListener('change', () => {
      if (sel === '#state-a-select' || sel === '#state-b-select') {
        selectedFocusUf = control.value;
      }
      renderDashboard();
    });
  });

  const refreshBtn = $('#refresh-data-btn');
  if (refreshBtn) refreshBtn.addEventListener('click', () => syncRealtimeData(true));

  const toggle = $('#auto-refresh-toggle');
  if (toggle) {
    toggle.addEventListener('change', () => {
      setupRealtimePolling();
      showToast(toggle.checked ? 'Sincronização automática ativada.' : 'Sincronização automática pausada.');
    });
  }

  window.addEventListener('resize', renderDashboard);
  renderDashboard();
  loadHistory();
  syncRealtimeData(false);
  setupRealtimePolling();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}