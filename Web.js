 // ==========================================
// MOBILE MENU
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// ==========================================
// CAREER DATA
// ==========================================

function career(name, overview, responsibilities, qualifications, skills, pros, cons, salary, growth) {
    return {
        name,
        overview,
        responsibilities,
        qualifications,
        skills,
        pros,
        cons,
        salary,
        growth
    };
}

const careers = {

    // 1. TECHNOLOGY & COMPUTING
    technology: [
        career(
            "Software Developer",
            "Software developers create computer programs, websites and applications that solve everyday problems. They work with programming languages to turn ideas into useful digital products.",
            "Write and test computer code; develop applications; fix software problems; improve existing programs; work with designers and other developers.",
            "A degree in Computer Science, Software Engineering or a related subject. Programming courses and practical projects are also valuable.",
            "Programming, logical thinking, problem-solving, creativity and teamwork.",
            "High demand in many industries; opportunities to work remotely; creative and challenging projects.",
            "Requires continuous learning; debugging can take time; some projects involve long periods of screen work.",
            "$45,000–$100,000 per year",
            "Junior Developer → Software Developer → Senior Developer → Software Architect or Technical Lead."
        ),

        career(
            "Cybersecurity Analyst",
            "Cybersecurity analysts protect computer systems, networks and information from digital threats. They help organisations keep their technology and private information secure.",
            "Monitor computer networks; identify security risks; investigate suspicious activity; recommend security improvements; help organisations respond to cyber incidents.",
            "A degree in Cybersecurity, Computer Science or Information Technology. Professional security certifications can also help.",
            "Analytical thinking, problem-solving, attention to detail, networking knowledge and communication.",
            "Important and growing field; meaningful responsibility; opportunities across many industries.",
            "Threats constantly change; incidents can require urgent attention; the work requires continuous learning.",
            "$45,000–$100,000 per year",
            "Junior Security Analyst → Cybersecurity Analyst → Security Engineer → Security Manager or Security Architect."
        ),

        career(
            "Data Scientist",
            "Data scientists study large amounts of information to discover patterns and help organisations make better decisions.",
            "Collect and organise data; analyse information; create charts and models; identify trends; explain findings to organisations.",
            "A degree in Data Science, Statistics, Mathematics, Computer Science or a related subject.",
            "Mathematics, statistics, programming, critical thinking and communication.",
            "Works in many industries; combines technology and problem-solving; can influence important decisions.",
            "Complex data can be difficult to understand; requires strong mathematical knowledge; projects may take time.",
            "$50,000–$110,000 per year",
            "Junior Data Analyst → Data Scientist → Senior Data Scientist → Data Science Manager."
        ),

        career(
            "Web Developer",
            "Web developers build and maintain websites and online platforms. They make sure websites work properly and are easy for people to use.",
            "Write website code; create web pages; test website features; fix errors; improve website speed and accessibility.",
            "A degree in Web Development, Computer Science or relevant technical training. A strong portfolio is useful.",
            "HTML, CSS, JavaScript, problem-solving, creativity and attention to detail.",
            "Opportunities for freelance work; visible creative results; useful skills for many businesses.",
            "Technology changes frequently; fixing website problems can be time-consuming; competition can be high.",
            "$30,000–$85,000 per year",
            "Junior Web Developer → Web Developer → Senior Developer → Technical Lead or Freelance Specialist."
        ),

        career(
            "AI / Machine Learning Engineer",
            "AI and machine learning engineers develop systems that learn from data and perform tasks such as recognising patterns or making predictions.",
            "Develop machine learning models; prepare data; test AI systems; improve model performance; work with software and data teams.",
            "A degree in Computer Science, Artificial Intelligence, Mathematics or a related engineering subject.",
            "Programming, mathematics, statistics, analytical thinking and problem-solving.",
            "Fast-developing field; innovative projects; opportunities in research and technology companies.",
            "Requires advanced technical knowledge; technology changes quickly; some projects involve complex research.",
            "$60,000–$130,000 per year",
            "Junior AI Engineer → Machine Learning Engineer → Senior AI Engineer → AI Researcher or AI Lead."
        )
    ],

    // 2. HEALTHCARE & MEDICINE
    healthcare: [
        career(
            "Doctor / Physician",
            "Doctors diagnose illnesses, treat medical conditions and help people maintain or improve their health.",
            "Examine patients; diagnose conditions; prescribe treatment; monitor recovery; explain medical advice to patients.",
            "A recognised medical degree, supervised clinical training and professional licensing.",
            "Scientific knowledge, communication, decision-making, empathy and problem-solving.",
            "Can make a meaningful difference; respected profession; opportunities to specialise.",
            "Long education and training; demanding responsibilities; irregular working hours in some roles.",
            "$60,000–$180,000 per year",
            "Medical Student → Junior Doctor → Specialist Doctor → Consultant or Medical Director."
        ),

        career(
            "Registered Nurse",
            "Registered nurses provide patient care and support people during illness, treatment and recovery.",
            "Monitor patients; give prescribed treatments; record medical information; assist doctors; educate patients and families.",
            "An accredited nursing degree or diploma and the required professional registration.",
            "Communication, teamwork, organisation, patience and attention to detail.",
            "Directly helps people; opportunities in different healthcare settings; many specialisation options.",
            "Can involve shift work; emotionally demanding situations; physically active work.",
            "$35,000–$75,000 per year",
            "Staff Nurse → Senior Nurse → Nurse Specialist → Nurse Manager or Clinical Educator."
        ),

        career(
            "Dentist",
            "Dentists diagnose and treat problems involving teeth, gums and oral health. They also help patients prevent dental conditions.",
            "Examine teeth; treat dental problems; perform dental procedures; explain oral hygiene; create treatment plans.",
            "A recognised dentistry degree, clinical training and professional registration.",
            "Precision, communication, scientific knowledge, patience and manual coordination.",
            "Specialisation opportunities; can operate a private practice; helps improve people's health.",
            "Education can be expensive; procedures require concentration; running a clinic involves business responsibilities.",
            "$60,000–$150,000 per year",
            "Dental Student → General Dentist → Specialist Dentist → Clinic Owner or Dental Consultant."
        ),

        career(
            "Pharmacist",
            "Pharmacists are medicine experts who help people understand how medicines should be used safely and correctly.",
            "Prepare and supply medicines; check prescriptions; advise patients; explain possible side effects; monitor medicine safety.",
            "A recognised Pharmacy degree and the required professional registration.",
            "Chemistry, attention to detail, communication, organisation and scientific knowledge.",
            "Combines healthcare and science; multiple workplace options; important role in patient safety.",
            "Requires accuracy; can involve busy working environments; responsibility for medicine safety is high.",
            "$40,000–$95,000 per year",
            "Pharmacy Graduate → Pharmacist → Senior Pharmacist → Pharmacy Manager or Clinical Specialist."
        ),

        career(
            "Physiotherapist",
            "Physiotherapists help people improve movement, manage physical difficulties and recover after injuries or illnesses.",
            "Assess movement; create exercise programmes; guide rehabilitation; monitor progress; teach patients how to improve mobility.",
            "An accredited Physiotherapy degree and professional registration where required.",
            "Communication, patience, anatomy knowledge, observation and problem-solving.",
            "Helps people improve daily life; opportunities in sports and hospitals; active working environment.",
            "Progress can be slow; work can be physically demanding; patient needs can vary greatly.",
            "$35,000–$80,000 per year",
            "Junior Physiotherapist → Physiotherapist → Specialist Physiotherapist → Clinic Manager or Practice Owner."
        )
    ],

    // 3. BUSINESS, FINANCE & MANAGEMENT
    business: [
        career(
            "Entrepreneur",
            "Entrepreneurs identify business opportunities and create products, services or companies to meet people's needs.",
            "Develop business ideas; research customers; organise resources; manage finances; build teams; make business decisions.",
            "There is no single required degree. Business, Economics or Management education can be useful, alongside practical experience.",
            "Leadership, creativity, decision-making, communication and financial awareness.",
            "Can turn ideas into real businesses; independence; potential to create jobs and opportunities.",
            "Income is not guaranteed; business risks can be high; requires responsibility and persistence.",
            "No fixed salary; earnings depend on the success and profits of the business.",
            "Small Business Owner → Established Entrepreneur → Business Director → Founder of Larger Companies."
        ),

        career(
            "Accountant",
            "Accountants manage and examine financial information to help individuals and organisations understand their money.",
            "Prepare financial statements; record transactions; check budgets; calculate taxes; review financial records.",
            "A degree in Accounting or Finance. Professional qualifications such as ACCA or CPA may be required for some roles.",
            "Mathematics, organisation, accuracy, analytical thinking and integrity.",
            "Needed in many industries; clear professional qualifications; opportunities for specialisation.",
            "Some periods are very busy; requires careful attention to detail; financial rules can change.",
            "$35,000–$85,000 per year",
            "Junior Accountant → Accountant → Senior Accountant → Finance Manager or Financial Controller."
        ),

        career(
            "Financial Analyst",
            "Financial analysts study financial information and market trends to help organisations make informed financial decisions.",
            "Analyse financial reports; research markets; prepare forecasts; compare investment options; present financial findings.",
            "A degree in Finance, Economics, Accounting or Business. Additional professional qualifications may help.",
            "Mathematics, analytical thinking, research, communication and attention to detail.",
            "Works in different industries; develops strong financial knowledge; can lead to senior roles.",
            "Financial decisions can involve pressure; market conditions change; deadlines can be demanding.",
            "$45,000–$100,000 per year",
            "Junior Analyst → Financial Analyst → Senior Analyst → Finance Manager or Investment Director."
        ),

        career(
            "Marketing Manager",
            "Marketing managers plan how organisations promote their products, services and brands to reach customers.",
            "Research customers; plan campaigns; manage marketing teams; study campaign results; develop brand strategies.",
            "A degree in Marketing, Business, Communications or a related subject.",
            "Creativity, communication, leadership, research and planning.",
            "Combines creative and business skills; varied projects; opportunities in many industries.",
            "Campaign results can be unpredictable; deadlines can be tight; trends change frequently.",
            "$40,000–$100,000 per year",
            "Marketing Assistant → Marketing Executive → Marketing Manager → Marketing Director."
        ),

        career(
            "Human Resources Manager",
            "Human resources managers support employees and help organisations manage recruitment, training and workplace policies.",
            "Recruit employees; organise training; support staff; manage workplace policies; help resolve professional conflicts.",
            "A degree in Human Resources, Business Management or Psychology. Professional HR training can also help.",
            "Communication, organisation, leadership, fairness and problem-solving.",
            "Works closely with people; contributes to workplace development; opportunities in many organisations.",
            "Can involve difficult conversations; must balance employee and organisational needs; policies require careful management.",
            "$40,000–$95,000 per year",
            "HR Assistant → HR Officer → HR Manager → HR Director or Head of People."
        )
    ],

    // 4. ARTS, MEDIA & DESIGN
    arts: [
        career(
            "Graphic Designer",
            "Graphic designers communicate ideas through visual content such as logos, posters, advertisements and digital graphics.",
            "Create visual designs; select colours and typography; develop brand materials; edit designs; work with clients.",
            "A degree or diploma in Graphic Design, Visual Communication or relevant training. A portfolio is important.",
            "Creativity, visual communication, digital design, time management and attention to detail.",
            "Creative work; freelance opportunities; projects across many industries.",
            "Client feedback can require repeated changes; deadlines can be tight; competition can be high.",
            "$30,000–$70,000 per year",
            "Junior Designer → Graphic Designer → Senior Designer → Art Director or Creative Director."
        ),

        career(
            "UX/UI Designer",
            "UX/UI designers create digital products that are visually clear and easy for people to use, such as websites and applications.",
            "Research user needs; plan page layouts; create prototypes; test designs; improve the user experience.",
            "A degree or training in UX Design, Interaction Design, Graphic Design or a related field. A portfolio is useful.",
            "Creativity, empathy, research, communication and problem-solving.",
            "Combines technology and design; strong demand in digital industries; visible project results.",
            "Design decisions may need repeated testing; client expectations can differ; requires learning new tools.",
            "$40,000–$95,000 per year",
            "Junior UX/UI Designer → UX/UI Designer → Senior Designer → Design Lead or Product Design Manager."
        ),

        career(
            "Animator",
            "Animators create moving images and visual effects for films, television, games and digital media.",
            "Develop characters; create movement; design scenes; use animation software; work with creative production teams.",
            "A degree or diploma in Animation, Digital Arts or related training. A strong portfolio is valuable.",
            "Creativity, storytelling, drawing, patience and digital software skills.",
            "Creative projects; opportunities in entertainment and gaming; potential for freelance work.",
            "Projects can take a long time; deadlines can be demanding; software skills need regular updating.",
            "$30,000–$85,000 per year",
            "Junior Animator → Animator → Senior Animator → Animation Director or Studio Lead."
        ),

        career(
            "Photographer",
            "Photographers use cameras and visual techniques to capture images for events, businesses, media and creative projects.",
            "Take photographs; plan shoots; manage lighting; edit images; communicate with clients; organise photo collections.",
            "Formal qualifications are not always required. Photography courses, technical knowledge and a portfolio are useful.",
            "Creativity, observation, communication, technical knowledge and organisation.",
            "Creative independence; different specialisation options; opportunities for freelance work.",
            "Income can vary; equipment can be expensive; work may involve travel and irregular schedules.",
            "$25,000–$70,000 per year",
            "Photography Assistant → Professional Photographer → Specialist Photographer → Studio Owner or Creative Director."
        ),

        career(
            "Fashion Designer",
            "Fashion designers create clothing, accessories and fashion collections by combining creativity with an understanding of materials and trends.",
            "Develop clothing ideas; sketch designs; select fabrics; create prototypes; work with manufacturers; study fashion trends.",
            "A degree or diploma in Fashion Design, Textile Design or a related subject. A portfolio is valuable.",
            "Creativity, drawing, knowledge of fabrics, communication and attention to detail.",
            "Creative career; opportunities to build a personal brand; work with different styles and collections.",
            "Fashion trends change quickly; competition can be high; production deadlines can be demanding.",
            "$30,000–$85,000 per year",
            "Design Assistant → Fashion Designer → Senior Designer → Head Designer or Fashion Brand Owner."
        )
    ],

    // 5. SCIENCE & RESEARCH
    science: [
        career(
            "Biomedical Scientist",
            "Biomedical scientists study human biology and diseases to support medical research, diagnosis and healthcare improvements.",
            "Analyse laboratory samples; conduct experiments; study diseases; record findings; support medical research.",
            "A degree in Biomedical Science, Biology or a related subject. Some laboratory roles require additional registration.",
            "Biology, chemistry, accuracy, analytical thinking and laboratory skills.",
            "Contributes to medical discoveries; combines science and healthcare; opportunities in research laboratories.",
            "Laboratory work requires precision; experiments may take time; further study may be needed.",
            "$35,000–$85,000 per year",
            "Laboratory Assistant → Biomedical Scientist → Senior Scientist → Research Manager or Laboratory Director."
        ),

        career(
            "Environmental Scientist",
            "Environmental scientists study the natural environment and investigate ways to reduce pollution and protect ecosystems.",
            "Collect environmental samples; study ecosystems; analyse pollution; prepare reports; recommend environmental improvements.",
            "A degree in Environmental Science, Ecology, Biology or a related subject.",
            "Research, observation, data analysis, communication and scientific thinking.",
            "Contributes to environmental protection; fieldwork opportunities; work across different sectors.",
            "Some fieldwork takes place in difficult conditions; research can be time-consuming; funding may vary.",
            "$35,000–$85,000 per year",
            "Environmental Assistant → Environmental Scientist → Senior Scientist → Environmental Consultant or Research Lead."
        ),

        career(
            "Chemist",
            "Chemists investigate substances and chemical reactions to understand materials and develop useful products.",
            "Conduct experiments; analyse substances; develop products; record results; maintain laboratory safety.",
            "A degree in Chemistry or a related scientific subject. Research positions may require postgraduate study.",
            "Chemistry knowledge, mathematics, observation, accuracy and problem-solving.",
            "Works in healthcare, manufacturing and research; opportunities to develop new materials and products.",
            "Experiments can be repetitive; laboratory safety is essential; advanced roles may require further education.",
            "$35,000–$85,000 per year",
            "Laboratory Assistant → Chemist → Senior Chemist → Research Scientist or Laboratory Manager."
        ),

        career(
            "Physicist",
            "Physicists study matter, energy, forces and the laws that explain how the universe works.",
            "Conduct experiments; develop scientific theories; analyse measurements; use mathematical models; publish research.",
            "A degree in Physics. Research and university positions commonly require postgraduate qualifications.",
            "Mathematics, critical thinking, research, problem-solving and analytical skills.",
            "Explores important scientific questions; contributes to technology; opportunities in research and education.",
            "Advanced mathematics is required; research can take years; some positions require extensive study.",
            "$45,000–$100,000 per year",
            "Research Assistant → Physicist → Senior Researcher → Research Director or University Professor."
        ),

        career(
            "Microbiologist",
            "Microbiologists study microscopic organisms such as bacteria, viruses and fungi and investigate how they affect people and the environment.",
            "Study microorganisms; conduct laboratory tests; examine samples; investigate infections; record research findings.",
            "A degree in Microbiology, Biology or a related subject. Advanced research may require postgraduate study.",
            "Biology, laboratory techniques, observation, accuracy and analytical thinking.",
            "Important in medicine and food safety; supports scientific discoveries; opportunities in research laboratories.",
            "Requires careful laboratory work; experiments can be repetitive; further qualifications may be needed.",
            "$35,000–$85,000 per year",
            "Laboratory Technician → Microbiologist → Senior Microbiologist → Research Lead or Laboratory Manager."
        )
    ],

    // 6. ENGINEERING & ARCHITECTURE
    engineering: [
        career(
            "Civil Engineer",
            "Civil engineers design and help build infrastructure such as roads, bridges, buildings and water systems.",
            "Plan construction projects; analyse structures; prepare designs; inspect building work; ensure safety standards are followed.",
            "A degree in Civil Engineering and professional registration where required.",
            "Mathematics, physics, problem-solving, teamwork and technical drawing.",
            "Helps develop communities; visible project results; opportunities in construction and infrastructure.",
            "Projects can be expensive and complex; deadlines can be demanding; some work takes place outdoors.",
            "$40,000–$90,000 per year",
            "Graduate Engineer → Civil Engineer → Senior Engineer → Project Manager or Engineering Director."
        ),

        career(
            "Mechanical Engineer",
            "Mechanical engineers design, develop and improve machines, engines and mechanical systems used in different industries.",
            "Design mechanical parts; test equipment; solve technical problems; improve machines; supervise manufacturing processes.",
            "A degree in Mechanical Engineering and relevant professional training.",
            "Physics, mathematics, creativity, technical drawing and problem-solving.",
            "Works in many industries; combines design and science; opportunities to develop new technology.",
            "Technical projects can be challenging; requires continuous learning; some work involves industrial environments.",
            "$40,000–$95,000 per year",
            "Graduate Engineer → Mechanical Engineer → Senior Engineer → Engineering Manager or Design Director."
        ),

        career(
            "Electrical Engineer",
            "Electrical engineers design and maintain electrical systems and equipment used in buildings, transport and technology.",
            "Design electrical systems; test equipment; inspect installations; solve technical faults; improve energy systems.",
            "A degree in Electrical Engineering and professional registration where required.",
            "Mathematics, physics, technical knowledge, problem-solving and attention to detail.",
            "Important in energy and technology; varied projects; opportunities in renewable energy and electronics.",
            "Some projects involve safety risks; technical knowledge must stay updated; work can be demanding.",
            "$45,000–$100,000 per year",
            "Graduate Engineer → Electrical Engineer → Senior Engineer → Project Manager or Engineering Director."
        ),

        career(
            "Aerospace Engineer",
            "Aerospace engineers design and develop aircraft, spacecraft and related systems used in aviation and space exploration.",
            "Design aircraft components; test engineering systems; analyse performance; improve safety; work with technical teams.",
            "A degree in Aerospace Engineering, Mechanical Engineering or a related subject.",
            "Physics, mathematics, analytical thinking, technical design and teamwork.",
            "Works with advanced technology; contributes to aviation and space research; specialised career opportunities.",
            "Requires strong technical knowledge; projects can be expensive; opportunities may be limited in some countries.",
            "$50,000–$110,000 per year",
            "Graduate Engineer → Aerospace Engineer → Senior Engineer → Project Lead or Aerospace Engineering Manager."
        ),

        career(
            "Chemical Engineer",
            "Chemical engineers use chemistry, physics and mathematics to design processes that turn raw materials into useful products.",
            "Design production processes; improve manufacturing; monitor equipment; solve production problems; support safety and quality control.",
            "A degree in Chemical Engineering and relevant professional training.",
            "Chemistry, mathematics, physics, problem-solving and analytical thinking.",
            "Works in energy, medicine and manufacturing; combines science and engineering; opportunities in research.",
            "Industrial environments may be demanding; safety is important; projects can involve complex calculations.",
            "$45,000–$105,000 per year",
            "Graduate Engineer → Chemical Engineer → Senior Engineer → Process Manager or Engineering Director."
        )
    ],

    // 7. EDUCATION, PSYCHOLOGY & SOCIAL SCIENCES
    education: [
        career(
            "School Teacher",
            "Teachers educate students by explaining subjects, developing skills and supporting their academic progress.",
            "Prepare lessons; teach classes; assess student work; manage classroom activities; support student learning.",
            "A recognised teaching degree or a relevant degree with teacher training, depending on the country.",
            "Communication, patience, organisation, creativity and leadership.",
            "Makes a positive difference in education; builds relationships with students; opportunities to specialise.",
            "Lesson preparation takes time; classroom management can be challenging; workload can be high.",
            "$30,000–$65,000 per year",
            "New Teacher → Experienced Teacher → Head of Department → Deputy Head or School Principal."
        ),

        career(
            "School Counsellor",
            "School counsellors support students with academic, personal and social challenges and help them make informed decisions.",
            "Meet students; provide guidance; support academic planning; communicate with families; refer students to specialised services when needed.",
            "A degree in Psychology, Counselling or a related subject, with further recognised training where required.",
            "Listening, communication, empathy, organisation and problem-solving.",
            "Supports student development; meaningful work; opportunities in different education settings.",
            "Can involve emotionally demanding situations; confidentiality is important; qualifications vary by country.",
            "$35,000–$75,000 per year",
            "Counselling Assistant → School Counsellor → Senior Counsellor → Student Support Coordinator or Counselling Director."
        ),

        career(
            "Social Worker",
            "Social workers help individuals, families and communities manage challenges and access support services.",
            "Assess people's needs; connect clients with services; provide guidance; maintain case records; support community programmes.",
            "A recognised degree in Social Work and professional registration where required.",
            "Communication, empathy, organisation, teamwork and problem-solving.",
            "Helps communities; meaningful work; opportunities in schools, hospitals and social organisations.",
            "Cases can be emotionally demanding; resources may be limited; responsibilities can be complex.",
            "$30,000–$65,000 per year",
            "Social Work Assistant → Social Worker → Senior Social Worker → Programme Manager or Social Services Director."
        ),

        career(
            "Psychologist",
            "Psychologists study human behaviour, thoughts and emotions and use scientific methods to understand and support people.",
            "Assess behaviour; conduct research; provide psychological support within their qualifications; analyse findings; develop support plans.",
            "A degree in Psychology. Professional practice usually requires advanced qualifications, supervised training and licensing.",
            "Research, communication, critical thinking, listening and analytical skills.",
            "Helps people understand behaviour; opportunities in research and education; several specialisation areas.",
            "Requires extensive education for many roles; work can be emotionally demanding; professional boundaries are essential.",
            "$45,000–$100,000 per year",
            "Psychology Graduate → Psychology Assistant → Qualified Psychologist → Senior or Specialist Psychologist."
        ),

        career(
            "University Lecturer",
            "University lecturers teach students at higher education institutions and contribute to academic research.",
            "Prepare lectures; teach university courses; assess assignments; conduct research; supervise student projects.",
            "A relevant university degree and usually a postgraduate qualification. Many permanent academic roles require a PhD.",
            "Communication, research, subject knowledge, organisation and critical thinking.",
            "Shares specialist knowledge; contributes to research; opportunities to work internationally.",
            "Academic competition can be high; research and teaching require time; advanced qualifications are often necessary.",
            "$40,000–$95,000 per year",
            "Teaching Assistant → Lecturer → Senior Lecturer → Associate Professor or Professor."
        )
    ],

    // 8. LAW, GOVERNMENT & PUBLIC SERVICES
    public: [
        career(
            "Lawyer",
            "Lawyers advise clients, interpret laws and represent people or organisations in legal matters.",
            "Research legal issues; prepare documents; advise clients; negotiate agreements; represent clients in legal proceedings.",
            "A recognised Law degree and the required professional training and admission to practise in the relevant country.",
            "Research, communication, critical thinking, argumentation and attention to detail.",
            "Can specialise in different legal fields; develops strong reasoning skills; opportunities in private and public sectors.",
            "Legal training can be demanding; cases may involve pressure; working hours can be long.",
            "$45,000–$120,000 per year",
            "Legal Trainee → Junior Lawyer → Associate Lawyer → Senior Lawyer or Partner."
        ),

        career(
            "Paralegal",
            "Paralegals assist lawyers by organising legal information, preparing documents and supporting legal casework.",
            "Research legal information; prepare documents; organise case files; communicate with clients; support lawyers with administrative tasks.",
            "A qualification or diploma in Paralegal Studies, Law or relevant professional training.",
            "Organisation, research, communication, accuracy and time management.",
            "Introduces people to the legal sector; varied tasks; opportunities to specialise.",
            "Must work within professional limits; deadlines can be tight; some tasks are repetitive.",
            "$30,000–$65,000 per year",
            "Legal Assistant → Paralegal → Senior Paralegal → Paralegal Manager or Legal Operations Specialist."
        ),

        career(
            "Police Officer",
            "Police officers help maintain public safety, enforce laws and support communities by responding to incidents.",
            "Patrol assigned areas; respond to reports; investigate incidents; prepare reports; assist members of the public.",
            "Required education, police academy training, background checks and physical and professional assessments, depending on the country.",
            "Communication, decision-making, teamwork, responsibility and problem-solving.",
            "Serves the community; varied responsibilities; opportunities for specialist roles.",
            "Can involve unpredictable situations; shift work may be required; responsibilities can be stressful.",
            "$30,000–$75,000 per year",
            "Police Recruit → Police Officer → Senior Officer → Inspector or Department Leader."
        ),

        career(
            "Diplomat",
            "Diplomats represent their country abroad and help maintain relationships with other governments and international organisations.",
            "Attend diplomatic meetings; communicate government positions; support international cooperation; report on developments; assist citizens abroad.",
            "A degree in International Relations, Political Science, Law, Economics or a related subject. Government selection and training are usually required.",
            "Communication, negotiation, cultural awareness, research and language skills.",
            "International work opportunities; exposure to different cultures; contributes to cooperation between countries.",
            "May require relocation; government selection can be competitive; work can involve sensitive issues.",
            "$45,000–$100,000 per year",
            "Diplomatic Trainee → Diplomatic Officer → Senior Diplomat → Ambassador or Foreign Affairs Leader."
        ),

        career(
            "Public Policy Analyst",
            "Public policy analysts research social and economic issues and help governments or organisations develop policies.",
            "Research public issues; analyse evidence; compare policy options; prepare reports; recommend possible improvements.",
            "A degree in Public Policy, Economics, Political Science, Sociology or a related subject. Postgraduate study can be useful.",
            "Research, analytical thinking, writing, communication and problem-solving.",
            "Can influence public decisions; works on important social issues; opportunities in government and international organisations.",
            "Policy changes can be slow; research may be complex; recommendations are not always adopted.",
            "$40,000–$95,000 per year",
            "Research Assistant → Policy Analyst → Senior Policy Analyst → Policy Adviser or Research Director."
        )
    ]
};


// ==========================================
// CAREER CATEGORIES
// ==========================================

const categories = [
    {
        id: "technology",
        name: "Technology & Computing",
        image: "images/technology.jpg",
        alt: "Technology and computing careers"
    },
    {
        id: "healthcare",
        name: "Healthcare & Medicine",
        image: "images/healthcare.jpg",
        alt: "Healthcare and medicine careers"
    },
    {
        id: "business",
        name: "Business, Finance & Management",
        image: "images/business.jpg",
        alt: "Business and finance careers"
    },
    {
        id: "arts",
        name: "Arts, Media & Design",
        image: "images/arts.jpg",
        alt: "Arts and design careers"
    },
    {
        id: "science",
        name: "Science & Research",
        image: "images/science.jpg",
        alt: "Science and research careers"
    },
    {
        id: "engineering",
        name: "Engineering & Architecture",
        image: "images/engineering.jpg",
        alt: "Engineering careers"
    },
    {
        id: "education",
        name: "Education & Social Sciences",
        image: "images/education.jpg",
        alt: "Education and social science careers"
    },
    {
        id: "public",
        name: "Law & Public Services",
        image: "images/public.jpg",
        alt: "Law and public service careers"
    }
];


// ==========================================
// DISPLAY CAREER CATEGORIES
// ==========================================

const categoryGrid = document.getElementById("categoryGrid");
const categoryMessage = document.getElementById("categoryMessage");

function renderCategories() {
    if (!categoryGrid) return;

    categoryGrid.innerHTML = "";

    categories.forEach(category => {
        const card = document.createElement("button");
        card.className = "category-card";
        card.type = "button";
        card.setAttribute("aria-pressed", "false");

        const image = document.createElement("img");
        image.src = category.image;
        image.alt = category.alt;
        image.onerror = () => {
            image.style.display = "none";
        };

        const heading = document.createElement("span");
        heading.textContent = category.name;

        card.append(image, heading);

        card.addEventListener("click", () => {
            selectCategory(category.id, card);
        });

        categoryGrid.appendChild(card);
    });
}


// ==========================================
// SELECT A CATEGORY
// ==========================================

function selectCategory(categoryId, selectedCard) {
    document.querySelectorAll(".category-card").forEach(card => {
        card.classList.remove("active");
        card.setAttribute("aria-pressed", "false");
    });

    selectedCard.classList.add("active");
    selectedCard.setAttribute("aria-pressed", "true");

    const category = categories.find(item => item.id === categoryId);

    if (categoryMessage) {
        categoryMessage.textContent =
            `Explore careers in ${category.name}.`;
    }

    displayCareers(categoryId);
}


// ==========================================
// DISPLAY CAREERS AND FULL PROFILES
// (one single function: the duplicate was removed)
// ==========================================

function displayCareers(categoryId) {
    if (!careers[categoryId]) return;

    // 1. Find or create the results area.
    //    It is placed right AFTER the "Explore careers in..." message.
    let results = document.getElementById("careerResults");

    if (!results) {
        const anchor = categoryMessage || categoryGrid;
        if (!anchor) return;

        results = document.createElement("div");
        results.id = "careerResults";
        results.className = "career-results";
        anchor.insertAdjacentElement("afterend", results);
    }

    results.innerHTML = "";

    // 2. Card View / List View buttons
    const viewOptions = document.createElement("div");
    viewOptions.className = "view-options";

    const cardView = document.createElement("button");
    cardView.textContent = "Card View";
    cardView.className = "view-btn active";
    cardView.type = "button";

    const listView = document.createElement("button");
    listView.textContent = "List View";
    listView.className = "view-btn";
    listView.type = "button";

    viewOptions.append(cardView, listView);
    results.appendChild(viewOptions);

    // 3. Container that holds all the career cards
    const careerContainer = document.createElement("div");
    careerContainer.className = "career-grid card-view";
    results.appendChild(careerContainer);

    cardView.addEventListener("click", () => {
        careerContainer.classList.remove("list-view");
        careerContainer.classList.add("card-view");
        cardView.classList.add("active");
        listView.classList.remove("active");
    });

    listView.addEventListener("click", () => {
        careerContainer.classList.remove("card-view");
        careerContainer.classList.add("list-view");
        listView.classList.add("active");
        cardView.classList.remove("active");
    });

    // 4. Build one card for every career in the chosen category
    careers[categoryId].forEach(careerItem => {
        const card = document.createElement("article");
        card.className = "career-card";

        const heading = document.createElement("h3");
        heading.textContent = careerItem.name;

        const overview = document.createElement("p");
        overview.textContent = careerItem.overview;

        const button = document.createElement("button");
        button.className = "learn-more";
        button.textContent = "Learn More";
        button.type = "button";
        button.setAttribute("aria-expanded", "false");

        const details = document.createElement("div");
        details.className = "career-details";
        details.hidden = true;

        const sections = [
            ["Main Responsibilities", careerItem.responsibilities],
            ["Qualifications", careerItem.qualifications],
            ["Skills Required", careerItem.skills],
            ["Advantages", careerItem.pros],
            ["Challenges", careerItem.cons],
            ["Salary Expectation", careerItem.salary],
            ["Career Growth", careerItem.growth]
        ];

        sections.forEach(([title, content]) => {
            const section = document.createElement("div");
            section.className = "career-detail-section";

            const sectionHeading = document.createElement("h4");
            sectionHeading.textContent = title;

            const sectionText = document.createElement("p");
            sectionText.textContent = content;

            section.append(sectionHeading, sectionText);
            details.appendChild(section);
        });

        button.addEventListener("click", () => {
            details.hidden = !details.hidden;
            button.textContent = details.hidden ? "Learn More" : "Show Less";
            button.setAttribute("aria-expanded", String(!details.hidden));
        });

        card.append(heading, overview, button, details);
        careerContainer.appendChild(card);   // cards go inside careerContainer
    });
}

renderCategories();


// ==========================================
// CAREER INTEREST QUIZ
// ==========================================

const quizContainer = document.getElementById("quizContainer");

const quizQuestions = [
    {
        question: "What subject interests you most?",
        answers: [
            { text: "Science and Mathematics", category: ["science", "technology", "engineering"] },
            { text: "Business and Economics", category: ["business", "public"] },
            { text: "Health and Biology", category: ["healthcare", "science"] },
            { text: "Art and Creativity", category: ["arts"] },
            { text: "Computers and Technology", category: ["technology", "engineering"] },
            { text: "People, Languages and Society", category: ["education", "public"] }
        ]
    },
    {
        question: "Which activity do you enjoy most?",
        answers: [
            { text: "Solving problems", category: ["technology", "engineering", "science"] },
            { text: "Helping people", category: ["healthcare", "education"] },
            { text: "Leading and organising", category: ["business", "public"] },
            { text: "Creating and designing", category: ["arts", "engineering"] },
            { text: "Investigating and experimenting", category: ["science", "healthcare"] },
            { text: "Explaining and teaching", category: ["education"] }
        ]
    },
    {
        question: "What are your hobbies and interests?",
        answers: [
            { text: "Coding, gaming or taking gadgets apart", category: ["technology", "engineering"] },
            { text: "Sports, first aid or caring for others", category: ["healthcare"] },
            { text: "Selling things or planning money-making ideas", category: ["business"] },
            { text: "Drawing, music, photography or writing", category: ["arts"] },
            { text: "Experiments, nature or science videos", category: ["science"] },
            { text: "Building models or fixing things", category: ["engineering"] },
            { text: "Tutoring, coaching or volunteering", category: ["education"] },
            { text: "Debating, following the news or student council", category: ["public"] }
        ]
    },
    {
        question: "What motivates you the most?",
        answers: [
            { text: "Solving a difficult puzzle", category: ["technology", "science"] },
            { text: "Helping someone in need", category: ["healthcare", "education"] },
            { text: "Earning success and independence", category: ["business"] },
            { text: "Expressing my own ideas", category: ["arts"] },
            { text: "Discovering something new", category: ["science"] },
            { text: "Building something that lasts", category: ["engineering"] },
            { text: "Seeing other people learn and grow", category: ["education"] },
            { text: "Standing up for what is right", category: ["public"] }
        ]
    },
    {
        question: "What is your main aim for your future career?",
        answers: [
            { text: "Earning a good income and financial security", category: ["business", "technology", "healthcare"] },
            { text: "Helping other people", category: ["healthcare", "education", "public"] },
            { text: "Being creative", category: ["arts"] },
            { text: "Gaining recognition and leadership", category: ["business", "public"] },
            { text: "Making discoveries and inventing new things", category: ["science", "technology", "engineering"] },
            { text: "Something else", category: [] }
        ]
    },
    {
        question: "Who inspires you or is your role model?",
        answers: [
            { text: "A scientist or researcher", category: ["science"] },
            { text: "A doctor or nurse", category: ["healthcare"] },
            { text: "A business leader or entrepreneur", category: ["business"] },
            { text: "An artist, designer or filmmaker", category: ["arts"] },
            { text: "An engineer or inventor", category: ["engineering"] },
            { text: "A tech innovator or programmer", category: ["technology"] },
            { text: "A teacher or mentor", category: ["education"] },
            { text: "A leader, lawyer or activist", category: ["public"] }
        ]
    },
    {
        // Just for fun: no category points, so it does not change the result
        question: "Just for fun: what is your favourite colour?",
        answers: [
            { text: "Blue", category: [] },
            { text: "Green", category: [] },
            { text: "Red", category: [] },
            { text: "Yellow", category: [] },
            { text: "Black", category: [] },
            { text: "White", category: [] }
        ]
    },
    {
        question: "Which working environment sounds most interesting?",
        answers: [
            { text: "A technology company", category: ["technology"] },
            { text: "A hospital or healthcare centre", category: ["healthcare"] },
            { text: "An office or business environment", category: ["business"] },
            { text: "A creative studio", category: ["arts"] },
            { text: "A science laboratory", category: ["science"] },
            { text: "An engineering or construction site", category: ["engineering"] },
            { text: "A school or educational centre", category: ["education"] },
            { text: "A government or legal organisation", category: ["public"] }
        ]
    },
    {
        question: "Which problem would you most like to help solve?",
        answers: [
            { text: "Making technology safer and easier to use", category: ["technology"] },
            { text: "Helping sick people get better", category: ["healthcare"] },
            { text: "Helping a business grow and succeed", category: ["business"] },
            { text: "Sharing ideas through art, design or stories", category: ["arts"] },
            { text: "Understanding diseases, climate or the universe", category: ["science"] },
            { text: "Building safe bridges, roads or machines", category: ["engineering"] },
            { text: "Helping students learn and succeed", category: ["education"] },
            { text: "Making laws and communities fairer", category: ["public"] }
        ]
    },
    {
        question: "Which school project would you enjoy the most?",
        answers: [
            { text: "Programming a game or app", category: ["technology"] },
            { text: "Researching how the body fights illness", category: ["healthcare"] },
            { text: "Running a mini company or fundraiser", category: ["business"] },
            { text: "Designing a poster, film or fashion piece", category: ["arts"] },
            { text: "Doing a lab experiment and recording results", category: ["science"] },
            { text: "Building a bridge or machine model", category: ["engineering"] },
            { text: "Teaching a lesson to younger students", category: ["education"] },
            { text: "Organising a class debate or mock trial", category: ["public"] }
        ]
    }
];

let currentQuestion = 0;

let quizScores = {
    technology: 0,
    healthcare: 0,
    business: 0,
    arts: 0,
    science: 0,
    engineering: 0,
    education: 0,
    public: 0
};


function shuffleArray(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}


function startQuiz() {
    if (!quizContainer) return;

    currentQuestion = 0;

    Object.keys(quizScores).forEach(key => {
        quizScores[key] = 0;
    });

    showQuestion();
}


function showQuestion() {
    if (!quizContainer) return;

    const question = quizQuestions[currentQuestion];

    quizContainer.innerHTML = "";

    const progress = document.createElement("p");
    progress.className = "quiz-progress";
    progress.textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    const heading = document.createElement("h3");
    heading.textContent = question.question;

    const answerList = document.createElement("div");
    answerList.className = "quiz-answers";

    shuffleArray(question.answers).forEach(answer => {
        const button = document.createElement("button");
        button.className = "quiz-answer";
        button.type = "button";
        button.textContent = answer.text;

        button.addEventListener("click", () => {
            answer.category.forEach(categoryId => {
                quizScores[categoryId]++;
            });
            currentQuestion++;

            if (currentQuestion < quizQuestions.length) {
                showQuestion();
            } else {
                showQuizResult();
            }
        });

        answerList.appendChild(button);
    });

    quizContainer.append(progress, heading, answerList);
}


function showQuizResult() {
    const highestScore = Math.max(...Object.values(quizScores));

    const matchingCategories = Object.keys(quizScores).filter(
        category => quizScores[category] === highestScore
    );

    quizContainer.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Your Career Interests";

    const description = document.createElement("p");

    description.textContent = matchingCategories.length > 1
        ? "You have interests across several areas. Explore these categories:"
        : "Your answers suggest you may enjoy exploring this career area:";

    quizContainer.append(heading, description);

    matchingCategories.forEach(categoryId => {
        const category = categories.find(
            item => item.id === categoryId
        );

        const resultCard = document.createElement("div");
        resultCard.className = "quiz-result-card";

        const name = document.createElement("h4");
        name.textContent = category.name;

        const careersText = document.createElement("p");
        careersText.textContent = careers[categoryId]
            .map(item => item.name)
            .join(" • ");

        resultCard.append(name, careersText);
        quizContainer.appendChild(resultCard);
    });

    const note = document.createElement("p");
    note.className = "quiz-note";
    note.textContent =
        "This quiz is a starting point for exploration, not a final career decision.";

    const restartButton = document.createElement("button");
    restartButton.className = "learn-more";
    restartButton.textContent = "Retake Quiz";
    restartButton.type = "button";
    restartButton.addEventListener("click", startQuiz);

    quizContainer.append(note, restartButton);
}

if (quizContainer) {
    startQuiz();
}


// ==========================================
// LIGHT AND DARK THEME
// ==========================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function updateTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);

    if (themeIcon) {
        themeIcon.textContent = isDark ? "☀️" : "🌙";
    }

    if (themeLabel) {
        themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
    }

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
    }
}

const savedTheme = localStorage.getItem("careerpath-theme");

const prefersDark = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

updateTheme(savedTheme ? savedTheme === "dark" : prefersDark);

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = !document.body.classList.contains("dark-theme");

        updateTheme(isDark);

        localStorage.setItem(
            "careerpath-theme",
            isDark ? "dark" : "light"
        );
    });
}
