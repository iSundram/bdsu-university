export const UNIVERSITY = {
  name: 'Babu Dinesh Singh University',
  short: 'BDSU',
  place: 'Garhwa, Jharkhand',
  motto: 'विद्याधनं सर्वधनप्रधानम्',
  mottoEn: 'Knowledge is the greatest of all wealth',
  estd: '2023',
  address: 'Farathiya, Garhwa, Jharkhand — 822114',
  phones: ['+91 96614 62506', '+91 92419 98498'],
  emails: ['enquiry@bdsu.ac.in', 'registrar.bdsu@gmail.com'],
  trust: 'Vananchal Educational and Welfare Trust',
  admissionLine: 'Admissions Open 2026–27',
  prospectus: 'https://bdsu.ac.in/wp-content/uploads/2026/09/BDSU-PROSPECTUS.pdf',
}

export type Faculty = {
  id: string
  name: string
  short: string
  blurb: string
  tone: 'green' | 'saffron' | 'mint' | 'lavender' | 'clay' | 'sky'
}

export const FACULTIES: Faculty[] = [
  { id: 'pharmacy', name: 'Faculty of Pharmacy', short: 'Pharmacy', blurb: 'Diploma to degree programmes in pharmaceutical sciences, backed by modern laboratories.', tone: 'green' },
  { id: 'engineering', name: 'Faculty of Engineering & Technology', short: 'Engineering & Technology', blurb: 'Civil, electrical, computer science, AI and cyber security — with diploma pathways.', tone: 'saffron' },
  { id: 'it', name: 'Faculty of Information Technology', short: 'Information Technology', blurb: 'BCA and MCA built around programming, data and applied computing.', tone: 'sky' },
  { id: 'science', name: 'Faculty of Science', short: 'Science', blurb: 'Physical, life and medical laboratory sciences across undergraduate and postgraduate study.', tone: 'mint' },
  { id: 'management', name: 'Faculty of Management Studies & Research', short: 'Management Studies', blurb: 'BBA and MBA with a focus on enterprise, leadership and decision-making.', tone: 'lavender' },
  { id: 'commerce', name: 'Faculty of Commerce', short: 'Commerce', blurb: 'B.Com. and M.Com. for careers in accountancy, finance and business.', tone: 'clay' },
  { id: 'arts', name: 'Faculty of Arts & Social Science', short: 'Arts & Social Science', blurb: 'Languages, economics, psychology and sociology — humanities with purpose.', tone: 'lavender' },
  { id: 'library', name: 'Faculty of Library Science', short: 'Library Science', blurb: 'B.Lib. and M.Lib. for the information and knowledge professions.', tone: 'sky' },
  { id: 'agriculture', name: 'Faculty of Agricultural Science & Forestry', short: 'Agricultural Science', blurb: 'B.Sc. (Hons.) Agriculture rooted in the land and the future of farming.', tone: 'green' },
  { id: 'homoeopathy', name: 'Faculty of Homoeopathy', short: 'Homoeopathy', blurb: 'BHMS and MD (Hom.) through Devki Mahaveer Homoeopathic Medical College.', tone: 'mint' },
  { id: 'dental', name: 'Faculty of Dental Science', short: 'Dental Science', blurb: 'BDS and MDS through Vananchal Dental College & Hospital, Garhwa.', tone: 'sky' },
  { id: 'nursing', name: 'Faculty of Nursing & Allied Health Science', short: 'Nursing & Allied Health', blurb: 'B.Sc. Nursing, GNM and ANM for compassionate, skilled care.', tone: 'clay' },
  { id: 'paramedical', name: 'Para Medical', short: 'Para Medical', blurb: 'Short, career-ready programmes in OT, DMLT, ECG, radiology and more.', tone: 'saffron' },
  { id: 'education', name: 'Faculty of Education, Yoga, Sports Science & Physical Education', short: 'Education & Sports', blurb: 'B.Ed. and D.El.Ed. for teachers, trainers and sports educators.', tone: 'mint' },
  { id: 'law', name: 'Faculty of Law', short: 'Law', blurb: 'LLB, BA LLB (Hons.) and BBA LLB (Hons.) for advocates of tomorrow.', tone: 'green' },
  { id: 'iti', name: 'ITI & Skill Development Centre', short: 'ITI & Skills', blurb: 'Hands-on vocational training and skill certifications for real jobs.', tone: 'clay' },
]

export type Level = 'UG' | 'PG' | 'Diploma' | 'Certificate'

export type Program = {
  name: string
  faculty: string
  level: Level
  duration: string
  code?: string
}

export const PROGRAMS: Program[] = [
  // Pharmacy
  { name: 'B.Pharm', faculty: 'pharmacy', level: 'UG', duration: '4 Years' },
  { name: 'B.Pharm (Lateral Entry)', faculty: 'pharmacy', level: 'UG', duration: '3 Years' },
  { name: 'D.Pharm', faculty: 'pharmacy', level: 'Diploma', duration: '2 Years' },
  // Engineering
  { name: 'B.Tech. Civil Engineering', faculty: 'engineering', level: 'UG', duration: '4 Years' },
  { name: 'B.Tech. Electrical & Electronics Engineering', faculty: 'engineering', level: 'UG', duration: '4 Years' },
  { name: 'B.Tech. Computer Science & Engineering', faculty: 'engineering', level: 'UG', duration: '4 Years' },
  { name: 'B.Tech. Artificial Intelligence', faculty: 'engineering', level: 'UG', duration: '4 Years' },
  { name: 'B.Tech. Cyber Security', faculty: 'engineering', level: 'UG', duration: '4 Years' },
  { name: 'B.Tech. Lateral Entry', faculty: 'engineering', level: 'UG', duration: '3 Years' },
  { name: 'Diploma in Civil Engineering', faculty: 'engineering', level: 'Diploma', duration: '3 Years' },
  { name: 'Diploma in Electrical & Electronics Engineering', faculty: 'engineering', level: 'Diploma', duration: '3 Years' },
  { name: 'Diploma in Computer Science & Engineering', faculty: 'engineering', level: 'Diploma', duration: '3 Years' },
  { name: 'Diploma in Electrical Engineering', faculty: 'engineering', level: 'Diploma', duration: '3 Years' },
  { name: 'Diploma in Mechanical', faculty: 'engineering', level: 'Diploma', duration: '3 Years' },
  { name: 'Diploma in Lateral Entry', faculty: 'engineering', level: 'Diploma', duration: '2 Years' },
  // IT
  { name: 'Bachelor of Computer Applications (BCA)', faculty: 'it', level: 'UG', duration: '3 Years' },
  { name: 'Master of Computer Applications (MCA)', faculty: 'it', level: 'PG', duration: '2 Years' },
  // Science
  { name: 'B.Sc. Mathematics', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'B.Sc. Chemistry', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'B.Sc. Physics', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'B.Sc. Botany', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'B.Sc. Zoology', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'B.Sc. Pathology', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'B.Sc. Biochemistry', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'B.Sc. Microbiology', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'B.Sc. MLT', faculty: 'science', level: 'UG', duration: '3 Years' },
  { name: 'M.Sc. Mathematics', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Chemistry', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Physics', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Botany', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Zoology', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. MLT', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Microbiology', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Biochemistry', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Physiology', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Medical Biochemistry', faculty: 'science', level: 'PG', duration: '2 Years' },
  { name: 'M.Sc. Medical Microbiology', faculty: 'science', level: 'PG', duration: '2 Years' },
  // Management
  { name: 'BBA', faculty: 'management', level: 'UG', duration: '3 Years' },
  { name: 'MBA', faculty: 'management', level: 'PG', duration: '2 Years' },
  // Commerce
  { name: 'B.Com.', faculty: 'commerce', level: 'UG', duration: '3 Years' },
  { name: 'M.Com.', faculty: 'commerce', level: 'PG', duration: '2 Years' },
  // Arts
  { name: 'B.A. Hindi', faculty: 'arts', level: 'UG', duration: '3 Years' },
  { name: 'B.A. English', faculty: 'arts', level: 'UG', duration: '3 Years' },
  { name: 'B.A. Sanskrit', faculty: 'arts', level: 'UG', duration: '3 Years' },
  { name: 'B.A. Economics', faculty: 'arts', level: 'UG', duration: '3 Years' },
  { name: 'B.A. Psychology', faculty: 'arts', level: 'UG', duration: '3 Years' },
  { name: 'B.A. Sociology', faculty: 'arts', level: 'UG', duration: '3 Years' },
  { name: 'M.A. Hindi', faculty: 'arts', level: 'PG', duration: '2 Years' },
  { name: 'M.A. English', faculty: 'arts', level: 'PG', duration: '2 Years' },
  { name: 'M.A. Sanskrit', faculty: 'arts', level: 'PG', duration: '2 Years' },
  { name: 'M.A. Economics', faculty: 'arts', level: 'PG', duration: '2 Years' },
  { name: 'M.A. Psychology', faculty: 'arts', level: 'PG', duration: '2 Years' },
  { name: 'M.A. Sociology', faculty: 'arts', level: 'PG', duration: '2 Years' },
  // Library
  { name: 'B.Lib.', faculty: 'library', level: 'UG', duration: '1 Year' },
  { name: 'M.Lib.', faculty: 'library', level: 'PG', duration: '1 Year' },
  // Agriculture
  { name: 'B.Sc. (Hons.) Agriculture', faculty: 'agriculture', level: 'UG', duration: '4 Years' },
  // Homoeopathy
  { name: 'BHMS', faculty: 'homoeopathy', level: 'UG', duration: '5.5 Years' },
  { name: 'MD (Hom.)', faculty: 'homoeopathy', level: 'PG', duration: '3 Years' },
  // Dental
  { name: 'BDS', faculty: 'dental', level: 'UG', duration: '5 Years' },
  { name: 'MDS', faculty: 'dental', level: 'PG', duration: '3 Years' },
  // Nursing
  { name: 'B.Sc. (Nursing)', faculty: 'nursing', level: 'UG', duration: '4 Years' },
  { name: 'G.N.M.', faculty: 'nursing', level: 'Diploma', duration: '3 Years' },
  { name: 'A.N.M.', faculty: 'nursing', level: 'Diploma', duration: '2 Years' },
  // Paramedical
  { name: 'Para-Medical in OT', faculty: 'paramedical', level: 'Diploma', duration: '2 Years' },
  { name: 'Para-Medical in DMLT', faculty: 'paramedical', level: 'Diploma', duration: '2 Years' },
  { name: 'Para-Medical in ECG', faculty: 'paramedical', level: 'Diploma', duration: '1 Year' },
  { name: 'Para-Medical in X-Ray', faculty: 'paramedical', level: 'Diploma', duration: '2 Years' },
  { name: 'Para-Medical in Sanitary Inspector', faculty: 'paramedical', level: 'Diploma', duration: '1 Year' },
  { name: 'Para-Medical in Ophthalmic Assistant', faculty: 'paramedical', level: 'Diploma', duration: '2 Years' },
  { name: 'Certificate in Dresser', faculty: 'paramedical', level: 'Certificate', duration: '6 Months' },
  // Education
  { name: 'B.Ed.', faculty: 'education', level: 'UG', duration: '2 Years' },
  { name: 'D.El.Ed.', faculty: 'education', level: 'Diploma', duration: '2 Years' },
  // Law
  { name: 'LLB', faculty: 'law', level: 'UG', duration: '3 Years' },
  { name: 'BBA LLB (Hons.)', faculty: 'law', level: 'UG', duration: '5 Years' },
  { name: 'BA LLB (Hons.)', faculty: 'law', level: 'UG', duration: '5 Years' },
  // ITI
  { name: 'ITI & Skill Development Programmes', faculty: 'iti', level: 'Certificate', duration: '6–24 Months' },
]

export type Notice = {
  title: string
  date: string
  category: 'Admission' | 'Notice' | 'Recruitment' | 'Event' | 'Examination'
  href?: string
}

const N = (url: string) => `https://bdsu.ac.in/${url}/`

export const NOTICES: Notice[] = [
  { title: 'Appointment for the post of Vice Chancellor & Chief Finance and Accounts Officer', date: '2026-09-01', category: 'Notice', href: N('2026/09/01/appointment-for-the-post-of-vice-chancellor-chief-finance-and-accounts-officer') },
  { title: 'Jharkhand Combined Entrance Competitive Examination Board — counselling notice', date: '2026-08-08', category: 'Admission', href: N('2026/08/08/jharkhand-combined-entrance-competitive-examination-board') },
  { title: 'Notice for appointment of Programme Officer under the National Service Scheme (NSS)', date: '2026-08-04', category: 'Notice', href: N('2026/08/04/notice-for-appointment-of-programme-officer-under-the-national-service-scheme-nss') },
  { title: 'One-Day Awareness Program on Road Safety at Babu Dinesh Singh University', date: '2026-06-19', category: 'Event', href: N('2026/06/19/one-day-awareness-program-on-road-safety-at-babu-dinesh-singh-university') },
  { title: 'BDSU to Celebrate 12th International Yoga Day on 21 June 2026', date: '2026-06-19', category: 'Event', href: N('2026/06/19/bdsu-to-celebrate-12th-international-yoga-day-on-21-june-2026') },
  { title: 'Rescheduling of Holiday on Account of Bakrid', date: '2026-05-26', category: 'Notice', href: N('2026/05/26/rescheduling-of-holiday-on-account-of-bakrid') },
  { title: 'Advertisement for recruitment of faculties in Faculty of Agriculture Science and Forestry', date: '2026-04-14', category: 'Recruitment', href: N('2026/04/14/advertisement-for-recruitment-of-faculties-in-faculty-of-argiculture-science-and-forestry') },
  { title: 'Notification — Fee Structure and Waiver', date: '2026-04-10', category: 'Admission', href: N('2026/04/10/notification-fee_strucure-and-waiver') },
  { title: 'Recruitment Notice: Academic & Administrative Roles (Deadline: Jan 24, 2026)', date: '2025-12-31', category: 'Recruitment', href: N('2025/12/31/recruitment-notice-babu-dinesh-singh-university-invites-applications-for-academic-administrative-roles-deadline-jan-24-2026') },
  { title: 'Corrigendum in Advertisement No. BDSU/R/168/25 — addition of posts', date: '2025-12-30', category: 'Recruitment', href: N('2025/12/30/regarding-corrigendum-in-advertisement-no-bdsu-r-168-25') },
  { title: 'Fee Structure — BDS Course', date: '2025-12-20', category: 'Admission', href: N('2025/12/20/fee-stucture-bds-course') },
  { title: 'Document Verification & Confirmation of Admission — BDS, Session 2025–26', date: '2025-12-11', category: 'Admission', href: N('2025/12/11/document-verification-confirmation-of-admission-for-bds-course-session-2025-26-at-vananchal-denatal-college-hospital-garhwa-jharkhand') },
  { title: 'Document Verification & Confirmation of Admission — BHMS, Session 2025–26', date: '2025-12-11', category: 'Admission', href: N('2025/12/11/document-verification-confirmation-of-admission-for-bhms-course-session-2025-26-at-devki-mahavir-homeopathic-medical-college-research-hospital-garhwa-jharkhand') },
  { title: 'Walk-in Interview (Offline/Online) — Department of Pharmacy', date: '2025-10-07', category: 'Recruitment', href: N('2025/10/07/walk-in-interview-offline-online-mode-for-department-of-pharmacy-inverviews-date-09-10-2025') },
  { title: 'B.Sc. Nursing Admission Open for 2025–2029 at Vananchal College', date: '2025-09-27', category: 'Admission', href: N('2025/09/27/b-sc-nursing-admission-open-for-2025-2029-at-vananchal-college') },
  { title: 'ANM Course Fee Structure 2025–27', date: '2025-09-27', category: 'Admission', href: N('2025/09/27/anm-course-fee-structure-2025-27') },
  { title: 'Vananchal College of Nursing — GNM Course Fee & Admission Guidelines', date: '2025-09-27', category: 'Admission', href: N('2025/09/27/vananchal-college-of-nursing-gnm-course-fee-admission-guidelines') },
  { title: 'Schedule of Direct Admission in LAW (Last date: 14-08-2025)', date: '2025-04-28', category: 'Admission', href: N('2025/04/28/the-schedule-of-direct-admission-in-law') },
  { title: 'Recruitment of Teaching and Non-Teaching Staff — Engineering, IT & Management', date: '2025-04-28', category: 'Recruitment', href: N('2025/04/28/recruitment-of-teaching-and-non-teaching-staffs-for-engineering-and-technologyit-management') },
  { title: 'Apply for positions in the Department of Pharmacy', date: '2025-02-28', category: 'Recruitment', href: N('2025/02/28/apply-for-the-different-position-in-the-department-of-pharmacy') },
]

export type NewsItem = {
  title: string
  date: string
  excerpt: string
  image: string
  tag: string
}

export const NEWS: NewsItem[] = [
  {
    title: 'Vishwakarma Puja Celebrated with Devotion and Enthusiasm at BDSU',
    date: '2026-09-17',
    excerpt: 'Campus workshops, laboratories and offices came together in a day of gratitude for the tools that build the future.',
    image: '/assets/event-1.jpg',
    tag: 'Campus',
  },
  {
    title: 'Law Department Secures First Place in Awareness Drama Competition',
    date: '2026-08-21',
    excerpt: 'Our law students took the stage to champion social awareness and came home with the top prize.',
    image: '/assets/event-2.jpg',
    tag: 'Achievement',
  },
  {
    title: '5,000 Fruit-bearing and Eco-friendly Saplings Planted across Campus',
    date: '2026-07-26',
    excerpt: 'A greener Garhwa takes root — students, faculty and the Vananchal Educational and Welfare Trust planted together.',
    image: '/assets/event-3.jpg',
    tag: 'Sustainability',
  },
  {
    title: 'Pharmacy Department Holds Speech Competition on Drug De-addiction',
    date: '2026-06-12',
    excerpt: 'Vananchal College of Science hosted a powerful afternoon of student voices on health and community.',
    image: '/assets/event-4.jpg',
    tag: 'Community',
  },
  {
    title: 'BDSU Merit Scholarship Test 2026 Conducted Successfully',
    date: '2026-03-15',
    excerpt: 'Hundreds of aspirants from across Jharkhand appeared for the merit scholarship examination on campus.',
    image: '/assets/event-5.jpg',
    tag: 'Admissions',
  },
  {
    title: 'First Death Anniversary of VEWT’s First Chairperson Observed with Reverence',
    date: '2026-02-17',
    excerpt: 'The university remembered a founding vision with a commemorative gathering of staff, students and family.',
    image: '/assets/event-6.jpg',
    tag: 'Legacy',
  },
]

export const STATS = [
  { value: 16, suffix: '', label: 'Faculties & Schools' },
  { value: 70, suffix: '+', label: 'Academic Programmes' },
  { value: 10, suffix: '', label: 'Council Recognitions' },
  { value: 5000, suffix: '+', label: 'Saplings Planted' },
]

export const APPROVALS = [
  { name: 'University Grants Commission', src: '/assets/council-ugc.png' },
  { name: 'All India Council for Technical Education', src: '/assets/council-aicte.png' },
  { name: 'Dental Council of India', src: '/assets/council-dci.png' },
  { name: 'National Commission for Homoeopathy', src: '/assets/council-nch.png' },
  { name: 'Pharmacy Council of India', src: '/assets/council-pci.png' },
  { name: 'Bar Council of India', src: '/assets/council-bci.png' },
  { name: 'NCTE', src: '/assets/council-ncte.jpg' },
  { name: 'National Medical Commission', src: '/assets/council-nmc.png' },
  { name: 'Jharkhand Private Universities Regulatory Commission', src: '/assets/council-jpc.jpg' },
  { name: 'Government of Jharkhand', src: '/assets/council-jharkhand.png' },
]

export const TESTIMONIALS = [
  {
    quote: 'Awesome experience, I am gaining here at Babu Dinesh Singh University, Garhwa. A great education point in Garhwa for all including the socially backward and deprived. The best university for Pharmacy education — the campus itself is exceptional.',
    name: 'Komal Gupta',
    role: 'Student, Faculty of Pharmacy',
  },
  {
    quote: 'Best university at Garhwa. I am overwhelmed and feel proud studying here. The campus is excellent and has Wi-Fi, hostel and playground facilities. The experience here is great and I am grateful for the opportunity.',
    name: 'Nitish Chaudhary',
    role: 'Student',
  },
  {
    quote: 'I am grateful for the wonderful course I am pursuing here. I am fully satisfied with the faculty, the way they explain in classrooms and practicals, and the infrastructure is sufficient for our courses.',
    name: 'Rohit Kumar Bharti',
    role: 'Student',
  },
]

export const LEADERSHIP = [
  { name: 'Mr. Dinesh Prasad Singh', role: 'Chancellor', note: 'Vananchal Educational and Welfare Trust' },
  { name: 'Prof. (Dr.) M. K. Singh', role: 'Vice-Chancellor', email: 'vc@bdsu.ac.in' },
  { name: 'Prof. (Dr.) Ajay Bhushan Prasad', role: 'Registrar', email: 'registrar@bdsu.ac.in' },
  { name: 'Dr. Lalan Kumar', role: 'Controller of Examinations', email: 'coe@bdsu.ac.in' },
  { name: 'Shri Subhash Kumar', role: 'Chief Executive Officer, VEWT', email: 'ceo@bdsu.ac.in' },
]

export const DIRECTORY = [
  { name: 'Prof. (Dr.) M. K. Singh', role: 'Vice-Chancellor', email: 'vc@bdsu.ac.in' },
  { name: 'Prof. (Dr.) Ajay Bhushan Prasad', role: 'Registrar', email: 'registrar@bdsu.ac.in' },
  { name: 'Dr. Lalan Kumar', role: 'Controller of Examinations', email: 'coe@bdsu.ac.in' },
  { name: 'Shri Subhash Kumar', role: 'CEO, VEWT', email: 'ceo@bdsu.ac.in' },
  { name: 'Mr. Keshari Kumar', role: 'Dy. Registrar (Admission & HR)', email: 'dy.registrar_hr@bdsu.ac.in' },
  { name: 'Mr. Rakesh Kumar', role: 'Assistant Registrar (Examination)', email: 'assistantregistrar_ex@bdsu.ac.in' },
  { name: 'Mr. Santosh Kumar', role: 'Assistant Registrar (Establishment)', email: 'asst_registrar@bdsu.ac.in' },
  { name: 'Mr. Mukul Shrivastava', role: 'Assistant Registrar (Finance & Accounts)', email: 'ar_fin@bdsu.ac.in' },
  { name: 'Mr. Shashikant Verma', role: 'Assistant Registrar', email: 'assistantregistrar@bdsu.ac.in' },
  { name: 'Mr. Santosh Kumar Thakur', role: 'Assistant, Registrar Office', email: 'ar_office@bdsu.ac.in' },
  { name: 'Dr. Pankaj Kumar', role: 'Dean, Faculty of Engineering & Technology', email: 'dean_engeering@bdsu.ac.in' },
  { name: 'Dr. Manish Dubey', role: 'Dean, Faculty of Pharmacy', email: 'fo_pharmacy@bdsu.ac.in' },
  { name: 'Dr. Umashankar Mishra', role: 'Principal, Devki Mahaveer Homoeopathic Medical College', email: 'homo_medical@bdsu.ac.in' },
]

export const GALLERY = [
  { src: '/assets/campus-admin.jpg', caption: 'Administrative Block, BDSU Garhwa', tall: true },
  { src: '/assets/campus-ground.jpg', caption: 'Campus greens and pathways', tall: false },
  { src: '/assets/banner-campus.jpg', caption: 'Campus life at BDSU', tall: false },
  { src: '/assets/event-1.jpg', caption: 'Vishwakarma Puja 2026', tall: false },
  { src: '/assets/event-3.jpg', caption: '5,000 saplings plantation drive', tall: true },
  { src: '/assets/event-5.jpg', caption: 'Merit Scholarship Test 2026', tall: false },
  { src: '/assets/event-2.jpg', caption: 'Law department drama competition', tall: false },
  { src: '/assets/banner-college.jpg', caption: 'Constituent colleges across Garhwa', tall: false },
]

export const ADMISSION_STEPS = [
  { n: '01', title: 'Choose your programme', text: 'Browse 16 faculties and 70+ programmes, then check eligibility and fees in the prospectus.' },
  { n: '02', title: 'Apply online or on campus', text: 'Complete the admission form, upload documents and submit at the university or a constituent college.' },
  { n: '03', title: 'Verification & counselling', text: 'Documents are verified and merit lists are published for each programme and category.' },
  { n: '04', title: 'Confirm your seat', text: 'Pay the applicable fee, collect your enrolment number and join the BDSU community.' },
]

export const FAQS = [
  { q: 'When was BDSU established?', a: 'Babu Dinesh Singh University was established on 17 February 2023 under the Babu Dinesh Singh University Act, 2022 (Jharkhand Act No. 06, 2023), notified by the Government of Jharkhand.' },
  { q: 'Where is the campus located?', a: 'The university is at Farathiya, Garhwa, Jharkhand — 822114. Constituent and affiliated colleges operate across Garhwa district.' },
  { q: 'How do I apply for admission?', a: 'Applications can be submitted online or offline. Download the prospectus and admission form, prepare your documents, and follow the admission process and guidelines.' },
  { q: 'Are the programmes recognised?', a: 'Programmes are aligned with the relevant statutory councils including UGC, AICTE, PCI, DCI, NCH, BCI, NCTE and NMC. The full list of approvals is available in the Recognition & Approvals section.' },
  { q: 'Is there a scholarship or fee waiver?', a: 'Yes. The university notifies fee structures and waivers from time to time, including the BDSU Merit Scholarship Test. See the latest notices for current details.' },
]
