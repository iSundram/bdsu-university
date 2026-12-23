export type IntakeRow = {
  level: 'UG' | 'PG' | 'Diploma'
  programme: string
  programmeGroup: string
  intake: number
  status: 'Approved'
}

export const AICTE_EOA = {
  authority: 'All India Council for Technical Education (AICTE)',
  academicYear: '2025–26',
  reference: 'F.No. Eastern/1-44643790847/2025/EOA',
  approvalDate: '20 March 2025',
  permanentId: '1-43750632243',
  applicationId: '1-44643790847',
  institutionType: 'State Private University',
  region: 'Eastern',
  yearOfEstablishment: '2023',
  society: 'Vananchal Educational & Welfare Trust',
  address: 'Farathiya, PO – Hoor, Garhwa, Jharkhand – 822114',
  intake: [
    { level: 'Diploma', programme: 'Civil Engineering', programmeGroup: 'Engineering & Technology', intake: 60, status: 'Approved' },
    { level: 'Diploma', programme: 'Computer Science & Engineering', programmeGroup: 'Engineering & Technology', intake: 120, status: 'Approved' },
    { level: 'Diploma', programme: 'Electrical & Electronics Engineering', programmeGroup: 'Engineering & Technology', intake: 60, status: 'Approved' },
    { level: 'Diploma', programme: 'Electrical Engineering', programmeGroup: 'Engineering & Technology', intake: 60, status: 'Approved' },
    { level: 'Diploma', programme: 'Mechanical Engineering', programmeGroup: 'Engineering & Technology', intake: 60, status: 'Approved' },
    { level: 'UG', programme: 'Artificial Intelligence (AI)', programmeGroup: 'Engineering & Technology', intake: 60, status: 'Approved' },
    { level: 'UG', programme: 'Civil Engineering', programmeGroup: 'Engineering & Technology', intake: 60, status: 'Approved' },
    { level: 'UG', programme: 'Computer Science & Engineering', programmeGroup: 'Engineering & Technology', intake: 120, status: 'Approved' },
    { level: 'UG', programme: 'Cyber Security', programmeGroup: 'Engineering & Technology', intake: 60, status: 'Approved' },
    { level: 'UG', programme: 'Electrical & Electronics Engineering', programmeGroup: 'Engineering & Technology', intake: 60, status: 'Approved' },
    { level: 'PG', programme: 'MBA', programmeGroup: 'Management', intake: 120, status: 'Approved' },
    { level: 'PG', programme: 'MCA', programmeGroup: 'Computer Applications', intake: 120, status: 'Approved' },
    { level: 'UG', programme: 'BBA', programmeGroup: 'Management', intake: 120, status: 'Approved' },
    { level: 'UG', programme: 'BCA', programmeGroup: 'Computer Applications', intake: 120, status: 'Approved' },
  ] as IntakeRow[],
  notes: [
    'Approval of BBA / BCA / BMS courses is on “as is where is” basis; intake approved is subject to the approval of the concerned university.',
    'Reservation policy of the Central Government (including EWS) / respective State Government applies to all programmes.',
    'Internship is mandatory for all admitted students.',
  ],
}

export const CONSTITUENT_UNITS = [
  {
    name: 'Vananchal Dental College & Hospital',
    programmes: ['BDS', 'MDS'],
    tag: 'Dental',
    description: 'A full dental teaching hospital with OPD services and clinical training for undergraduate and postgraduate dental students.',
    tone: 'sky',
  },
  {
    name: 'Devki Mahaveer Homoeopathic Medical College & Research Hospital',
    programmes: ['BHMS', 'MD (Hom.)'],
    tag: 'Homoeopathy',
    description: 'Homoeopathic medical education and research with an attached hospital for supervised clinical practice.',
    tone: 'mint',
  },
  {
    name: 'Vananchal College of Science',
    programmes: ['B.Sc. MLT', 'M.Sc. MLT'],
    tag: 'Allied Health',
    description: 'Laboratory and medical technology programmes that prepare students for diagnostic and research careers.',
    tone: 'lav',
  },
  {
    name: 'Faculty of Pharmacy',
    programmes: ['B.Pharm', 'B.Pharm (Lateral)', 'D.Pharm'],
    tag: 'Pharmacy',
    description: 'Pharmaceutical sciences education with modern laboratories and industry-aligned practical training.',
    tone: 'yellow',
  },
  {
    name: 'Vananchal College & School of Nursing',
    programmes: ['ANM', 'GNM', 'B.Sc. (Nursing)'],
    tag: 'Nursing',
    description: 'Nursing education focused on compassionate, skilled and evidence-based patient care.',
    tone: 'sky',
  },
  {
    name: 'Vananchal Institute of Health Education & Research',
    programmes: ['DMLT', 'OT', 'X-Ray', 'ECG', 'DOA', 'DSI', 'Dresser'],
    tag: 'Paramedical',
    description: 'Short, career-ready paramedical programmes that form the backbone of modern medical science.',
    tone: 'mint',
  },
  {
    name: 'Faculty of Engineering & Technology',
    programmes: ['B.Tech.', 'Diploma', 'ITI'],
    tag: 'Engineering',
    description: 'Civil, electrical, computer science, AI, cyber security and diploma pathways with skill-based ITI trades.',
    tone: 'lav',
  },
  {
    name: 'Faculty of Management Studies & Research',
    programmes: ['BBA', 'MBA'],
    tag: 'Management',
    description: 'Management education built around enterprise, leadership and real-world decision-making.',
    tone: 'yellow',
  },
  {
    name: 'Faculty of Law',
    programmes: ['LLB', 'BA LLB (Hons.)', 'BBA LLB (Hons.)'],
    tag: 'Law',
    description: 'Legal education grounded in constitutional values, advocacy skills and professional ethics.',
    tone: 'sky',
  },
  {
    name: 'Faculty of Agricultural Science & Forestry',
    programmes: ['B.Sc. (Hons.) Agriculture'],
    tag: 'Agriculture',
    description: 'Agricultural science, sustainability and field-based learning for the future of farming.',
    tone: 'mint',
  },
]

export const PROSPECTUS_FEATURES = [
  { title: 'Career-defining curriculum', text: 'Programmes designed around current industry, healthcare and public-service needs.' },
  { title: 'Scholarships & fee support', text: 'Merit scholarships, fee waivers and support for socially disadvantaged students.' },
  { title: 'Experienced faculty', text: 'Qualified, experienced and motivated teachers who mentor beyond the classroom.' },
  { title: 'Modern laboratories', text: 'Well-equipped labs for pharmacy, science, engineering, nursing and paramedical training.' },
  { title: 'Knowledge bank', text: 'A growing library of books, journals and digital resources for every faculty.' },
  { title: 'Student support', text: 'Counselling, grievance redressal, anti-ragging and equal-opportunity cells.' },
  { title: 'Hostel & transport', text: 'Separate hostels for boys and girls, with transport links to Garhwa town and nearby areas.' },
  { title: 'Sports & wellness', text: 'Outdoor and indoor sports, yoga centre and fitness facilities.' },
  { title: 'Industry visits & training', text: 'Training and placement cell, industry visits, internships and skill modules.' },
  { title: 'Green campus', text: 'A lush green, Wi-Fi enabled campus with over 5,000 saplings planted.' },
  { title: 'Healthcare access', text: 'On-campus medical support and attached teaching hospitals.' },
  { title: 'Clubs & culture', text: 'NCC, NSS, cultural festivals, competitions and student-led initiatives.' },
]

export const INFRASTRUCTURE = [
  { name: 'Smart Classrooms', text: 'Spacious, well-lit classrooms with modern teaching aids.', tone: 'mint' },
  { name: 'Library', text: 'Books, references, journals and digital learning resources.', tone: 'lav' },
  { name: 'Computer Centre', text: 'Computer labs with internet access for IT and engineering students.', tone: 'yellow' },
  { name: 'Wi-Fi Campus', text: 'Campus-wide connectivity for learning anywhere on site.', tone: 'sky' },
  { name: 'Hostels', text: 'Separate boys’ and girls’ accommodation with study spaces.', tone: 'mint' },
  { name: 'Teaching Hospitals', text: 'Dental, homoeopathic and health facilities for clinical training.', tone: 'lav' },
  { name: 'Playground & Sports', text: 'Outdoor grounds and indoor sports facilities.', tone: 'yellow' },
  { name: 'SBI ATM & Services', text: 'Banking access and daily conveniences on campus.', tone: 'sky' },
]

export const PLACEMENT_MODULES = [
  'Time management',
  'Body language & communication',
  'Interview skills',
  'Resume writing',
  'Group discussion',
  'Aptitude & reasoning',
  'Presentation skills',
  'Industry etiquette',
]

export const RECRUITER_LOGOS = ['Cipla', 'FedEx', 'HCL', 'Justdial', 'Blinkit', 'Ola']

export const PROSPECTUS_MESSAGES = [
  {
    name: 'Shri Dinesh Prasad Singh',
    role: 'Chancellor',
    quote: 'Education is the passport to the future, for tomorrow belongs to those who prepare for it today.',
    text: 'It is my proud privilege to welcome you to Babu Dinesh Singh University — a place where knowledge is cultivated and aspirations find wings. Our university is committed to academic excellence, innovation and research with a global perspective.',
  },
  {
    name: 'Prof. (Dr.) M. K. Singh',
    role: 'Vice-Chancellor',
    quote: 'Our mission is to nurture learners who make a meaningful impact on society.',
    text: 'We work collectively to foster critical thinking, creativity and social responsibility. Our dedicated faculty, staff and students continue to set new milestones in teaching, research and community engagement.',
  },
  {
    name: 'Prof. (Dr.) Ajay Bhushan Prasad',
    role: 'Registrar',
    quote: 'Learning should be continuous — and cross all borders.',
    text: 'We believe education is not just a means to a degree but a transformative journey that prepares individuals to face the challenges of a dynamic world.',
  },
]

export type DisclosureGroup = {
  title: string
  note?: string
  items: { label: string; value: string; to?: string; href?: string; status?: 'Available' | 'N/A' }[]
}

export const DISCLOSURE: DisclosureGroup[] = [
  {
    title: 'About the HEI',
    items: [
      { label: 'About Us: Overview', value: 'View', to: '/about' },
      { label: 'Act and Statutes / MoA', value: 'View', to: '/about' },
      { label: 'Institutional Development Plan', value: 'View', to: '/prospectus' },
      { label: 'Constituent Units / Affiliated Colleges', value: 'View', to: '/prospectus#colleges' },
      { label: 'Accreditation / Ranking status (NAAC, NBA, NIRF)', value: 'View', to: '/about' },
      { label: 'Recognition / Approval', value: 'View', to: '/about' },
      { label: 'Annual Reports', value: 'View', to: '/notices' },
      { label: 'Annual Accounts including Balance Sheet', value: 'View', to: '/disclosure' },
      { label: 'Sponsoring Body Details — Vananchal Educational & Welfare Trust', value: 'View', to: '/about' },
    ],
  },
  {
    title: 'Administration',
    note: 'Profiles with contact details of university authorities.',
    items: [
      { label: 'Chancellor — Shri Dinesh Prasad Singh', value: 'chancellor@bdsu.ac.in · 87898 34851' },
      { label: 'Pro-Chancellor', value: 'N/A', status: 'N/A' },
      { label: 'Vice-Chancellor — Prof. (Dr.) M. K. Singh', value: 'vc@bdsu.ac.in · 92419 97668' },
      { label: 'Pro-Vice-Chancellor', value: 'N/A', status: 'N/A' },
      { label: 'Registrar — Prof. (Dr.) Ajay Bhushan Prasad', value: 'registrar@bdsu.ac.in · 92419 98498' },
      { label: 'Finance Officer — Mr. Arvind Kumar Dubey', value: 'ar_fin@bdsu.ac.in · 82106 14531' },
      { label: 'Controller of Examination — Dr. Lalan Kumar', value: 'coe@bdsu.ac.in · 83401 00082' },
      { label: 'Chief Vigilance Officer', value: 'N/A', status: 'N/A' },
      { label: 'Ombudsperson — Sri Ashok Kumar Pathak', value: 'pathak.ashok1@gmail.com · 94311 71928' },
      { label: 'Chief Executive Officer — Shri Subhash Kumar', value: 'ceo@bdsu.ac.in' },
      { label: 'Executive Council / Board of Governors', value: 'View', to: '/about' },
      { label: 'Board of Management, Academic Council & Board of Studies', value: 'View', to: '/about' },
      { label: 'Internal Complaint Committee', value: 'View', to: '/contact' },
      { label: 'Academic Leadership — Deans & Principals', value: 'View', to: '/about' },
    ],
  },
  {
    title: 'Academics',
    items: [
      { label: 'Details of Academic Programmes', value: 'View', to: '/academics' },
      { label: 'Academic Calendar', value: 'View', to: '/notices' },
      { label: 'Statutes / Ordinances — Academics & Examinations', value: 'View', to: '/about' },
      { label: 'Schools, Departments & Centres', value: 'View', to: '/academics' },
      { label: 'Faculty / Staff Details', value: 'View', to: '/contact' },
      { label: 'Internal Quality Assurance Cell (IQAC)', value: 'View', to: '/about' },
      { label: 'Library', value: 'View', to: '/campus' },
      { label: 'Academic Collaborations (MoUs)', value: 'View', to: '/about' },
      { label: 'Prospectus (including fee structure)', value: 'View', to: '/prospectus' },
    ],
  },
  {
    title: 'Admission & Fees',
    items: [
      { label: 'Admission Process and Guidelines', value: 'View', to: '/admissions' },
      { label: 'Fee Structure & Notifications', value: 'View', to: '/notices' },
      { label: 'Fee Refund Policy', value: 'View', to: '/admissions' },
    ],
  },
  {
    title: 'Research',
    items: [
      { label: 'Research & Development Cell', value: 'View', to: '/about' },
      { label: 'Incubation Centre / Start-ups / Entrepreneurship Cell', value: 'View', to: '/campus' },
      { label: 'Central Facilities', value: 'View', to: '/campus' },
    ],
  },
  {
    title: 'Student Life',
    items: [
      { label: 'Sports Facilities', value: 'View', to: '/campus' },
      { label: 'NCC / NSS', value: 'N/A', status: 'N/A' },
      { label: 'Hostel Details', value: 'View', to: '/campus' },
      { label: 'Placement Cell & Activities', value: 'View', to: '/campus' },
      { label: 'Student Grievance Redressal Committee (SGRC) & Ombudsperson', value: 'pathak.ashok1@gmail.com · 94311 71928' },
      { label: 'Health Facilities', value: 'View', to: '/campus' },
      { label: 'Internal Complaint Committee', value: 'View', to: '/contact' },
      { label: 'Anti-Ragging Cell', value: 'View', to: '/contact' },
      { label: 'Equal Opportunity Cell', value: 'View', to: '/contact' },
      { label: 'Socio-Economically Disadvantaged Groups Cell (SEDG)', value: 'View', to: '/contact' },
      { label: 'Facilities for Differently-Abled', value: 'View', to: '/campus' },
    ],
  },
  {
    title: 'Alumni',
    items: [{ label: 'Alumni Association with details', value: 'View', to: '/about' }],
  },
  {
    title: 'Information Corner',
    items: [
      { label: 'RTI Cell — Central Public Information Officer (CPIO)', value: 'View', to: '/contact' },
      { label: 'Circulars & Notices', value: 'View', to: '/notices' },
      { label: 'Announcements', value: 'View', to: '/notices' },
      { label: 'Newsletters', value: 'View', to: '/notices' },
      { label: 'News, Recent Events & Achievements', value: 'View', to: '/notices' },
      { label: 'Job Openings', value: 'View', to: '/notices' },
      { label: 'Reservation Roster', value: 'View', to: '/notices' },
      { label: 'Study in India', value: 'View', to: '/admissions' },
      { label: 'Admission Procedure for International Students', value: 'View', to: '/admissions' },
    ],
  },
  {
    title: 'Picture Gallery & Contact',
    items: [
      { label: 'Photo Gallery', value: 'View', to: '/campus' },
      { label: 'Contact Us — Phone, Email, Address & Location Map', value: 'View', to: '/contact' },
      { label: 'Telephone Directory', value: 'View', to: '/contact' },
    ],
  },
]

export const PROSPECTUS_HIGHLIGHTS = [
  { value: '16', label: 'Faculties & Schools' },
  { value: '70+', label: 'Academic Programmes' },
  { value: '10', label: 'Council Recognitions' },
  { value: '5,000+', label: 'Saplings Planted' },
]
