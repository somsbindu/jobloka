// Companies and startups view. Line: name|sector|key in OPENINGS (or -)|career page (or - when not opened yet, then a web search link is shown).
// `at` = openings read by hand from the company's own page, [title, place, link].
const SECT={bank:['ಬ್ಯಾಂಕ್ ಮತ್ತು ಹಣಕಾಸು','Banking and finance'],it:['ಐಟಿ ಮತ್ತು ಸಾಫ್ಟ್‌ವೇರ್','IT and software'],oil:['ತೈಲ ಮತ್ತು ಅನಿಲ','Oil and gas'],pow:['ವಿದ್ಯುತ್ ಮತ್ತು ಇಂಧನ','Power and energy'],auto:['ವಾಹನ','Automobiles'],phar:['ಔಷಧ ಮತ್ತು ಆರೋಗ್ಯ','Pharma and health'],met:['ಲೋಹ ಮತ್ತು ಗಣಿ','Metals and mining'],fmcg:['ಆಹಾರ ಮತ್ತು ದಿನಬಳಕೆ','Food and consumer goods'],eng:['ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಉತ್ಪಾದನೆ','Engineering and manufacturing'],tel:['ದೂರಸಂಪರ್ಕ','Telecom'],ret:['ಚಿಲ್ಲರೆ ಮತ್ತು ಇ-ಕಾಮರ್ಸ್','Retail and e-commerce'],real:['ನಿರ್ಮಾಣ ಮತ್ತು ರಿಯಲ್ ಎಸ್ಟೇಟ್','Construction and property'],tra:['ಸಾರಿಗೆ ಮತ್ತು ಪ್ರವಾಸ','Transport and travel'],div:['ಬಹು ಕ್ಷೇತ್ರ','Diversified'],fin:['ಫಿನ್‌ಟೆಕ್','Fintech'],edu:['ಶಿಕ್ಷಣ','Education'],ai:['ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ','Artificial intelligence'],med:['ಮಾಧ್ಯಮ ಮತ್ತು ಆಟ','Media and gaming'],home:['ಮನೆ ಸೇವೆಗಳು','Home services'],sp:['ಬಾಹ್ಯಾಕಾಶ ಮತ್ತು ರಕ್ಷಣೆ','Space and defence'],sci:['ಪ್ರಯೋಗಾಲಯ ಮತ್ತು ವಿಜ್ಞಾನ','Laboratory and science']};
const TOP=`Reliance Industries|div|ril|https://careers.ril.com/
HDFC Bank|bank|-|https://www.hdfcbank.com/personal/about-us/careers
Jio Platforms|tel|-|https://careers.jio.com/
ICICI Bank|bank|-|-
Bharti Airtel|tel|-|https://careers.airtel.com/
State Bank of India|bank|-|https://sbi.bank.in/web/careers/current-openings
Tata Consultancy Services|it|-|-
Bajaj Finance|bank|-|-
National Stock Exchange|bank|-|-
Larsen & Toubro|eng|-|https://www.larsentoubro.com/corporate/careers/
Sun Pharma|phar|-|https://careers.sunpharma.com/search/
Kotak Mahindra Bank|bank|-|-
Hindustan Unilever|fmcg|-|https://careers.unilever.com/en/india
Infosys|it|-|https://www.infosys.com/careers/
Axis Bank|bank|-|https://www.axisbank.com/careers
Titan|ret|titan|https://careers.titan.in/in/en/search-results
Maruti Suzuki|auto|maruti|https://careers.marutisuzuki.com/in/en/search-results
Adani Ports|tra|-|https://careers.adani.com/
Mahindra & Mahindra|auto|-|https://jobs.mahindracareers.com/search/
Hindustan Aeronautics (HAL)|sp|-|https://hal-india.co.in/career
HCL Technologies|it|hcl|https://careers.hcltech.com/go/India/9553955/
Eternal (Zomato)|ret|-|https://www.eternal.com/careers
ITC|fmcg|itc|https://recruitment.itcportal.com/jobs/Careers
Adani Power|pow|-|https://careers.adani.com/
UltraTech Cement|real|-|https://careers.adityabirla.com/job-search
Divi's Laboratories|phar|-|https://www.divislabs.com/careers/
JSW Steel|met|-|https://www.jsw.in/careers
Adani Enterprises|div|-|https://careers.adani.com/
NTPC|pow|-|https://careers.ntpc.co.in/
Bharat Electronics (BEL)|sp|-|https://bel-india.in/job-notifications/
Bajaj Finserv|bank|-|-
Bajaj Auto|auto|bajajauto|https://careers.bajajauto.com/search/
ONGC|oil|-|https://ongcindia.com/web/eng/career/recruitment-notice
LIC|bank|-|https://licindia.in/careers
Power Grid Corporation|pow|-|https://www.powergrid.in/en/job-opportunities
Nestlé India|fmcg|-|https://www.nestle.in/jobs/search-jobs
Asian Paints|eng|-|-
Coal India|met|-|https://www.coalindia.in/career-cil/jobs-coal-india/
Eicher Motors|auto|-|https://eicher.in/careers
Hindustan Zinc|met|-|https://www.hzlindia.com/careers/join-us
DMart|ret|-|https://www.dmartindia.com/careers
Grasim Industries|div|-|https://careers.adityabirla.com/job-search
Indian Oil|oil|-|https://iocl.com/latest-job-opening
Shriram Finance|bank|-|https://www.shriramfinance.in/careers
IndiGo|tra|-|https://www.goindigo.in/careers.html
Hindalco Industries|met|-|https://careers.adityabirla.com/job-search
TVS Motor|auto|-|-
Tata Steel|met|-|https://www.tatasteel.com/careers/work-with-us/
Torrent Pharma|phar|-|-
DLF|real|-|-
Wipro|it|wipro|https://careers.wipro.com/search/
Adani Green Energy|pow|-|https://careers.adani.com/
Solar Industries|eng|-|-
SBI Life Insurance|bank|-|https://www.sbilife.co.in/en/about-us/careers-opportunity
Samvardhana Motherson|auto|-|-
BSE|bank|-|-
Trent|ret|-|-
Bosch|auto|bosch|https://careers.smartrecruiters.com/BoschGroup
Tech Mahindra|it|-|https://careers.techmahindra.com/CurrentOpportunity.aspx
Punjab National Bank|bank|-|https://pnb.bank.in/Recruitments.aspx
Pidilite|eng|-|https://www.pidilite.com/careers/current-openings
ABB India|eng|abb|https://careers.abb/global/en/search-results?keywords=India
Laurus Labs|phar|-|https://lauruslabs.com/careers.html
BHEL|eng|-|-
Adani Energy Solutions|pow|-|https://careers.adani.com/
Bank of Baroda|bank|-|https://www.bankofbaroda.bank.in/career/current-opportunities
Union Bank of India|bank|-|https://www.unionbankofindia.bank.in/en/common/recruitment
Cholamandalam Finance|bank|-|https://www.cholamandalam.com/careers
Hyundai Motor India|auto|-|https://www.hyundai.com/in/en/hyundai-story/career/overview
Varun Beverages|fmcg|-|-
Jio Financial Services|bank|-|-
Hitachi Energy India|pow|hitachi|https://www.hitachienergy.com/careers/open-jobs
Apollo Hospitals|phar|-|https://www.apollohospitals.com/careers
Siemens India|eng|siemens|https://jobs.siemens.com/en_US/externaljobs
Zydus Lifesciences|phar|-|https://www.zyduslife.com/career
HDFC Life|bank|-|https://hdfclife.com/hdfc-careers
Bajaj Holdings|bank|-|-
Bharat Petroleum|oil|-|https://www.bharatpetroleum.in/careers/job-openings.aspx
Indian Hotels (Taj)|tra|ihcl|https://careers.ihcltata.com/
Cipla|phar|-|https://www.cipla.com/careers
Marico|fmcg|-|https://marico.com/india/careers
CG Power|eng|-|-
LTM (LTIMindtree)|it|-|-
GAIL|oil|-|-
Lodha Group|real|-|-
Indian Bank|bank|-|https://www.indianbank.bank.in/career/
Vodafone Idea|tel|-|https://careers.vodafoneidea.com/go/Sales-and-Distribution-Jobs/4269101/
Cummins India|eng|cummins|https://cummins.jobs/jobs
Dr. Reddy's|phar|drreddys|https://careers.drreddys.com/jobs
Britannia|fmcg|-|https://www.britannia.co.in/careers
Tata Consumer Products|fmcg|-|-
LG Electronics India|eng|-|-
Mankind Pharma|phar|-|https://careers.mankindpharma.com/
HDFC Asset Management|bank|-|-
Canara Bank|bank|-|https://www.canarabank.bank.in/pages/recruitment
Aurobindo Pharma|phar|-|https://www.aurobindo.com/careers
Jindal Steel|met|-|-
Aditya Birla Capital|bank|-|https://careers.adityabirla.com/job-search
Nykaa|ret|-|https://careers.nykaa.com/
Polycab India|eng|-|https://polycab.com/life-at-polycab/careers`;
const STARTUPS=`PhonePe|fin|phonepe|https://www.phonepe.com/careers/job-openings/
Dream11|med|-|-
Razorpay|fin|razorpay|https://job-boards.greenhouse.io/razorpaysoftwareprivatelimited
Zepto|ret|-|-
Groww|fin|groww|https://job-boards.eu.greenhouse.io/groww
Snapdeal|ret|-|-
Ola|tra|-|https://www.olacabs.com/careers
CRED|fin|cred|https://jobs.lever.co/cred
Lenskart|ret|-|https://ainterviews.com/job_board/lenskart_ho/
Pine Labs|fin|-|https://www.pinelabs.com/careers
VerSe Innovation (Dailyhunt)|med|-|-
ShareChat|med|-|https://sharechat.com/careers
OfBusiness|ret|-|-
Meesho|ret|meesho|https://jobs.lever.co/meesho
Upstox|fin|-|https://upstox.com/careers/
OYO|tra|-|https://www.oyorooms.com/careers/
Unacademy|edu|-|https://unacademy.com/careers
CARS24|auto|-|https://careers.cars24.com/
Eruditus|edu|-|-
Zetwerk|eng|-|https://www.zetwerk.com/careers/
BharatPe|fin|-|https://bharatpe.com/career
Physics Wallah|edu|-|-
Infra.Market|real|-|https://infra.market/careers
Games24x7|med|-|-
Mobile Premier League|med|-|-
upGrad|edu|-|https://www.upgrad.com/careers/
CoinDCX|fin|-|https://careers.coindcx.com/
Polygon|it|-|https://polygon.technology/careers
Rapido|tra|-|https://www.rapido.bike/Careers
Spinny|auto|-|https://www.spinny.com/careers/
InMobi|it|inmobi|https://job-boards.greenhouse.io/inmobi
Glance|ai|glance|https://job-boards.greenhouse.io/glance
Yubi|fin|-|-
CoinSwitch|fin|-|-
Molbio Diagnostics|phar|-|-
slice|fin|-|https://slice.bank.in/careers/open-positions
Mu Sigma|it|-|https://www.mu-sigma.com/careers/
Udaan|ret|-|https://careers.udaan.com/
Xpressbees|tra|-|-
Cult.fit|phar|-|https://www.cult.fit/careers
Meril Life|phar|meril|https://www.merillife.com/careers
ElasticRun|tra|-|-
boAt|ret|-|-
Rebel Foods|fmcg|-|-
Pristyn Care|phar|-|-
Purplle|ret|-|-
Shiprocket|tra|-|https://careers.shiprocket.in/
Raise Financial (Dhan)|fin|-|-
Porter|tra|-|https://porter.in/careers
Livspace|home|-|https://www.livspace.com/in/careers
CarDekho|auto|-|-
Moneyview|fin|-|https://moneyview.in/careers
Apna|it|-|-
LEAD|edu|-|-
InCred|fin|-|-
Krutrim|ai|-|-
Acko|fin|-|https://www.acko.com/careers/jobs/
Vedantu|edu|-|https://courses.vedantu.com/career-page/
NoBroker|real|-|https://www.nobroker.in/careers
Licious|fmcg|-|https://www.licious.in/careers
OneCard (FPL Technologies)|fin|-|-
Jumbotail|ret|-|https://jumbotail.com/careers/
Darwinbox|it|-|https://www.darwinbox.com/careers
Aragen Life Sciences|phar|-|https://www.aragen.com/careers/career-opportunities/
GlobalBees|ret|-|-
Oxyzo|fin|-|-
Open Financial Technologies|fin|-|-
Mensa Brands|ret|-|-
Veritas Finance|fin|-|-
Perfios|fin|-|https://www.perfios.com/careers
LeadSquared|it|-|https://www.leadsquared.com/careers/
Hasura|it|-|-
Tata 1mg|phar|-|https://www.1mg.com/jobs
Juspay|fin|-|https://juspay.io/careers
Neysa|ai|-|-
Neo Group|fin|-|-
KreditBee|fin|-|-
Skyroot Aerospace|sp|skyroot|https://skyroot.in/careers
Sarvam AI|ai|sarvam|https://jobs.ashbyhq.com/sarvam
Square Yards|real|-|-
Emergent|ai|-|-
AstroTalk|med|-|-
Raphe mPhibr|sp|-|-
Topmate|it|-|-
Matiks|edu|-|-
Figuring Out|med|-|-
Zetheta Algorithms|fin|-|-
Snabbit|home|-|-
Weekday|it|-|-
Palmonas|ret|-|-
Swish|fmcg|-|-
Pronto|home|-|-
GoodSpace AI|ai|-|-
Lucidity|it|-|-
Immunoscript|phar|-|-
FirstClub|ret|-|-
Arrowhead|ai|-|-
Bhanzu|edu|-|-
Scapia|fin|-|-
Akasa Air|tra|-|https://akasaair.zohorecruit.in`;
const OTHERS=`Swiggy|ret|swiggy|https://careers.smartrecruiters.com/Swiggy
Paytm|fin|paytm|https://jobs.lever.co/paytm
Eurofins|sci|eurofins|https://careers.smartrecruiters.com/Eurofins
Nagarro|it|nagarro|https://careers.smartrecruiters.com/Nagarro1
Okta|it|okta|https://job-boards.greenhouse.io/okta
MongoDB|it|mongodb|https://job-boards.greenhouse.io/mongodb
Zscaler|it|zscaler|https://job-boards.greenhouse.io/zscaler
Sutherland|it|sutherland|https://careers.smartrecruiters.com/Sutherland
Databricks|it|databricks|https://job-boards.greenhouse.io/databricks
Sigmoid|it|sigmoid|https://job-boards.greenhouse.io/sigmoid
Stripe|fin|stripe|https://stripe.com/jobs/search
Rubrik|it|rubrik|https://job-boards.greenhouse.io/rubrik
Freshworks|it|freshworks|https://careers.smartrecruiters.com/Freshworks
Zeta|fin|zeta|https://jobs.lever.co/zeta
Twin Health|phar|twinhealth|https://job-boards.greenhouse.io/twinhealth
Tekion|it|tekion|https://jobs.ashbyhq.com/tekion
Celonis|it|celonis|https://job-boards.greenhouse.io/celonis
GitLab|it|gitlab|https://job-boards.greenhouse.io/gitlab
Fivetran|it|fivetran|https://job-boards.greenhouse.io/fivetran
Continental|auto|continental|https://careers.smartrecruiters.com/Continental
FamPay|fin|fampay|https://jobs.lever.co/fampay
Commvault|it|commvault|https://job-boards.greenhouse.io/commvault
Netskope|it|netskope|https://job-boards.greenhouse.io/netskope
Western Digital|eng|wd|https://careers.smartrecruiters.com/WesternDigital
Mindtickle|it|mindtickle|https://jobs.lever.co/mindtickle
Nium|fin|nium|https://jobs.lever.co/nium
Snowflake|it|snowflake|https://jobs.ashbyhq.com/snowflake
Observe.AI|ai|observeai|https://job-boards.greenhouse.io/observeai
Experian|fin|experian|https://careers.smartrecruiters.com/Experian
HighRadius|it|highradius|https://job-boards.greenhouse.io/highradius
ixigo|tra|ixigo|https://careers.smartrecruiters.com/ixigo
Atlan|it|atlan|https://jobs.ashbyhq.com/atlan
AccorHotel (Novotel, ibis, Fairmont)|tra|accor|https://careers.smartrecruiters.com/AccorHotel
AECOM|real|aecom|https://careers.smartrecruiters.com/AECOM2
Turner & Townsend|real|turnertownsend|https://careers.smartrecruiters.com/TurnerTownsend
H&M|ret|hm|https://careers.smartrecruiters.com/HMGroup
NielsenIQ|it|nielseniq|https://careers.smartrecruiters.com/NielsenIQ
Pure Storage|it|purestorage|https://job-boards.greenhouse.io/purestorage
Wabtec|eng|wabtec|https://careers.smartrecruiters.com/Wabtec
AbbVie|phar|abbvie|https://careers.smartrecruiters.com/AbbVie
Hevo Data|it|hevodata|https://jobs.lever.co/hevodata
Coupang|ret|coupang|https://job-boards.greenhouse.io/coupang
Ethos Life|fin|ethoslife|https://job-boards.greenhouse.io/ethoslife
Anaplan|it|anaplan|https://job-boards.greenhouse.io/anaplan
Payoneer|fin|payoneer|https://job-boards.greenhouse.io/payoneer
Zenoti|it|zenoti|https://job-boards.greenhouse.io/zenoti
Version 1|it|version1|https://careers.smartrecruiters.com/Version1
Wise|fin|wise|https://careers.smartrecruiters.com/wise
Arista Networks|it|arista|https://careers.smartrecruiters.com/aristanetworks
LinkedIn|it|linkedin|https://careers.smartrecruiters.com/LinkedIn3
Smartsheet|it|smartsheet|https://job-boards.greenhouse.io/smartsheet
AlphaSense|ai|alphasense|https://job-boards.greenhouse.io/alphasense
Veeva Systems|phar|veeva|https://jobs.lever.co/veeva
Hitachi Solutions|it|hitachisolutions|https://careers.smartrecruiters.com/HitachiSolutions
Xometry|eng|xometry|https://job-boards.greenhouse.io/xometry
OneTrust|it|onetrust|https://job-boards.greenhouse.io/onetrust
Endava|it|endava|https://careers.smartrecruiters.com/Endava
Netradyne|ai|netradyne|https://job-boards.greenhouse.io/netradyne
ServiceTitan|it|servicetitan|https://jobs.ashbyhq.com/servicetitan
Roblox|med|roblox|https://job-boards.greenhouse.io/roblox
Saviynt|it|saviynt|https://jobs.lever.co/saviynt
HackerRank|it|hackerrank|https://job-boards.greenhouse.io/hackerrank
Truecaller|it|truecaller|https://job-boards.greenhouse.io/truecaller
Five9|it|five9|https://job-boards.greenhouse.io/five9
Scopely|med|scopely|https://job-boards.greenhouse.io/scopely
Astera Labs|eng|asteralabs|https://job-boards.greenhouse.io/asteralabs
Navan|tra|navan|https://job-boards.greenhouse.io/tripactions
Deliveroo|ret|deliveroo|https://job-boards.greenhouse.io/deliveroo
Nasuni|it|nasuni|https://job-boards.greenhouse.io/nasuni
JFrog|it|jfrog|https://job-boards.greenhouse.io/jfrog
Appian|it|appian|https://job-boards.greenhouse.io/appian
Kong|it|kong|https://jobs.ashbyhq.com/kong
JumpCloud|it|jumpcloud|https://jobs.lever.co/jumpcloud
OpenAI|ai|openai|https://jobs.ashbyhq.com/openai
Graphcore|ai|graphcore|https://job-boards.greenhouse.io/graphcore
SentinelOne|it|sentinelone|https://job-boards.greenhouse.io/sentinellabs
Sumo Logic|it|sumologic|https://job-boards.greenhouse.io/sumologic
Twilio|it|twilio|https://job-boards.greenhouse.io/twilio
Grab|tra|grab|https://careers.smartrecruiters.com/Grab
SGS|sci|sgs|https://careers.smartrecruiters.com/SGS
ClickHouse|it|clickhouse|https://jobs.ashbyhq.com/clickhouse
Druva|it|druva|https://job-boards.greenhouse.io/druva
Elastic|it|elastic|https://job-boards.greenhouse.io/elastic
Toast|it|toast|https://job-boards.greenhouse.io/toast
Anthropic|ai|anthropic|https://job-boards.greenhouse.io/anthropic
Turing|ai|turing|https://job-boards.greenhouse.io/turing
ZoomInfo|it|zoominfo|https://job-boards.greenhouse.io/zoominfo
Zuora|it|zuora|https://job-boards.greenhouse.io/zuora
Harness|it|harness|https://job-boards.greenhouse.io/harnessinc
Datadog|it|datadog|https://job-boards.greenhouse.io/datadog
Samsara|it|samsara|https://job-boards.greenhouse.io/samsara
Flexport|tra|flexport|https://job-boards.greenhouse.io/flexport
6sense|it|sixsense|https://job-boards.greenhouse.io/6sense
SpotDraft|it|spotdraft|https://jobs.ashbyhq.com/spotdraft
Ubisoft|med|ubisoft|https://careers.smartrecruiters.com/Ubisoft2
Coinbase|fin|coinbase|https://job-boards.greenhouse.io/coinbase
New Relic|it|newrelic|https://job-boards.greenhouse.io/newrelic
Yugabyte|it|yugabyte|https://job-boards.greenhouse.io/yugabyte
Turvo|tra|turvo|https://jobs.lever.co/turvo
Tenstorrent|ai|tenstorrent|https://job-boards.greenhouse.io/tenstorrent
Cerebras|ai|cerebras|https://jobs.ashbyhq.com/cerebras
Expeditors|tra|expeditors|https://careers.smartrecruiters.com/Expeditors
Roku|med|roku|https://job-boards.greenhouse.io/roku
Mixpanel|it|mixpanel|https://job-boards.greenhouse.io/mixpanel
Jumio|it|jumio|https://job-boards.greenhouse.io/jumio
Gainsight|it|gainsight|https://jobs.ashbyhq.com/gainsight
LaunchDarkly|it|launchdarkly|https://job-boards.greenhouse.io/launchdarkly
Outreach|it|outreach|https://jobs.lever.co/outreach
Agoda|tra|agoda|https://job-boards.greenhouse.io/agoda
BitGo|fin|bitgo|https://job-boards.greenhouse.io/bitgo
Crypto.com|fin|cryptocom|https://jobs.lever.co/crypto
Entain|med|entain|https://careers.smartrecruiters.com/Entain
Figma|it|figma|https://job-boards.greenhouse.io/figma`;
const SP='https://careers.sunpharma.com/job/',UL='https://careers.unilever.com/en/job/',VI='https://careers.vodafoneidea.com/job/',TM='https://careers.techmahindra.com/CurrentOpportunity.aspx',SL='https://www.sbilife.co.in/en/about-us/careers-opportunity',BE='https://bel-india.in/wp-content/uploads/2026/12/';
const HAND={
'Shiprocket':[['Lead - Public Relations','Gurugram','https://careers.shiprocket.in/jobs/lead-public-relations/'],['Senior DevOps Engineer','Gurugram','https://careers.shiprocket.in/jobs/senior-devops-engineer-fastrr/'],['Senior Software Engineer, Java backend','Gurugram','https://careers.shiprocket.in/jobs/senior-software-engineer-backend-developer-java-fastrr/'],['Video Editor','Gurugram','https://careers.shiprocket.in/jobs/video-editor-fastrr/'],['Associate Product Manager / Product Manager','Gurugram','https://careers.shiprocket.in/jobs/associate-product-manager-product-manager-fastrr/'],['Business Development Manager, sales','Gurugram','https://careers.shiprocket.in/jobs/business-development-manager-sales-fastrr/']],
'Sun Pharma':[['Senior Executive QA','Bengaluru','Bangalore-Senior-Executive-QA/61955044/'],['Technician','Halol','Halol-Technician/62727744/'],['Technician (Grade I)','Halol','Halol-Technician-%28Grade-I%29/62717844/'],['Management Associate (Grade 2)','Halol','Halol-Management-Associate-%28Grade-2%29/61941344/'],['Medical Coder, clinical trials','Gurugram','Gurgaon-Medical-Coder-%28Clinical-Trials%29/61998744/'],['Executive - Corporate Relations','Dewas','Dewas-Executive-Corporate-Relations/61965644/']].map(j=>[j[0],j[1],SP+j[2]]),
'Hindustan Unilever':[['Assistant Manager - IT Controls SME','Bengaluru',UL+'bengaluru/assistant-manager-it-controls-sme/34155/98568176624'],['Assistant CMI Manager, Performance Insights','Mumbai',UL+'mumbai/assistant-cmi-manager-performance-insights/34155/105000701392'],['Strategic Account Executive','Gurugram',UL+'gurgaon/strategic-account-executive/34155/105159811280'],['Assistant Finance Manager','Puducherry',UL+'pondi/assistant-finance-manager/34155/101749518800']],
'Vodafone Idea':[['Manager - Mass Distribution','Kolhapur',VI+'Kolhapur-Manager-Mass-Distribution-Maha/1461610433/'],['Manager - Mass Distribution','Chennai',VI+'Chennai-Manager-Mass-Distribution-Tami/1461604233/'],['Manager - Mass Distribution','Coimbatore',VI+'Coimbatore-Manager-Mass-Distribution-Tami/1461603833/'],['AGM - Area Sales','Agra',VI+'Agra-AGM-Area-Sales-Utta/1461683133/'],['Manager - Territory Sales','Bikaner',VI+'Bikaner-Manager-Territory-Sales-Raja/1461609333/']],
'Tech Mahindra':[['Delivery Manager (17 to 25 years)','Bengaluru',TM],['Senior Avaloq Tester / Developer (3 to 6 years)','Pune',TM],['Senior Software Engineer, Temenos (3 to 7 years)','Pune',TM],['Senior System Engineer (4 to 7 years)','Pune',TM]],
'Bharat Electronics (BEL)':[['Temporary Trainee Engineer-I (last date 6 January 2027)','Several sites',BE+'WEB_Advt_CBIC_25Posts_Final1.pdf','2027-01-06'],['Project Engineers (last date 5 January 2027)','Gujarat, Rajasthan',BE+'Advertisement-for-Website.pdf','2027-01-05'],['Director, DPSU Coordination Cell (last date 11 January 2027)','Bengaluru',BE+'Advertisement-for-the-Post-of-Director-DPSU-Coordination-Cell-DCC-1.pdf','2027-01-11']],
'SBI Life Insurance':[['Development Manager, agency','All India',SL],['Business Development Manager, bancassurance','All India',SL],['Zonal Area Manager, bancassurance','All India',SL],['Divisional Sales Manager, agency','All India',SL]],
"Zetwerk":[["Senior Role - Planning", "Bengaluru", "https://zetwerk.sensehq.com/careers/jobs/56520"], ["Assistant Manager - Hedging", "Bengaluru", "https://zetwerk.sensehq.com/careers/jobs/56602"], ["Safety Manager", "Bengaluru", "https://zetwerk.sensehq.com/careers/jobs/56345"], ["Senior Manager - Quality", "Bengaluru", "https://zetwerk.sensehq.com/careers/jobs/56388"], ["Manager - ERP Implementation, SCM", "Bengaluru", "https://zetwerk.sensehq.com/careers/jobs/56539"], ["Land Acquisition Manager", "Bengaluru, Delhi", "https://zetwerk.sensehq.com/careers/jobs/56492"], ["Sales Manager - Construction chemical", "Bengaluru and 6 other cities", "https://zetwerk.sensehq.com/careers/jobs/56564"], ["Executive / Senior Executive - Inside Sales", "Mumbai", "https://zetwerk.sensehq.com/careers/jobs/56369"], ["Key Account Manager - Industrials", "Delhi", "https://zetwerk.sensehq.com/careers/jobs/56477"], ["Project Manager - BESS", "Bihar Sharif", "https://zetwerk.sensehq.com/careers/jobs/56503"]],
"Acko":[["Sr. Associate OPD Claims", "Bengaluru", "https://careers.kula.ai/acko/64249-sr-associate-opd-claims?jobs=true"], ["Senior InfoSec Analyst", "Bengaluru", "https://careers.kula.ai/acko/57568-senior-infosec-analyst?jobs=true"], ["Senior Product Designer", "Bengaluru", "https://careers.kula.ai/acko/35085-senior-product-designer?jobs=true"], ["Manager - Taxation", "Bengaluru", "https://careers.kula.ai/acko/54794-manager-taxation?jobs=true"], ["Manager - Finance", "Bengaluru", "https://careers.kula.ai/acko/62713-manager-finance?jobs=true"], ["Manager - Reserving", "Bengaluru", "https://careers.kula.ai/acko/64340-manager-reserving?jobs=true"], ["Senior Manager - Business Finance", "Bengaluru", "https://careers.kula.ai/acko/53901-senior-manager-business-finance?jobs=true"], ["Credit Analyst", "Mumbai", "https://careers.kula.ai/acko/56291-credit-analyst?jobs=true"], ["City Lead - Mumbai", "Mumbai", "https://careers.kula.ai/acko/52926-city-lead-mumbai?jobs=true"]],
"Aragen Life Sciences":[["Senior Research Associate, Biology", "Hyderabad", "https://www.aragen.com/careers/career-opportunities/career-detail/?job_id=a69b2a58ea18c8"], ["Senior Research Associate, Formulations", "Hyderabad", "https://www.aragen.com/careers/career-opportunities/career-detail/?job_id=a69b8ef7a55b93"], ["Senior Research Associate, Chemical Development", "Hyderabad", "https://www.aragen.com/careers/career-opportunities/career-detail/?job_id=a69ba31d112305"], ["Associate Scientist, Chemical Development", "Hyderabad", "https://www.aragen.com/careers/career-opportunities/career-detail/?job_id=a69ba54963b6da"], ["Senior Executive, Custom Manufacturing", "Hyderabad", "https://www.aragen.com/careers/career-opportunities/career-detail/?job_id=a69b8f3e93a1ba"], ["Senior Executive, Chemical Development", "Hyderabad", "https://www.aragen.com/careers/career-opportunities/career-detail/?job_id=a69b8f4bb5b709"], ["Executive, Chemical Development", "Visakhapatnam", "https://www.aragen.com/careers/career-opportunities/career-detail/?job_id=a69ca26102492e"]],
"Upstox":[["Product Intern - CX", "Bengaluru", "https://upstox.com/careers/"], ["Associate Manager - Taxation", "Mumbai", "https://upstox.com/careers/"]],
"Spinny":[["Assistant Manager HR Operations", "Gurugram", "https://www.spinny.com/careers/"], ["Senior Product Manager", "Gurugram", "https://www.spinny.com/careers/"], ["Group Product Manager", "Gurugram", "https://www.spinny.com/careers/"], ["Group Product Manager, Autocar India", "Gurugram", "https://www.spinny.com/careers/"], ["Photo Editor (Autocar)", "Mumbai", "https://www.spinny.com/careers/"]],
"slice":[["Fraud Analyst", "Bengaluru", "https://careers.kula.ai/slice/50605-fraud-analyst?jobs=true"], ["AML Associate", "Bengaluru", "https://careers.kula.ai/slice/50616-aml-associate?jobs=true"], ["Management Auditor", "Bengaluru", "https://careers.kula.ai/slice/50604-management-auditor?jobs=true"], ["Senior Product Analyst", "Bengaluru", "https://careers.kula.ai/slice/50615-senior-product-analyst?jobs=true"], ["SRE 2", "Bengaluru", "https://careers.kula.ai/slice/50600-sre-2?jobs=true"], ["SRE 3", "Bengaluru", "https://careers.kula.ai/slice/50598-sre-3?jobs=true"], ["Assistant Manager - Operations", "Guwahati", "https://careers.kula.ai/slice/50609-assistant-manager-operations?jobs=true"], ["Branch Sales Manager", "India (remote)", "https://careers.kula.ai/slice/50614-branch-sales-manager?jobs=true"], ["Credit Manager", "India (remote)", "https://careers.kula.ai/slice/50612-credit-manager?jobs=true"], ["Branch Head", "India (remote)", "https://careers.kula.ai/slice/50617-branch-head?jobs=true"]],
"UltraTech Cement":[["Engineer / Senior Engineer / Assistant Manager, Project Electrical (last date 30 December 2026)", "Khor, Madhya Pradesh", "https://careers.adityabirla.com/job-search/job-details/ABG118448", "2026-12-30"], ["Mechanical, packing plant and ball mill (last date 8 January 2027)", "Surat", "https://careers.adityabirla.com/job-search/job-details/ABG116835", "2027-01-08"], ["Projects, civil (last date 24 January 2027)", "Guwahati", "https://careers.adityabirla.com/job-search/job-details/ABG112316", "2027-01-24"]],
"Hindalco Industries":[["Lead Planning (last date 30 December 2026)", "Vadodara", "https://careers.adityabirla.com/job-search/job-details/ABG117472", "2026-12-30"], ["Technical Service, customer (last date 30 December 2026)", "Vadodara", "https://careers.adityabirla.com/job-search/job-details/ABG116477", "2026-12-30"], ["Unit In-charge (last date 31 December 2026)", "Renusagar, Uttar Pradesh", "https://careers.adityabirla.com/job-search/job-details/ABG115858", "2026-12-31"], ["Stores Issues and Inventory Support (last date 9 January 2027)", "Nagpur", "https://careers.adityabirla.com/job-search/job-details/ABG118458", "2027-01-09"]],
"Grasim Industries":[["Unit Logistic Coordinator (last date 1 January 2027)", "Karwar", "https://careers.adityabirla.com/job-search/job-details/ABG118127", "2027-01-01"], ["Front Line Officer - Environment (last date 9 January 2027)", "Bharuch", "https://careers.adityabirla.com/job-search/job-details/ABG117172", "2027-01-09"], ["Front Line Officer - Accounts Payables (last date 31 January 2027)", "Nagda", "https://careers.adityabirla.com/job-search/job-details/ABG118437", "2027-01-31"], ["Section Head - Taxation (last date 5 January 2027)", "Nagda", "https://careers.adityabirla.com/job-search/job-details/ABG116464", "2027-01-05"], ["Central Demand Planning Executive, paints (last date 5 January 2027)", "Mumbai", "https://careers.adityabirla.com/job-search/job-details/ABG116958", "2027-01-05"], ["Area Franchisee Manager, paints (last date 28 February 2027)", "Jodhpur", "https://careers.adityabirla.com/job-search/job-details/ABG116655", "2027-02-28"]],
"Aditya Birla Capital":[["Customer Service Executive (last date 5 January 2027)", "Hisar", "https://careers.adityabirla.com/job-search/job-details/ABG117333", "2027-01-05"], ["Regional Customer Success Manager (last date 7 January 2027)", "Chennai", "https://careers.adityabirla.com/job-search/job-details/ABG118345", "2027-01-07"], ["CM - HDFC BB (last date 5 January 2027)", "Begusarai", "https://careers.adityabirla.com/job-search/job-details/ABG113276", "2027-01-05"], ["National Sales Manager - HDFC Securities (last date 28 February 2027)", "Mumbai", "https://careers.adityabirla.com/job-search/job-details/ABG118117", "2027-02-28"]],
"Hindustan Aeronautics (HAL)":[["Visiting Consultant, Medicine, Industrial Health Center (last date 5 January 2027)", "Bengaluru", "https://hal-india.co.in/career", "2027-01-05"]],
"Mahindra & Mahindra":[["Lead Engineer - Electrical & Electronics", "Chennai", "https://jobs.mahindracareers.com/job/Chennai-Lead-Engineer-Electrical-&-Electronics-Chen/1423346200/"], ["Lead Engineer Engines AD Gasoline", "Chennai", "https://jobs.mahindracareers.com/job/Chennai-Lead-Engineer-Engines-AD-Gasoline-Chen/1403155200/"], ["Senior Engineer - AT/AMT/DCT", "Chennai", "https://jobs.mahindracareers.com/job/Chennai-Senior-Engineer-ATAMTDCT-Chen/1444872500/"], ["Buyer - E&E1 SSU, AFS", "Mumbai", "https://jobs.mahindracareers.com/job/Mumbai-A_O-Buyer-E&E1-SSU%2C-AFS-MUM/1445247100/"], ["Manager - Buying", "Nashik", "https://jobs.mahindracareers.com/job/Nashik-Manager-Buying-Nash/1444864800/"], ["Manager - TPM & ME", "Chakan", "https://jobs.mahindracareers.com/job/Chakan-Manager-TPM-&-ME-Chak/1428437900/"], ["Deputy Manager - SCM Procurement", "Chakan", "https://jobs.mahindracareers.com/job/Chakan-Deputy-Manager-SCM-Procurement-Chak/1454092500/"]]};
const CO=[['top',['ಟಾಪ್ 100 ಕಂಪನಿಗಳು','Top 100 companies'],TOP],['st',['ಟಾಪ್ 100 ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು','Top 100 startups'],STARTUPS],['ot',['ಇತರ ಕಂಪನಿಗಳು','Other companies hiring'],OTHERS]].map(([id,t,s])=>({id,t,l:s.split('\n').map((x,i)=>{const[n,sec,k,u]=x.split('|'),o=OPENINGS[k],h=HAND[n];return{r:i+1,n,sec,u:u=='-'?'':u,n0:o?o.n:0,k0:o?o.k:0,jobs:o?o.jobs:h||[],hand:!o&&!!h}})}));
