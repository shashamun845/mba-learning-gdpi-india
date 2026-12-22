import type { Source } from "@/lib/types";

/** National-level content. Each block carries its own sources and the date it was checked. */

export const SOURCES = {
  cabinet: { label: "Union Cabinet list, nagarik.co.in (as on 30 Nov 2026)", url: "https://nagarik.co.in/union-cabinet/" },
  india2027: { label: "2027 in India, Wikipedia", url: "https://en.wikipedia.org/wiki/2027_in_India" },
  india2026: { label: "2026 in India, Wikipedia", url: "https://en.wikipedia.org/wiki/2026_in_India" },
  officeHolders: { label: "Office-holders in the Government of India, Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_office-holders_in_the_Government_of_India" },
  pibDelim: { label: "PIB explainer on the three Acts (12 Dec 2026)", url: "https://www.pib.gov.in/PressNoteDetails.aspx?id=161045&NoteId=161045&ModuleId=3&reg=3&lang=1" },
  nextLS: { label: "Next Indian general election, Wikipedia", url: "https://en.wikipedia.org/wiki/Next_Indian_general_election" },
  parties: { label: "Party seats, nagarik.co.in (14 Dec 2026)", url: "https://nagarik.co.in/parties/" },
  eci: { label: "Election Commission of India, results portal", url: "https://results.eci.gov.in/" },
  gdp: { label: "MoSPI press note, Q2 2026-27 GDP (30 Nov 2026)", url: "https://www.mospi.gov.in/" },
  rbi: { label: "RBI Monetary Policy Committee, December 2026", url: "https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64220" },
  imf: { label: "GDP by country 2026 (IMF), Worldometer", url: "https://www.worldometers.info/gdp/gdp-by-country/" },
  budget: { label: "Union Budget 2026-27 analysis, PRS", url: "https://prsindia.org/budgets/parliament/union-budget-2026-27-analysis" },
  plfs: { label: "PLFS November 2026, Angel One summary", url: "https://www.angelone.in/news/economy/india-s-unemployment-rate-falls-to-4-7-in-november-2026" },
  trade: { label: "India trade wrap 2026, Business Standard", url: "https://www.business-standard.com/economy/news/india-trade-wrap-2026-record-exports-rising-imports-and-tariff-changes-126121900405_1.html" },
  exports: { label: "India's exports FY 2025-26, Officers Pulse", url: "https://officerspulse.com/2026/09/16/indias-exports-fy-2025-26/" },
  hdr: { label: "Human Development Report 2026, Insights on India summary", url: "https://www.insightsonindia.com/2026/12/02/the-human-development-report-hdr-2026/" },
  hdiStates: { label: "States by HDI (2023), Wikipedia", url: "https://en.wikipedia.org/wiki/List_of_Indian_states_and_union_territories_by_Human_Development_Index" },
  monsoon: { label: "Monsoon 2026 report card, Down To Earth", url: "https://www.downtoearth.org.in/climate-change/monsoon-2026-report-card-rainfall-12-less-than-normal-across-india-with-60-less-rain-in-meghalaya-and-24-less-in-the-south" },
  disasters: { label: "Natural disasters of 2026, Business Standard", url: "https://www.business-standard.com/world-news/natural-disasters-of-2026-a-year-of-earthquakes-floods-and-cyclones-126122000583_1.html" },
  polls2027: { label: "Which states vote in 2027", url: "https://uttarpradeshelection.in/articles/which-state-has-election-in-2027" },
  sports: { label: "2026 in Indian sports, Wikipedia", url: "https://en.wikipedia.org/wiki/2026_in_Indian_sports" },
  asiad: { label: "Asian Games 2026 wrap, Outlook India", url: "https://www.outlookindia.com/sports/others/india-asian-games-2026-wrap-total-medals-final-position-missed-chances-highlights-new-success" },
  december: { label: "December 2026 current affairs, Blackbook", url: "https://blackbook.co.in/current-affairs/december-2026" },
  november: { label: "November 2026 current affairs, Blackbook", url: "https://blackbook.co.in/current-affairs/november-2026" },
  cricket2027: { label: "India's 2027 cricket schedule, NewsBytes", url: "https://www.newsbytesapp.com/news/sports/india-s-schedule-in-men-s-cricket-for-2027-calendar-year/story" },
  kumbh: { label: "Nashik Kumbh dates", url: "https://kumbhguidenashik.in/dates-and-schedule" },
  bypolls: { label: "By-election results, newsonair (9 Oct 2026)", url: "https://newsonair.gov.in/bjp-wins-bypolls-in-bengal-assam-tvk-sweeps-two-seats-in-tamil-nadu-ainrc-retains-puducherry-seat/" },
} satisfies Record<string, Source>;

export const HEADLINE_STATS = [
  { label: "GDP, nominal", value: "$4.06 tn", note: "6th largest economy (IMF, 2026)" },
  { label: "Real growth", value: "7.9%", note: "July to September 2026" },
  { label: "Retail inflation", value: "6.17%", note: "November 2026, above RBI's 6% limit" },
  { label: "Repo rate", value: "6.00%", note: "raised 0.5 points in December 2026" },
  { label: "HDI", value: "0.700", note: "127th of 193, first time in the High group" },
  { label: "Unemployment", value: "4.7%", note: "November 2026, age 15 and above" },
];

export const HISTORY = [
  { era: "Indus Valley", when: "c. 2600 to 1900 BCE", text: "Planned cities such as Harappa, Mohenjo-daro, Dholavira and Lothal, with drains, standard weights and sea trade.", use: "Early evidence of urban planning and trade in the subcontinent." },
  { era: "Vedic age and Mahajanapadas", when: "c. 1500 to 322 BCE", text: "The Vedas are composed. Sixteen large kingdoms and republics emerge. The Buddha and Mahavira teach in the Gangetic plain.", use: "Vaishali is often cited as an early republic." },
  { era: "Maurya and Gupta empires", when: "322 BCE to c. 550 CE", text: "Chandragupta Maurya and Ashoka unite most of the subcontinent. Under the Guptas, science, mathematics and Sanskrit literature flourish.", use: "Kautilya's Arthashastra is a favourite reference on statecraft and economics." },
  { era: "Regional kingdoms", when: "c. 550 to 1206", text: "Cholas build a naval empire in the south. Palas, Pratiharas and Rashtrakutas compete for Kannauj.", use: "The Cholas show India as a maritime trading power." },
  { era: "Delhi Sultanate and Vijayanagara", when: "1206 to 1526", text: "Five dynasties rule from Delhi. Vijayanagara and the Bahmani Sultanate dominate the Deccan.", use: "Bhakti and Sufi movements shape a shared culture." },
  { era: "Mughal Empire", when: "1526 to 1757", text: "From Babur's win at Panipat to Aurangzeb's overstretch. Akbar builds a revenue system and the mansabdari ranks. Shivaji founds the Maratha state in 1674.", use: "Around 1700 India produced roughly a quarter of world output (Maddison)." },
  { era: "East India Company and the Raj", when: "1757 to 1947", text: "Plassey (1757) and Buxar (1764) give the Company Bengal. The 1857 uprising brings Crown rule in 1858. Railways arrive along with famine and the decline of local industry.", use: "Dadabhai Naoroji's drain theory explains the economic case against the Raj." },
  { era: "Freedom movement", when: "1885 to 1947", text: "Congress is founded in 1885. Non-Cooperation (1920), Civil Disobedience (1930) and Quit India (1942) follow. Independence and Partition come on 15 August 1947.", use: "Know at least one leader beyond Gandhi and Nehru well." },
  { era: "Building the republic", when: "1947 to 1991", text: "The Constitution takes effect on 26 January 1950. States are redrawn on language lines in 1956. Green and White Revolutions follow. Bangladesh is freed in 1971. The Emergency lasts from 1975 to 1977.", use: "Planning, public sector and licence raj: what worked and what did not." },
  { era: "Reform and rise", when: "1991 to today", text: "The 1991 crisis leads to liberalisation. GST arrives in 2017. Article 370 is made inoperative in 2019. Chandrayaan-3 lands near the lunar south pole in 2023. In 2026 Parliament votes to enlarge the Lok Sabha and bring in women's reservation.", use: "The 1991 reforms are among the most common economics questions in interviews." },
];

export const LEADERS = [
  { role: "President", name: "Droupadi Murmu", since: "July 2022", note: "First tribal President. Term ends July 2027." },
  { role: "Vice President", name: "C. P. Radhakrishnan", since: "September 2025", note: "Also chairs the Rajya Sabha." },
  { role: "Prime Minister", name: "Narendra Modi", since: "May 2014", note: "Third term. MP from Varanasi." },
  { role: "Speaker, Lok Sabha", name: "Om Birla", since: "June 2019", note: "Survived a no-confidence motion in March 2026." },
  { role: "Leader of Opposition, Lok Sabha", name: "Rahul Gandhi", since: "June 2024", note: "Congress MP from Rae Bareli." },
  { role: "Chief Justice of India", name: "Surya Kant", since: "November 2025", note: "Heads a Supreme Court of 38 judges." },
  { role: "Chief Election Commissioner", name: "Gyanesh Kumar", since: "February 2025", note: "Runs national and state elections." },
  { role: "RBI Governor", name: "Sanjay Malhotra", since: "December 2024", note: "Sets interest rates with the policy committee." },
];

export const CABINET: [string, string][] = [
  ["Rajnath Singh", "Defence"], ["Amit Shah", "Home Affairs, Cooperation"], ["Nirmala Sitharaman", "Finance, Corporate Affairs"], ["S. Jaishankar", "External Affairs"], ["Nitin Gadkari", "Road Transport and Highways"], ["Ashwini Vaishnaw", "Railways, Electronics and IT, Information and Broadcasting"], ["Piyush Goyal", "Commerce and Industry"], ["Shivraj Singh Chouhan", "Agriculture, Rural Development"], ["J. P. Nadda", "Health, Chemicals and Fertilizers"], ["Pralhad Joshi", "Education, Consumer Affairs, New and Renewable Energy"], ["Manohar Lal Khattar", "Power, Housing and Urban Affairs"], ["Hardeep Singh Puri", "Petroleum and Natural Gas"], ["Mansukh Mandaviya", "Labour, Youth Affairs and Sports"], ["Bhupender Yadav", "Environment, Forest and Climate Change"], ["H. D. Kumaraswamy", "Heavy Industries, Steel"], ["K. Ram Mohan Naidu", "Civil Aviation"], ["Jyotiraditya Scindia", "Communications, North Eastern Region"], ["Kiren Rijiju", "Parliamentary Affairs, Minority Affairs"],
];

export const PARLIAMENT = {
  houses: [
    { name: "Lok Sabha", tag: "House of the People", seats: "543 elected seats today", term: "5 years, can be dissolved early", points: ["Members are elected directly from constituencies.", "The government must keep its majority here.", "Money bills can start only here."] },
    { name: "Rajya Sabha", tag: "Council of States", seats: "245 seats: 233 elected, 12 nominated", term: "Permanent house; a third retires every two years", points: ["Members are elected by state legislators.", "It cannot be dissolved.", "It can delay a money bill by only 14 days."] },
  ],
  arms: [
    { name: "Legislature", does: "Makes laws", who: "President, Lok Sabha and Rajya Sabha" },
    { name: "Executive", does: "Runs the country", who: "Prime Minister and Council of Ministers, answerable to the Lok Sabha" },
    { name: "Judiciary", does: "Interprets the law", who: "Supreme Court, 25 High Courts and district courts" },
  ],
  bill: ["Bill introduced in either house", "Often studied by a committee", "Passed by both houses", "President gives assent", "Published as an Act"],
  change: {
    title: "The biggest change in decades: the 107th Amendment",
    points: [
      "Lok Sabha passed it 363 to 166 on 1 December 2026; Rajya Sabha passed it 177 to 65 on 3 December. President's assent came on 12 December after 14 states ratified it.",
      "The Lok Sabha's ceiling rises from 543 seats in use today to 850: up to 815 from states and 35 from Union Territories.",
      "One third of seats in the Lok Sabha and state assemblies will be reserved for women.",
      "State assemblies grow by half. A Delimitation Commission will redraw the map, so none of this applies until its final orders.",
      "The debate: supporters point to fairer representation and more women. Critics, mainly in the south, fear losing influence and question using 2011 Census data.",
    ],
  },
};

/** Lok Sabha result, June 2024. Order runs left to right across the chamber. */
export const LOK_SABHA_2024 = [
  { party: "INDIA bloc", seats: 234, group: "INDIA", detail: "INC 99, SP 37, AITC 29, DMK 22, SS(UBT) 9, NCP(SP) 8, RJD 4, CPI(M) 4, others 22" },
  { party: "Others", seats: 16, group: "Other", detail: "YSRCP 4, ASP(KR) 1, SAD 1, AIMIM 1, ZPM 1, VOTPP 1, independents 7" },
  { party: "NDA", seats: 293, group: "NDA", detail: "BJP 240, TDP 16, JD(U) 12, SHS 7, LJP(RV) 5, others 13" },
] as const;

export const PARTIES = {
  national: [
    { name: "Bharatiya Janata Party", short: "BJP", symbol: "Lotus", lead: "Nitin Nabin (president)", ls: 240, note: "Rules at the Centre with NDA partners. Stands for Hindutva, nationalism and market-friendly growth." },
    { name: "Indian National Congress", short: "INC", symbol: "Hand", lead: "Mallikarjun Kharge (president)", ls: 98, note: "Main opposition party. Centre to centre-left. Governs Himachal Pradesh, Karnataka, Keralam and Telangana." },
    { name: "Communist Party of India (Marxist)", short: "CPI(M)", symbol: "Hammer, sickle and star", lead: "M. A. Baby (general secretary)", ls: 4, note: "Left. Lost its last state government, Keralam, in May 2026." },
    { name: "Aam Aadmi Party", short: "AAP", symbol: "Broom", lead: "Arvind Kejriwal (convener)", ls: 3, note: "Grew from the 2011 anti-corruption movement. Governs Punjab." },
    { name: "Bahujan Samaj Party", short: "BSP", symbol: "Elephant", lead: "Mayawati (president)", ls: 0, note: "Speaks for Dalits and other backward communities. Strongest in Uttar Pradesh." },
    { name: "National People's Party", short: "NPP", symbol: "Book", lead: "Conrad Sangma (president)", ls: 0, note: "The only national party from the Northeast. Governs Meghalaya." },
  ],
  regional: [
    ["Samajwadi Party", "Uttar Pradesh", "37"], ["Trinamool Congress", "West Bengal", "28"], ["DMK", "Tamil Nadu", "22"], ["Telugu Desam Party", "Andhra Pradesh", "16"], ["Shiv Sena", "Maharashtra", "13"], ["Janata Dal (United)", "Bihar", "12"], ["NCP (Sharadchandra Pawar)", "Maharashtra", "8"], ["Lok Janshakti Party (Ram Vilas)", "Bihar", "5"], ["YSR Congress Party", "Andhra Pradesh", "4"], ["Rashtriya Janata Dal", "Bihar", "4"], ["Jharkhand Mukti Morcha", "Jharkhand", "3"], ["Tamilaga Vettri Kazhagam", "Tamil Nadu", "1"],
  ] as [string, string, string][],
  note: "Seats are sitting Lok Sabha members in December 2026. The NDA has about 318 to 320 members in all, up from 293 on result day in 2024, after switches and by-elections. Sources differ by a seat or two.",
};

export const ELECTIONS = {
  recent: [
    { where: "By-elections", when: "October 2026", result: "The BJP won Nandigram and Rejinagar (West Bengal) and the Nagaon Lok Sabha seat (Assam). TVK won both Tamil Nadu seats. AINRC kept Thattanchavady." },
    { where: "West Bengal", slug: "west-bengal", when: "April to May 2026", result: "BJP 207, AITC 80. First BJP government in the state." },
    { where: "Tamil Nadu", slug: "tamil-nadu", when: "April to May 2026", result: "TVK 108, DMK 59, AIADMK 47. Actor Vijay's new party leads a coalition." },
    { where: "Keralam", slug: "keralam", when: "April to May 2026", result: "UDF 102, LDF 35, NDA 3. Congress-led front returns after ten years." },
    { where: "Assam", slug: "assam", when: "April to May 2026", result: "NDA 102, of which BJP 82. Third term in a row." },
    { where: "Puducherry", slug: "puducherry", when: "April to May 2026", result: "AINRC 12 and BJP 4. NDA stays in office." },
    { where: "Bihar", slug: "bihar", when: "November 2025", result: "NDA 202 of 243. BJP is the largest party with 89." },
    { where: "Delhi", slug: "delhi", when: "February 2025", result: "BJP 48, AAP 22. BJP returns after 27 years." },
    { where: "Maharashtra", slug: "maharashtra", when: "November 2024", result: "BJP-led Mahayuti sweeps; BJP 132." },
    { where: "Lok Sabha", when: "April to June 2024", result: "NDA 293, INDIA 234, others 16. BJP 240, short of 272 on its own." },
  ] as { where: string; slug?: string; when: string; result: string }[],
  upcoming: [
    { where: "Uttar Pradesh", slug: "uttar-pradesh", when: "February to March 2027", seats: 403, stake: "Can the BJP win a third time in a row?" },
    { where: "Punjab", slug: "punjab", when: "February to March 2027", seats: 117, stake: "AAP's only state government." },
    { where: "Uttarakhand", slug: "uttarakhand", when: "February to March 2027", seats: 70, stake: "BJP seeks a third term." },
    { where: "Goa", slug: "goa", when: "February to March 2027", seats: 40, stake: "Close contests and frequent switching." },
    { where: "Manipur", slug: "manipur", when: "February to March 2027", seats: 60, stake: "First vote since the ethnic conflict began." },
    { where: "President of India", when: "July 2027", seats: 0, stake: "Elected by MPs and MLAs, not by the public." },
    { where: "Gujarat", slug: "gujarat", when: "November to December 2027", seats: 182, stake: "BJP has ruled since 1998." },
    { where: "Himachal Pradesh", slug: "himachal-pradesh", when: "November to December 2027", seats: 68, stake: "Voters usually change the government." },
    { where: "Lok Sabha", when: "By May to June 2029", seats: 543, stake: "Could be the first with women's reservation, if delimitation is done in time." },
  ] as { where: string; slug?: string; when: string; seats: number; stake: string }[],
};

export const EXPORTS_FY26 = [
  { name: "Engineering goods", value: 122.4 }, { name: "Petroleum products", value: 53.9 }, { name: "Agriculture and allied", value: 53.7 }, { name: "Electronics", value: 48.0 }, { name: "Medicines", value: 31.1 }, { name: "Chemicals", value: 28.7 }, { name: "Gems and jewellery", value: 28.2 }, { name: "Ready-made garments", value: 15.8 },
];
export const DESTINATIONS_FY26 = [
  { name: "United States", value: 87.3 }, { name: "UAE", value: 37.4 }, { name: "China", value: 19.5 }, { name: "Netherlands", value: 17.5 }, { name: "United Kingdom", value: 13.4 },
];

export const ECONOMY = {
  facts: [
    "Total exports in 2025-26 were a record $863 billion: $442 billion of goods and $421 billion of services.",
    "Goods trade ran a deficit of about $333 billion in 2025-26, partly covered by a services surplus.",
    "Services lead growth: they grew 8.8% in July to September 2026, manufacturing 9.3% and farming 2.1%.",
    "The Union Budget for 2026-27 aims for a fiscal deficit of 4.3% of GDP and capital spending of ₹12.2 lakh crore.",
    "Trade deals moved fast in 2026: the UK pact took effect in July, New Zealand in October, the EU pact was signed on 16 December, and an interim deal was reached with the US on 14 December.",
  ],
  centres: [
    ["Mumbai", "Finance, films, ports", "maharashtra"], ["Bengaluru", "Software, startups, space", "karnataka"], ["Delhi NCR", "Government, services, electronics", "delhi"], ["Chennai", "Cars, electronics, health", "tamil-nadu"], ["Hyderabad", "IT, medicines, vaccines", "telangana"], ["Ahmedabad and Surat", "Textiles, diamonds, chemicals", "gujarat"], ["Pune", "Cars, engineering, IT", "maharashtra"], ["Kolkata", "Trade, tea, leather", "west-bengal"],
  ] as [string, string, string][],
};

export const HDI = {
  stats: [["Life expectancy", "72.5 years"], ["Expected schooling", "13 years"], ["Mean schooling", "7.3 years"], ["Income per person (PPP)", "$10,332"], ["HDI after inequality", "0.490"], ["Gender Inequality Index rank", "106"]] as [string, string][],
  neighbours: "China is 74th, Sri Lanka 91st, Bhutan 125th, India 127th, Bangladesh 134th, Nepal 144th and Pakistan 166th.",
  insight: "India loses about 30% of its HDI value once inequality is counted. That gap is a stronger interview point than the rank itself.",
};

export const ISSUES = [
  { group: "Economy", items: [["Inflation above target", "Consumer prices rose 6.17% in November 2026. The RBI raised its rate by half a point to 6%."], ["Jobs that match skills", "Unemployment is 4.7%, but only about 36% of women are in the labour force."], ["Trade deficit and tariffs", "Imports grew faster than exports in late 2026, while US tariff terms are still settling."]] },
  { group: "Society", items: [["Exam integrity", "NEET-UG 2026 was cancelled after a leak, leading to protests and a new anti-leak law."], ["Women's representation", "The 107th Amendment promises one third of seats, but only after delimitation."], ["Schools and health", "Mean schooling is just 7.3 years, and the gap between states is wide."]] },
  { group: "Environment", items: [["Weak monsoon", "An El Niño year left 2026 monsoon rain about 12% below normal, the weakest in over a decade."], ["Air pollution", "North Indian cities still face toxic winters."], ["Fragile Himalayas", "Cloudbursts, landslides and tunnel accidents raise questions about how we build in the hills."]] },
  { group: "Governance", items: [["North and south balance", "Southern states fear that delimitation will reward population growth."], ["Rural jobs law", "The VB-G RAM-G law replaced MGNREGA from 1 July 2026."], ["Safety and enforcement", "Hotel fires, crowd crushes and factory blasts in 2026 point to weak safety checks."]] },
] as { group: string; items: [string, string][] }[];

export const FARM = {
  facts: ["Foodgrain output reached a record 378.53 million tonnes, the government said in November 2026.", "After the weak 2026 monsoon, SBI Research estimates a loss of about 38 million tonnes.", "Farming supports over 40% of workers but gives less than a fifth of output. That gap is the core of India's farm problem."],
  crops: [["Rice", "West Bengal, Uttar Pradesh, Punjab, Telangana", "World's largest exporter"], ["Wheat", "Uttar Pradesh, Madhya Pradesh, Punjab", "Second largest producer after China"], ["Milk", "Uttar Pradesh, Rajasthan, Madhya Pradesh, Gujarat", "World's largest producer"], ["Pulses", "Madhya Pradesh, Maharashtra, Rajasthan", "Largest producer and also a big importer"], ["Sugarcane", "Uttar Pradesh, Maharashtra, Karnataka", "Feeds sugar and ethanol"], ["Cotton", "Gujarat, Maharashtra, Telangana", "Base of the textile industry"], ["Tea", "Assam, West Bengal, Tamil Nadu", "Second largest producer after China"], ["Spices", "Madhya Pradesh, Rajasthan, Gujarat, Keralam", "World's largest producer"]] as [string, string, string][],
};

export const DISASTERS = [
  { when: "Dec 2026", what: "Chinakuri coal mine explosion", where: "Asansol, West Bengal", toll: "At least 50 dead", kind: "Industrial" },
  { when: "Nov 2026", what: "Cyclone Akvan", where: "Odisha and north Andhra coast", toll: "Crossed near Gopalpur", kind: "Cyclone" },
  { when: "Nov 2026", what: "Cyclone Murasu", where: "South Andhra Pradesh", toll: "8 dead, about ₹2,484 crore in losses", kind: "Cyclone" },
  { when: "Oct 2026", what: "Cyclone Arnab", where: "Andhra Pradesh and Yanam", toll: "At least 5 dead", kind: "Cyclone" },
  { when: "Oct 2026", what: "Durga Puja crowd crush", where: "Kolkata", toll: "19 dead", kind: "Crowd" },
  { when: "Jul to Aug 2026", what: "Brahmaputra floods", where: "Assam", toll: "About 100 dead", kind: "Flood" },
  { when: "Jul 2026", what: "Hydropower tunnel blast and collapse", where: "Sikkim", toll: "25 workers dead", kind: "Industrial" },
  { when: "May 2026", what: "Severe storms", where: "Uttar Pradesh", toll: "111 dead", kind: "Storm" },
  { when: "Aug 2025", what: "Kishtwar cloudburst", where: "Jammu and Kashmir", toll: "More than 60 dead", kind: "Flood" },
  { when: "Jun 2025", what: "Air India 171 crash", where: "Ahmedabad", toll: "260 dead", kind: "Transport" },
  { when: "Jul 2024", what: "Wayanad landslides", where: "Keralam", toll: "More than 250 dead", kind: "Landslide" },
];

export const CLIMATE = {
  seasons: [
    { name: "Winter", months: "December to February", text: "Cold and foggy in the north, mild in the south. Western disturbances bring rain to wheat fields." },
    { name: "Summer", months: "March to May", text: "Heatwaves in the north and centre, often above 45°C." },
    { name: "Southwest monsoon", months: "June to September", text: "Brings about three quarters of the year's rain." },
    { name: "Northeast monsoon", months: "October to December", text: "Main rainy season for Tamil Nadu. Peak cyclone months." },
  ],
  monsoon: [["All India", -12], ["East and Northeast", -25], ["South", -24], ["Northwest", -6], ["Central", -0.5]] as [string, number][],
  note: "Percent difference from normal rain, 1 June to 29 September 2026. The regional spread matters: Meghalaya was 60% short while Odisha was 30% above normal.",
};

export const EVENTS = [
  { when: "21 to 30 Dec 2026", what: "Winter session of Parliament", type: "Politics" },
  { when: "10 to 12 Jan 2027", what: "Vibrant Gujarat Global Summit, Gandhinagar", type: "Business" },
  { when: "21 Jan to 3 Mar 2027", what: "Border-Gavaskar Trophy: five Tests against Australia, starting in Nagpur", type: "Sport" },
  { when: "26 Jan 2027", what: "Republic Day", type: "National" },
  { when: "1 Feb 2027", what: "Union Budget 2027-28 (usual date)", type: "Economy" },
  { when: "February 2027", what: "Population count for Census 2027, the first since 2011", type: "National" },
  { when: "Feb to Mar 2027", what: "Assembly elections: UP, Punjab, Uttarakhand, Goa, Manipur (dates to be announced)", type: "Politics" },
  { when: "July 2027", what: "Presidential election", type: "Politics" },
  { when: "2 Aug to 12 Sep 2027", what: "Main bathing days, Nashik Simhastha Kumbh Mela", type: "Culture" },
  { when: "Oct to Nov 2027", what: "Men's Cricket World Cup in South Africa, Zimbabwe and Namibia", type: "Sport" },
  { when: "Nov to Dec 2027", what: "Assembly elections: Gujarat and Himachal Pradesh", type: "Politics" },
  { when: "2028", what: "World Athletics Indoor Championships, Bhubaneswar", type: "Sport" },
  { when: "2030", what: "Commonwealth Games, Ahmedabad", type: "Sport" },
];

export const SPORT = {
  headline: [["Asian Games 2026", "85 medals, 21 gold", "4th place, Aichi-Nagoya"], ["Commonwealth Games 2026", "39 medals, 13 gold", "4th place, Glasgow; boxing won 7 golds"], ["Men's T20 World Cup 2026", "Champions", "Beat New Zealand by 96 runs in the final"], ["Women's World Cup 2025", "Champions", "First ODI world title for the women's team"]] as [string, string, string][],
  people: [
    ["Cricket", "Sachin Tendulkar, Virat Kohli, M. S. Dhoni, Rohit Sharma, Jasprit Bumrah, Harmanpreet Kaur, Smriti Mandhana"], ["Athletics", "Neeraj Chopra (Olympic gold 2020, silver 2024), P. T. Usha, Milkha Singh, Hima Das"], ["Badminton", "P. V. Sindhu, Saina Nehwal, Prakash Padukone, Lakshya Sen, Satwik and Chirag"], ["Chess", "Viswanathan Anand, D. Gukesh (world champion 2024 to 2026), Praggnanandhaa, Koneru Humpy, Vaishali"], ["Hockey", "Dhyan Chand, Balbir Singh Sr., P. R. Sreejesh, Rani Rampal, Harmanpreet Singh"], ["Boxing and wrestling", "Mary Kom, Vijender Singh, Nikhat Zareen, Sushil Kumar, Sakshi Malik, Bajrang Punia"], ["Shooting", "Abhinav Bindra (first individual Olympic gold), Manu Bhaker (two medals at Paris 2024), Swapnil Kusale"], ["Weightlifting", "Mirabai Chanu, Karnam Malleswari"], ["Tennis", "Leander Paes, Sania Mirza, Mahesh Bhupathi, Rohan Bopanna"], ["Football", "Sunil Chhetri, Bhaichung Bhutia, P. K. Banerjee"], ["Para sport", "Avani Lekhara, Sumit Antil, Devendra Jhajharia, Sheetal Devi"],
  ] as [string, string][],
};

export const QUESTIONS = ["Should India care more about GDP growth or HDI?", "Is delimitation fair to southern states?", "The RBI raised rates while growth is near 8%. Was it right?", "Will trade deals create jobs in India or only imports?", "Is a one-third quota the best way to get more women into politics?", "Can India be a manufacturing power in the age of AI?"];
