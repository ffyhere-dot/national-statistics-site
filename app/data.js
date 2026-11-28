// China in Numbers — the data behind the site.
//
// Every figure is from an official source for 2024 (or the year stated), all
// of them listed on the Sources page: the National Bureau of Statistics'
// Statistical Communiqué on the 2024 National Economic and Social Development
// (28 Feb 2025) and Statistical Yearbook 2025, the General Administration of
// Customs, and the World Bank's WITS trade data. Figures cover mainland China
// only (excluding Hong Kong, Macao and Taiwan, and foreign residents).
// Money is yuan unless a $ sign says otherwise; the 2024 average rate used
// for conversions is 7.12 yuan per US dollar.

export const META = {
  country: 'China',
  edition: '2024 edition',
  updated: 'Data as published in 2025 for the year 2024',
  fxRate: 7.12, // yuan per US dollar, 2024 average
};

export const HEADLINE = {
  populationMillion: 1408.28, // year-end 2024, down 1.39m on 2023
  populationChangeMillion: -1.39,
  gdpTrillionYuan: 134.91, // 134,908.4 billion yuan
  gdpGrowthReal: 5.0, // percent, constant prices
  gdpPerCapitaYuan: 95749,
  gdpPerCapitaUsd: 13400, // about, at the 2024 average rate
  areaSqKm: 9.6, // million sq km
  provinces: 31, // provincial-level divisions on the mainland
  urbanisation: 67.0, // percent of population in urban areas
  lifeExpectancy: 79, // years
  exportsBillionUsd: 3577.2, // goods, +5.9% on 2023
  importsBillionUsd: 2585.1, // goods, +1.1% on 2023
  tradeSurplusBillionUsd: 992.2,
  disposableIncomeYuan: 41314, // per capita, +5.3% nominal
  rdTrillionYuan: 3.61, // +8.3%, 2.68% of GDP
};

// GDP, trillion yuan at current prices, with real growth (constant prices).
// Source: NBS, China Statistical Yearbook 2025.
export const GDP_SERIES = [
  { year: 2015, gdp: 68.89, growth: 7.0 },
  { year: 2016, gdp: 74.64, growth: 6.8 },
  { year: 2017, gdp: 83.2, growth: 6.9 },
  { year: 2018, gdp: 91.93, growth: 6.7 },
  { year: 2019, gdp: 98.65, growth: 6.0 },
  { year: 2020, gdp: 101.36, growth: 2.2 },
  { year: 2021, gdp: 114.92, growth: 8.4 },
  { year: 2022, gdp: 120.47, growth: 3.0 },
  { year: 2023, gdp: 129.43, growth: 5.2 },
  { year: 2024, gdp: 134.91, growth: 5.0 },
];

// GDP by sector, 2024, trillion yuan. Source: NBS Statistical Yearbook 2025.
export const SECTORS = [
  { name: 'Primary · agriculture', value: 9.14, share: 6.8 },
  { name: 'Secondary · manufacturing', value: 49.21, share: 36.5 },
  { name: 'Tertiary · services', value: 76.56, share: 56.7 },
];

// Industry and livelihood, 2024. Source: NBS Statistical Communiqué 2024.
export const INDUSTRY = [
  { label: 'Industrial value added (enterprises above designated size)', value: '+5.8%' },
  { label: 'Equipment manufacturing', value: '+7.7%' },
  { label: 'High-tech manufacturing', value: '+8.9%' },
  { label: 'New-energy vehicle output', value: '+38.7%' },
  { label: 'Integrated circuit output', value: '+22.2%' },
  { label: 'Industrial robot output', value: '+14.2%' },
  { label: 'Urban surveyed unemployment rate (annual average)', value: '5.1%' },
  { label: 'Retail sales of consumer goods', value: '¥48.79 trillion (+3.5%)' },
  { label: 'Per capita consumption expenditure', value: '¥28,227 (+5.3%)' },
  { label: 'Services share of consumption expenditure', value: '46.1%' },
];

// Population, millions at year-end. Source: NBS.
export const POPULATION_SERIES = [
  { year: 2015, pop: 1374.62 },
  { year: 2016, pop: 1382.71 },
  { year: 2017, pop: 1390.08 },
  { year: 2018, pop: 1395.38 },
  { year: 2019, pop: 1400.05 },
  { year: 2020, pop: 1411.78 },
  { year: 2021, pop: 1412.6 },
  { year: 2022, pop: 1411.75 },
  { year: 2023, pop: 1409.67 },
  { year: 2024, pop: 1408.28 },
];

// Age structure, year-end 2024, millions. Source: NBS / CEIC (NBS data).
export const AGE_GROUPS = [
  { band: '0–14 years', value: 222.4, share: 15.8 },
  { band: '15–59 years', value: 875.6, share: 62.2 },
  { band: '60 years and over', value: 310.3, share: 22.0 },
];
export const AGE_EXTRA = {
  aged65Million: 220.2, // 15.6% of the population
  birthsMillion: 9.54, // 2024, up from 9.02m in 2023
  deathsMillion: 10.93,
  birthRatePerThousand: 6.77,
  naturalGrowthPerThousand: -0.99, // third straight year of decline
};

// Largest cities by permanent resident population, 2024, millions.
// Full administrative area of each city, from each city's 2024 statistical
// communiqué. 18 cities in China have more than 10 million residents.
export const CITIES = [
  { city: 'Chongqing', chinese: '重庆', pop: 31.9, note: 'Municipality; largest by administrative area' },
  { city: 'Shanghai', chinese: '上海', pop: 24.87, note: 'Municipality; largest urban area' },
  { city: 'Beijing', chinese: '北京', pop: 21.83, note: 'Capital; municipality' },
  { city: 'Chengdu', chinese: '成都', pop: 21.47, note: 'Sichuan' },
  { city: 'Guangzhou', chinese: '广州', pop: 18.98, note: 'Guangdong' },
  { city: 'Shenzhen', chinese: '深圳', pop: 17.99, note: 'Guangdong' },
  { city: 'Wuhan', chinese: '武汉', pop: 13.74, note: 'Hubei' },
  { city: 'Tianjin', chinese: '天津', pop: 13.64, note: 'Municipality' },
];

// Foreign trade in goods, 2024, billion US dollars. Source: GACC / WITS.
export const TRADE = {
  exports: 3577.2, // +5.9%
  imports: 2585.1, // +1.1%
  total: 6162.3, // +3.8%
  surplus: 992.2,
  exportsGrowth: 5.9,
  importsGrowth: 1.1,
};

// Top provinces by goods exports, 2024, billion US dollars. Source: GACC via Statista.
export const EXPORT_PROVINCES = [
  { province: 'Guangdong', chinese: '广东', value: 885.8 },
  { province: 'Jiangsu', chinese: '江苏', value: 542.6 },
  { province: 'Zhejiang', chinese: '浙江', value: 529.0 },
];

// Bilateral goods trade, 2024, trillion yuan. Source: GACC.
export const TRADE_PARTNERS = [
  { partner: 'European Union', value: 5.59, growth: 1.6 },
  { partner: 'United States', value: 4.9, growth: 4.9 },
];

// Top 10 provinces by GDP, 2024, billion yuan. Source: NBS / provincial
// statistical communiqués. Shares are of national GDP (¥134,908.4bn).
export const PROVINCES = [
  { name: 'Guangdong', chinese: '广东', gdp: 14163.4, share: 10.5, region: 'East' },
  { name: 'Jiangsu', chinese: '江苏', gdp: 13700.8, share: 10.16, region: 'East' },
  { name: 'Shandong', chinese: '山东', gdp: 9856.6, share: 7.31, region: 'East' },
  { name: 'Zhejiang', chinese: '浙江', gdp: 9013.1, share: 6.68, region: 'East' },
  { name: 'Sichuan', chinese: '四川', gdp: 6469.7, share: 4.8, region: 'West' },
  { name: 'Henan', chinese: '河南', gdp: 6359.0, share: 4.71, region: 'Central' },
  { name: 'Hubei', chinese: '湖北', gdp: 6001.3, share: 4.45, region: 'Central' },
  { name: 'Fujian', chinese: '福建', gdp: 5776.1, share: 4.28, region: 'East' },
  { name: 'Shanghai', chinese: '上海', gdp: 5392.7, share: 4.0, region: 'East' },
  { name: 'Hunan', chinese: '湖南', gdp: 5323.1, share: 3.95, region: 'Central' },
];

export const SOURCES = [
  {
    name: 'National Bureau of Statistics of China — Statistical Communiqué on the 2024 National Economic and Social Development',
    date: '28 February 2025',
    covers: 'GDP, population, births and deaths, income, retail sales, R&D, unemployment',
    url: 'stats.gov.cn',
  },
  {
    name: 'National Bureau of Statistics of China — China Statistical Yearbook 2025',
    date: '2025',
    covers: 'GDP series 2015–2024, GDP by sector, population series',
    url: 'stats.gov.cn',
  },
  {
    name: 'General Administration of Customs of China (GACC)',
    date: 'January 2025',
    covers: 'Exports, imports and trade balance 2024; trade by partner and by province',
    url: 'english.customs.gov.cn',
  },
  {
    name: 'World Bank — World Integrated Trade Solution (WITS), China country snapshot 2024',
    date: '2025',
    covers: 'Exports US$3,576.5bn, imports US$2,585.1bn, trade balance US$991.4bn',
    url: 'wits.worldbank.org',
  },
  {
    name: 'City statistical communiqués, 2024 (Chongqing, Shanghai, Beijing, Chengdu, Guangzhou, Shenzhen, Wuhan, Tianjin)',
    date: 'March–April 2025',
    covers: 'Permanent resident population of each city at year-end 2024',
    url: 'Each city statistics bureau',
  },
];
