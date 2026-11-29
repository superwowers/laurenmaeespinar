const B = import.meta.env.BASE_URL;
export const LINKS = {
  github: 'https://github.com/superwowers',
  linkedin: 'https://www.linkedin.com/in/lauren-mae-espinar-1338b1440',
  acesLive: 'https://aces.lms-edu.app/',
  email: 'laurenmaeespinar0108@gmail.com',
  instagram: 'https://www.instagram.com/_laurenmaww/',
  facebook: 'https://www.facebook.com/laurenmawii',
};

export const personalInfo = {
  name: 'Lauren Mae Espinar',
  status: '4th-year BSCS student · open to internships',
  headline: ['Aspiring software engineer'],
  intro:
    'I build websites and web apps, from the frontend people see to the backend behind it. I add AI where it helps, and I test everything by hand until it holds up.',
};

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/* ---------- How they work ---------- */
export const howItWorks = [
  {
    id: 'aces',
    tab: 'ACES · portals',
    steps: [
      ['Login', 'Everyone signs in from one login page and lands in the portal for their role.'],
      ['System admin', 'Looks after the whole platform: administrator accounts, settings, announcements, reports and AI usage.'],
      ['Admin', 'Manages the student and teacher accounts, programs, curriculum, sections and rosters, approves the grades teachers submit, and closes each semester to open the next.'],
      ['Teacher', 'Adds lessons, quizzes and activities for students, then grades their work and submits the grades to the admin.'],
      ['Student', 'Takes the quizzes, completes the activities and follows grades and notifications. Criminology students also practise with the AI interrogation.'],
    ],
    snippet:
      'login -> system admin -> admin -> teacher -> student\ngrades: teacher grades students -> submits to admin -> admin approves -> permanent academic record\nsemester: admin closes the 1st semester -> the 2nd semester opens',
    actions: [{ label: 'Open the live site ↗', href: LINKS.acesLive }],
  },
  {
    id: 'quiz',
    tab: 'AI quiz generator',
    steps: [
      ['Choose', 'The teacher opens a lesson, picks a quiz type (multiple choice, identification or drag and drop) and how many questions to generate.'],
      ['Read the lesson', 'The system gathers the lesson title, its description and the text inside the uploaded files (PDF, Word, PowerPoint, Excel or images).'],
      ['Generate', 'The lesson content goes to the AI with a prompt that avoids repeating questions already used in earlier quizzes.'],
      ['Review', 'The generated questions come back as a draft. The teacher edits them and saves the quiz.'],
      ['Take the quiz', 'Students answer the published quiz and their scores go to the gradebook.'],
    ],
    snippet:
      'input:    lesson text + quiz type + number of questions\noutput:   draft questions for the teacher to review\ncontrols: daily limit for each teacher, and an on/off switch for the system admin',
    image: { src: B + 'images/aces-quiz-ai.jpg', caption: 'The teacher portal: Generate with AI' },
  },
  {
    id: 'interrogation',
    tab: 'AI interrogation',
    steps: [
      ['Choose a case', 'A criminology student picks a case type (homicide, theft and robbery, financial fraud, assault, cybercrime or kidnapping), the briefing language (English or Tagalog) and chat or voice mode.'],
      ['Case story', 'The AI writes a unique Philippine case: a briefing, several suspects with their own backgrounds, alibis and motives, and one guilty suspect.'],
      ['Interrogate', 'The student questions each suspect. Replies stay in character and are checked for consistency, and suggested questions help. In voice mode the student speaks and the suspect answers aloud.'],
      ['Verdict', 'The student names the culprit and explains the reasoning.'],
      ['Score and feedback', 'The answer is scored on technique (alibi, timeline, motive, evidence, witnesses, contradictions), correctness and reasoning, then the AI writes feedback.'],
    ],
    snippet:
      'access: criminology students only\nmodes:  chat, or voice (speech-to-text in, text-to-speech out)\nscore:  technique + correct suspect + written reasoning\ncontrols: daily limit for each student, and an on/off switch for the system admin',
    image: { src: B + 'images/aces-interrogation.jpg', caption: 'The student portal: case type, language and mode' },
  },
  {
    id: 'fitwise',
    tab: 'FitWise',
    steps: [
      ['Ground truth', 'Height and weight anchor the scale.'],
      ['Pose', 'MediaPipe finds 33 body landmarks.'],
      ['Measurements', 'An ellipse model estimates chest, waist and hip circumference.'],
      ['3D avatar', 'A Three.js mannequin morphs to the measurements.'],
      ['Ease heatmap', 'Garment size against the body, zone by zone.'],
      ['Size pick', 'The best of S to XXL for a slim, regular or relaxed fit.'],
    ],
    snippet:
      'scale   = height_cm / skeleton_height_px\nease    = garment_dimension - body_dimension\noptimal = +4 to +8 cm   relaxed > +10 cm   tight < +2 cm',
    image: { src: B + 'images/fitwise.jpg', caption: 'FitWise: the virtual fitting room' },
  },
];

/* ---------- Projects (laptop carousel) ---------- */
export const projectSlides = [
  {
    image: B + 'images/aces-home.jpg',
    alt: 'ACES landing page',
    title: 'ACES LMS',
    how: 'aces',
    badges: ['Thesis project', '4 role portals'],
    description:
      'Learning management system for a college: enrollment per semester, lessons, quizzes, a multi-step grade approval flow and permanent academic records.',
    role: 'Team leader and system analyst. Designed the enrollment process around bulk upload and the grading workflow, developed the backend and the complete database, led quality assurance, implemented the admin semester rollover (1st to 2nd semester), and contributed to the frontend alongside teammates.',
    stack: [
      ['Backend', 'PHP 8.5 · Laravel 12 · MySQL 8'],
      ['AI', 'Google Gemini · speech-to-text / text-to-speech'],
      ['Frontend', 'React 19 · Vite · Tailwind CSS (developed with teammates)'],
      ['Quality', 'PHPUnit · Vitest · ESLint · Laravel Pint · Manual testing'],
    ],
    links: [{ label: 'Live site ↗', href: LINKS.acesLive }],
  },
  {
    image: B + 'images/aces-quiz-ai.jpg',
    alt: 'AI quiz generator',
    title: 'ACES · AI quiz generator',
    how: 'quiz',
    badges: ['AI', 'Teacher portal'],
    description:
      'Teachers pick a quiz type (drag and drop, identification, multiple choice) and generate the questions with AI, then review them before use.',
    role: 'Designed and developed the AI quiz generator, including the AI integration.',
    stack: [
      ['AI', 'Google Gemini API'],
      ['Backend', 'PHP 8.5 · Laravel 12 · MySQL 8'],
      ['Review', 'Teachers review generated questions before use'],
    ],
    links: [{ label: 'Live site ↗', href: LINKS.acesLive }],
  },
  {
    image: B + 'images/aces-interrogation.jpg',
    alt: 'AI suspect interrogation',
    title: 'ACES · AI suspect interrogation',
    how: 'interrogation',
    badges: ['AI', 'Student portal'],
    description:
      'Students practise criminology investigation: choose a case type, read a unique Philippine case briefing in English or Tagalog, then interrogate suspects by chat or voice.',
    role: 'Co-developed this with a friend — we built it together, including the voice interaction, case story generation and AI usage tracking.',
    stack: [
      ['AI', 'Google Gemini · speech-to-text · text-to-speech'],
      ['Backend', 'PHP 8.5 · Laravel 12 · MySQL 8'],
      ['AI usage', 'Tracking and limits — built together with a friend'],
    ],
    links: [{ label: 'Live site ↗', href: LINKS.acesLive }],
  },
  {
    image: B + 'images/fitwise.jpg',
    alt: 'FitWise',
    title: 'FitWise · Virtual fitting room',
    how: 'fitwise',
    badges: ['Sole developer', 'SDG 12'],
    description:
      'Estimates body measurements from a camera, renders a 3D mannequin and checks garment fit zone by zone against real brand size charts.',
    role: 'Sole developer: design, frontend, backend and database.',
    stack: [
      ['Frontend', 'React 18 · TypeScript · Vite · Three.js · Tailwind CSS'],
      ['Backend', 'Python 3.11 · FastAPI · SQLAlchemy · MySQL'],
      ['Vision', 'MediaPipe pose (33 landmarks)'],
      ['Delivery', 'Docker Compose'],
    ],
    links: [{ label: 'GitHub ↗', href: 'https://github.com/superwowers/FITWISE' }],
  },
  {
    image: B + 'images/kryziah-invite.jpg',
    alt: "Kryziah's First Birthday digital invitation, closed book cover",
    title: "Digital invitation · Kryziah's 1st birthday",
    badges: ['Personal project', 'Live'],
    description:
      'A fairy garden themed digital invitation I made for my niece. It opens like a storybook and walks guests through six pages: the celebrant, photos, a countdown with the event details and a map link, the dress code, a gift note and a sign-off.',
    role: 'Designed and built the whole invitation, from the layout and the page-turn interaction to the content, and deployed it so guests could open it from a link.',
    stack: [
      ['Frontend', 'React · Vite'],
      ['Features', 'Page-turn book · event countdown · add to calendar · map link'],
      ['Hosting', 'Netlify'],
    ],
    links: [{ label: 'Live site ↗', href: 'https://kryziahs-1st-bday.netlify.app/' }],
  },
];

/* ---------- Roles ---------- */
export const GITHUB_USER = 'superwowers';

export const roles = [
  { name: 'Full-stack developer', what: 'Builds the database, the backend and the screens.', where: 'ACES LMS · FitWise · Digital invitation' },
  { name: 'QA tester', what: 'Led quality assurance and tests every release by hand.', where: 'ACES LMS · PHPUnit, Vitest, ESLint, manual testing' },
  { name: 'System analyst', what: 'Designed the enrollment process and the grading workflow.', where: 'ACES LMS' },
  { name: 'AI integration', what: 'Connects AI to real features: quizzes, voice and vision.', where: 'AI quiz generator · AI interrogation · FitWise' },
  { name: 'Team lead', what: 'Led the thesis team and split the work.', where: 'ACES LMS' },
];

/* ---------- Tech stack ring ---------- */
export const techStack = [
  { name: 'Backend', note: 'Server-side languages and frameworks', items: [['PHP', 'Language'], ['Laravel', 'Framework'], ['Python', 'Language'], ['FastAPI', 'Framework'], ['Pydantic', 'Validation library']] },
  { name: 'Frontend', note: 'Interfaces and 3D', items: [['React', 'Library'], ['TypeScript', 'Language'], ['JavaScript', 'Language'], ['Vite', 'Build tool'], ['Tailwind CSS', 'Styling'], ['Three.js', '3D graphics']] },
  { name: 'Database', note: 'Data storage', items: [['MySQL', 'Relational database'], ['SQLAlchemy', 'ORM']] },
  { name: 'AI integration', note: 'Generative AI, voice and vision', items: [['Google Gemini API', 'Generative AI'], ['Speech-to-text and text-to-speech', 'Voice'], ['MediaPipe', 'Pose estimation']] },
  { name: 'QA & testing', note: 'Testing and code quality', items: [['PHPUnit', 'PHP testing'], ['Vitest', 'JavaScript testing'], ['ESLint', 'Linting'], ['Laravel Pint', 'Code style'], ['Manual testing', 'Hands-on QA of every release']] },
  { name: 'AI tools', note: 'How I work with AI', items: [['Claude', 'AI assistant'], ['Antigravity', 'AI coding agent'], ['Qoder', 'Agentic coding assistant']] },
];

/* ---------- About gallery ---------- */
export const gallery = [
  { src: B + 'images/beach.jpg', title: "Hi, I'm Lauren", caption: 'Aspiring software engineer and 4th-year BSCS student from the Philippines.', h: 280, ry: 26, pos: '42% center' },
  { src: B + 'images/hirono.jpg', title: 'Hirono', caption: 'Hirono is my stress reliever.', h: 190, ry: 20, pos: 'center', w: 2.3 },
  { src: B + 'images/cooking.jpg', title: 'Cooking', caption: 'I love cooking everyday dishes, mostly Filipino comfort food.', h: 160, ry: 10, pos: 'center 45%', mobileFull: true },
  { src: B + 'images/husky.jpg', title: 'Photography', caption: 'I enjoy photographing nature and animals.', h: 170, ry: -20, pos: 'center', w: 1.6 },
  { src: B + 'images/cows.jpg', title: 'Quiet views', caption: 'Slow afternoons in the countryside.', h: 280, ry: -26, pos: 'center 60%', mobileFull: true },
];

/* ---------- Education & events ---------- */
export const education = [
  { kind: 'school', name: 'BS Computer Science', what: 'STI College Lucena. Currently in 4th year.', where: 'Expected graduation · July 2027' },
  { kind: 'event', name: 'Tagisan ng Talino CodeFest', what: 'Joined with my team as a participant.', where: 'Hackathon · March 2026',
    image: B + 'images/tagisan-codefest.jpg',
    alt: 'STI Lucena students competing in the Tagisan ng Talino CodeFest 2025-2026 computer lab',
  },
  {
    kind: 'event',
    name: 'College Research Symposium',
    what: 'Pitched our thesis capstone, ACES LMS, to fellow students during STI College Week.',
    where: 'STI College Lucena · 2026',
    image: B + 'images/research-symposium.jpg',
    alt: 'Presenting the ACES LMS thesis capstone on stage at the STI College Lucena research symposium',
  },
];
