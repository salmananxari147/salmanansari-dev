const ALIASES = [
  { test: /nexaflow|\bcrm\b|wuaze|lead management/, slug: 'nexaflow-crm' },
  { test: /help ?desk|helpdesk|ticket|nexadesk/, slug: 'it-help-desk' },
  { test: /hospital|welfare|patient|medical/, slug: 'hospital-management-system' },
  { test: /restur|restaur|dining|food|netlify|table book/, slug: 'resturent-dining' },
  { test: /elegance|élégance|couture/, slug: 'elegance-couture' },
  { test: /nexus|youware|future tech/, slug: 'nexus-tech' },
  { test: /junaid|brothers|fashion store|infinityfree/, slug: 'junaid-brothers-ecommerce' },
  { test: /velora|\bmern\b|footwear|ecommerce store/, slug: 'mern-ecommerce' },
];

function isUrduScript(str) {
  return /[\u0600-\u06FF]/.test(str);
}

function isRomanUrdu(str) {
  const s = ` ${String(str || '').toLowerCase()} `;
  const markers = [
    'kya', 'kaun', 'kon', 'hai', 'hain', 'ho', 'kahan', 'kidhar', 'karta', 'karte', 'krta', 'krte',
    'karti', 'batao', 'bata', 'dikhao', 'dikha', 'mujhe', 'mujhy', 'mera', 'meri', 'mere', 'apka',
    'aapka', 'aapki', 'apke', 'unka', 'uska', 'iski', 'kaise', 'kese', 'kis', 'kab', 'kyun', 'salam',
    'assalam', 'aoa', 'theek', 'shukriya', 'bohat', 'achha', 'acha', 'bhai', 'janaab', 'karo', 'karein',
    'hoga', 'hogi', 'wala', 'wali', 'chahiye', 'chahye', 'kitna', 'kitne', 'kitni', 'parhai', 'parha',
    'taleem', 'talim', 'tajarba', 'tajurba', 'banaya', 'banaye', 'banayi', 'banao', 'rehte', 'rehta',
    'rabta', 'raabta', 'baat', 'naam', 'kam', 'kaam', 'aata', 'ata', 'ati', 'aati', 'seekha', 'sikha',
    'jante', 'janta', 'maloom', 'pata', 'karo', 'karu', 'kare', 'sakta', 'skta', 'sakte', 'skte', 'konsa',
    'acha', 'konsi', 'kia', 'bhi', 'kuch', 'bhejo', 'number', 'bataye', 'batao', 'karen', 'krna'
  ];
  let matches = 0;
  for (const m of markers) {
    if (new RegExp(`\\b${m}\\b`, 'i').test(s)) matches += 1;
  }
  return matches >= 1;
}

function fold(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[?!.,:;]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isFollowUp(question) {
  const q = fold(question);
  if (!q) return false;
  if (/^(and |also |more|details?|uske bare|wo wala|same|ok and|aur |aur batao)\b/.test(q)) return true;
  const words = q.split(' ').filter(Boolean);
  return words.length <= 2 && !/^(hi|hello|hey|thanks|shukriya|education|projects?|skills?|contact|resume|cv)$/.test(q);
}

export function retrieve(question, knowledge, previous = '') {
  const rawOriginal = String(question || '').trim();
  const raw = fold(question);
  const prior = fold(previous);
  const q = isFollowUp(question) && prior ? `${prior} ${raw}` : raw;

  const roman = isRomanUrdu(rawOriginal);
  const urdu = isUrduScript(rawOriginal);
  const lang = urdu ? 'ur' : roman ? 'roman' : 'en';

  const whatsapp = knowledge.profile?.socials?.find((item) => item.id === 'whatsapp')?.href || 'https://wa.me/923229011489';
  const github = knowledge.profile?.socials?.find((item) => item.id === 'github')?.href || 'https://github.com/salmananxari147';
  const linkedin = knowledge.profile?.socials?.find((item) => item.id === 'linkedin')?.href || 'https://www.linkedin.com/in/salman-ansari-8a1a7a338/';
  const instagram = knowledge.profile?.socials?.find((item) => item.id === 'instagram')?.href || 'https://www.instagram.com/salmanansari.web/';
  const facebook = knowledge.profile?.socials?.find((item) => item.id === 'facebook')?.href || 'https://www.facebook.com/salmanansari.web';

  const fallback = lang === 'roman'
    ? `Main Salman Ansari ka official portfolio AI assistant hoon! Salman ek Full Stack Web Developer hain jo ASP.NET Core, PHP/MySQL, aur MERN Stack me expert hain. Aap mujhse unke live projects, skills, education ya services ke baare me pooch sakte hain, ya unse direct rabta kar sakte hain:\n\n💬 [WhatsApp (+92 322 9011489)](${whatsapp}) · 📬 [Contact Page](/contact)`
    : lang === 'ur'
    ? `میں سلمان انصاری کا پورٹ فولیو اسسٹنٹ ہوں۔ سلمان ایک فل اسٹیک ویب ڈویلپر ہیں جو ASP.NET Core، PHP/MySQL اور MERN Stack میں مہارت رکھتے ہیں۔ آپ ان سے براہ راست رابطہ کر سکتے ہیں:\n\n💬 [واٹس ایپ](${whatsapp}) · 📬 [رابطہ](/contact)`
    : `I am Salman Ansari's AI assistant. Salman is a Full Stack Web Developer specializing in ASP.NET Core, PHP/MySQL, and MERN Stack. You can ask me about his live projects, tech stack, education, or get in touch directly:\n\n💬 [WhatsApp (+92 322 9011489)](${whatsapp}) · 📬 [Contact Page](/contact)`;

  if (!q) return { matched: false, text: fallback };

  // Greetings & Small Talk
  if (
    /^(hi|hii|hello|hey|hy|yo|aoa|salam|asalam|assalam|assalamu ?alaikum|assalamualaikum|wsalam|walaikum)\b/.test(q) ||
    /^(kaise ho|kese ho|kya haal hai|kia haal hai|sab theek|sab kheriat|how are you|how r u|kya chal raha hai)/.test(q)
  ) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: 'Walaikum Assalam! Main theek hoon, shukriya. Main Salman Ansari ka personal AI assistant hoon. Main aapko unke projects, live websites, technical skills, education ya unse rabte (WhatsApp) ke baare mein sab kuch bata sakta hoon. Aap kya jaanna chahte hain?',
      };
    }
    if (lang === 'ur') {
      return {
        matched: true,
        text: 'وعلیکم السلام! میں بالکل ٹھیک ہوں۔ میں سلمان انصاری کا اے آئی اسسٹنٹ ہوں۔ آپ مجھ سے ان کے لائیو پروجیکٹس، مہارت، تعلیم اور رابطے کے بارے میں پوچھ سکتے ہیں۔',
      };
    }
    return {
      matched: true,
      text: `Hello! I am Salman's AI assistant. I can tell you all about ${knowledge.profile.name}'s live web apps, full-stack skills (.NET, PHP, MERN), education, and how to get in touch with him. What would you like to know?`,
    };
  }

  // Thanks / appreciation
  if (/^(thanks|thank you|shukriya|bohat shukriya|great|nice|ok|okay|theek hai|thik hai|zabardast)\b/.test(q) && q.split(' ').length <= 4) {
    if (lang === 'roman') {
      return { matched: true, text: 'Bohat shukriya! Agar aapko Salman ke kisi project, tech stack ya hiring ke hawaale se mazeed janna ho, toh zaroor batayein.' };
    }
    return { matched: true, text: 'You are welcome! Feel free to ask if you need any other information or want to hire Salman.' };
  }

  // Who are you / Assistant intro
  if (/who are you|tum kon ho|aap kon ho|kya kar sakte ho|what can you do|tumhara kaam kya hai/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: 'Main Salman Ansari ka AI assistant hoon! Mera kaam visitors aur clients ko Salman ke web development projects, live demo links, technical stacks (ASP.NET Core, PHP, MERN), education, aur direct contact information provide karna hai.',
      };
    }
    return {
      matched: true,
      text: "I am Salman Ansari's portfolio AI assistant. I can help you explore his live web projects, stack capabilities, education credentials, and connect you directly with him.",
    };
  }

  // Turnaround / Timeline / Delivery
  if (/time|timeline|kitna time|kitne din|how long|delivery|fast|duration|schedule|kab tak/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: 'Salman Ansari standard business websites 3 se 7 dino me, aur complex enterprise applications (CRMs, Portals, E-Commerce) 2 se 4 hafton me deliver karte hain. Exact timeline requirement analyze karne ke baad fix ki jaati hai.',
      };
    }
    return {
      matched: true,
      text: 'Standard websites are typically delivered within 3-7 days, while custom enterprise platforms (CRMs, E-commerce, Portals) take 2-4 weeks depending on scope and integrations.',
    };
  }

  // Database questions
  if (/database|sql|nosql|mongodb|sql server|mysql|schema|tables|db\b/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: 'Salman 3 major databases me expert hain:\n\n1. 🗄️ **SQL Server**: ASP.NET Core enterprise applications ke liye (Entity Framework Core, Stored Procedures, Indexing).\n2. 🐬 **MySQL**: PHP/WordPress web systems aur relational data ke liye.\n3. 🍃 **MongoDB**: MERN stack applications ke liye (Mongoose ODM, Document store).\n\nDatabase normalization aur fast indexing par khas focus hota hai.',
      };
    }
    return {
      matched: true,
      text: "Salman is proficient with three primary database engines:\n\n1. 🗄️ **Microsoft SQL Server**: Enterprise applications with Entity Framework Core, complex joins, and stored procedures.\n2. 🐬 **MySQL**: Production relational data storage for PHP/WordPress systems.\n3. 🍃 **MongoDB**: Document-oriented data store for high-throughput MERN applications with Mongoose.",
    };
  }

  // Architecture / Clean Code / REST API
  if (/clean code|architecture|mvc|rest api|backend|pattern|repository|jwt|auth/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: 'Salman Ansari hamesha industry-standard clean architecture follow karte hain: MVC pattern, Repository Pattern, Dependency Injection, RESTful API principles, aur JWT/Role-based secure authentication. Code maintainable, testable aur scalable hota hai.',
      };
    }
    return {
      matched: true,
      text: 'Salman strictly adheres to modern software architecture principles: MVC pattern, Repository pattern, Dependency Injection, secure JWT token-based auth, Role-Based Access Control (RBAC), and clean REST API contracts.',
    };
  }

  // Availability / Full-time vs Freelance
  if (/remote|full-?time|part-?time|freelance|job|hire|available|open for work|contract/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: `Salman Ansari is waqt available hain:\n\n- 💼 **Freelance / Contract Projects**: Direct client projects worldwide.\n- 🏢 **Full-Time / Hybrid Roles**: Karachi me on-site ya worldwide remote full-stack developer positions.\n\nAap foran rabta karke discussion shuru kar sakte hain:\n💬 [WhatsApp (+92 322 9011489)](${whatsapp})\n📬 [Contact Page](/contact)`,
      };
    }
    return {
      matched: true,
      text: `Salman Ansari is currently available for:\n\n- 💼 **Freelance & Contract Projects**: Remote client engagements worldwide.\n- 🏢 **Full-Time Software Roles**: Remote or Karachi-based full-stack developer opportunities.\n\nDirect contact:\n💬 [WhatsApp (+92 322 9011489)](${whatsapp}) · 📬 [Contact Page](/contact)`,
    };
  }

  // Pricing / Cost / Rates
  if (/price|cost|salary|fees|charges|kitna charge|kitne paise|budget|hourly|rates|rate kya hai|pese/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: `Salman ke projects ki pricing requirement, features, aur timeline par depend karti hai. Exact quote aur quick discussion ke liye aap direct Salman se WhatsApp par rabta kar sakte hain:\n\n💬 [WhatsApp (+92 322 9011489)](${whatsapp})\n📬 [Contact Form](/contact)`,
      };
    }
    return {
      matched: true,
      text: `Pricing depends on your project requirements and scope. Contact Salman directly for an accurate estimate and quick discussion:\n\n💬 [WhatsApp (+92 322 9011489)](${whatsapp})\n📬 [Contact Form](/contact)`,
    };
  }

  // Check specific named project
  const named = ALIASES.find((item) => item.test.test(q));
  if (named) {
    const project = knowledge.projects.find((item) => item.slug === named.slug);
    if (project) return { matched: true, text: projectAnswer(project, lang) };
  }

  const skill = matchSkill(q, knowledge.skills);
  const intents = scoreIntents(q, skill);

  // Phone / WhatsApp / Socials
  if (intents.socials >= 6) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: `Salman Ansari se rabta karne ke channels:\n\n- 📱 **WhatsApp / Phone**: [+92 322 9011489](${whatsapp})\n- 💼 **LinkedIn**: [Salman Ansari LinkedIn](${linkedin})\n- 💻 **GitHub**: [github.com/salmananxari147](${github})\n- 📸 **Instagram**: [instagram.com/salmanansari.web](${instagram})\n- 🌐 **Facebook**: [facebook.com/salmanansari.web](${facebook})\n- ✉️ **Message**: [Contact Page Form](/contact)`,
      };
    }
    return {
      matched: true,
      text: `Connect with Salman Ansari:\n\n- 📱 **WhatsApp / Phone**: [+92 322 9011489](${whatsapp})\n- 💼 **LinkedIn**: [LinkedIn Profile](${linkedin})\n- 💻 **GitHub**: [GitHub Profile](${github})\n- 📸 **Instagram**: [Instagram (@salmanansari.web)](${instagram})\n- 🌐 **Facebook**: [Facebook Page](${facebook})\n- ✉️ **Contact Form**: [Contact Page](/contact)`,
    };
  }

  // Contact / Hire
  if (intents.contact >= 6) {
    return { matched: true, text: contactAnswer(knowledge, whatsapp, github, linkedin, instagram, lang) };
  }

  // Resume / CV
  if (intents.resume >= 6) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: 'Salman ke do CVs available hain:\n\n1. **Web Developer CV** (Full Stack / PHP / MERN)\n2. **.NET CV** (ASP.NET Core / C# / SQL Server)\n\nAap inhein [Resume Page](/resume) par jakar direct download kar sakte hain.',
      };
    }
    return {
      matched: true,
      text: 'Two CVs are available for download:\n\n1. **Web Developer CV** (Full Stack / PHP / MERN)\n2. **.NET CV** (ASP.NET Core / C# / SQL Server)\n\nYou can view and download them on the [Resume page](/resume).',
    };
  }

  // Location
  if (intents.location >= 6) {
    if (lang === 'roman') {
      return { matched: true, text: `${knowledge.profile.name} Karachi, Pakistan mein based hain aur worldwide remote projects ke liye available hain.` };
    }
    return { matched: true, text: `${knowledge.profile.name} is based in ${knowledge.profile.location} and available for local & worldwide remote work.` };
  }

  // Education
  if (intents.education >= 6) {
    return { matched: true, text: educationAnswer(knowledge, lang) };
  }

  // Experience
  if (intents.experience >= 6) {
    return { matched: true, text: experienceAnswer(knowledge, lang) };
  }

  // Services / Making websites
  if (intents.services >= 6) {
    return { matched: true, text: servicesAnswer(knowledge, whatsapp, lang) };
  }

  // Live projects / Demos
  if (intents.live >= 6 || /live|demo|link|kahan dekhein|chala k|website link/.test(q)) {
    return { matched: true, text: liveProjectsAnswer(lang) };
  }

  // Specific skill inquiry
  if (skill && intents.projects < 6) {
    return { matched: true, text: skillAnswer(skill, knowledge, lang) };
  }

  // E-Commerce
  if (/e-?commerce|online store|\bshop\b|store|velora|junaid/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: `Salman ne do high-performance e-commerce platforms develop kiye hain:\n\n1. 🛍️ **[Velora Store (MERN Stack)](https://frontend-velora-store.vercel.app/)** — Modern reactive online shopping with React, Redux, Node.js, and MongoDB.\n2. 👔 **[Junaid Brothers E-Commerce (PHP & MySQL)](https://junaidbrothers.infinityfreeapp.com/)** — Full production fashion storefront with order management and session cart.\n\nDono projects live deployed hain!`,
      };
    }
    return {
      matched: true,
      text: `Salman has developed two major e-commerce platforms:\n\n1. 🛍️ **[Velora Store (MERN Stack)](https://frontend-velora-store.vercel.app/)** — Reactive shopping experience built with React, Redux Toolkit, Node.js, and MongoDB.\n2. 👔 **[Junaid Brothers E-Commerce (PHP & MySQL)](https://junaidbrothers.infinityfreeapp.com/)** — Complete fashion catalog with shopping bag and administrative order management.\n\nBoth are live and testable online!`,
    };
  }

  // Projects list
  if (intents.projects >= 6) {
    if (/\bphp\b|mysql/.test(q)) {
      return { matched: true, text: listAnswer('PHP and MySQL Projects', byStack(knowledge.projects, /php|mysql/i), lang) };
    }
    if (/dotnet|\.net|asp\.net|c#|csharp/.test(q)) {
      return { matched: true, text: listAnswer('.NET Projects', byStack(knowledge.projects, /asp\.net|c#/i), lang) };
    }
    if (/\breact\b|\bnode\b|express|mongodb|mern|frontend/.test(q)) {
      return { matched: true, text: listAnswer('React and MERN Projects', byStack(knowledge.projects, /react|node|express|mongodb|frontend/i), lang) };
    }
    return { matched: true, text: liveProjectsAnswer(lang) };
  }

  // All Skills
  if (intents.skills >= 6) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: `Salman Ansari ke core technical stacks:\n\n- ⚡ **ASP.NET Core & C#**: Entity Framework Core, SQL Server, MVC, REST APIs, Role-Based Access Control.\n- 🐘 **PHP & MySQL**: Custom MVC, WordPress, Database Schema Design, AJAX, Authentication.\n- ⚛️ **MERN Stack**: React, Node.js, Express.js, MongoDB Atlas, Redux Toolkit.\n- 🎨 **Frontend & UI**: HTML5, CSS3, JavaScript ES6+, Bootstrap 5, Tailwind CSS, Responsive Design.\n\nKisi specific stack par bane projects dekhne ke liye batayein!`,
      };
    }
    return {
      matched: true,
      text: `Salman Ansari's core technical expertise:\n\n- ⚡ **ASP.NET Core & C#**: EF Core, SQL Server, MVC Architecture, REST APIs, RBAC.\n- 🐘 **PHP & MySQL**: Custom MVC, WordPress, relational database design, AJAX.\n- ⚛️ **MERN Stack**: React, Node.js, Express.js, MongoDB, Redux Toolkit.\n- 🎨 **Frontend & UI**: HTML5, CSS3, modern JavaScript, Tailwind CSS, Bootstrap 5, fluid animations.`,
    };
  }

  // Bio / Intro / Who is Salman
  if (intents.bio >= 4 || /who is salman|salman kaun|kaun hai|about salman|intro/.test(q)) {
    return { matched: true, text: bioAnswer(knowledge, lang) };
  }

  // General programming, advice & intelligent assistant
  if (/which is better|recommend|kya behtar hai|suggest|kaise karein|help|advice|mashwara|comparison/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: `Aapki requirement ke mutabiq Salman best tech stack recommend karte hain:\n\n- Agar **Enterprise Portal / Banking / Complex RBAC** hai toh **ASP.NET Core & SQL Server** sabse secure aur fast rehta hai.\n- Agar **Interactive Web App / Modern Startup / SaaS** hai toh **MERN Stack (React + Node.js)** flexible rehta hai.\n- Agar **Fast E-Commerce / CMS** hai toh **PHP/MySQL & WordPress** cost-effective solution hai.\n\nAap apna specific idea Salman se direct WhatsApp par discuss kar sakte hain:\n💬 [WhatsApp (+92 322 9011489)](${whatsapp})`,
      };
    }
    return {
      matched: true,
      text: `Depending on your goal, Salman recommends tailored architectures:\n\n- **ASP.NET Core & SQL Server** for enterprise security, high-load transactional systems, and structured RBAC.\n- **MERN Stack (React + Node.js)** for dynamic, single-page reactive SaaS apps with fast iteration.\n- **PHP & MySQL** for robust custom e-commerce and CMS platforms.\n\nDiscuss your project architecture directly with Salman on [WhatsApp (+92 322 9011489)](${whatsapp}).`,
    };
  }

  // Joke / Fun
  if (/joke|latifa|hansi|funny|boring/.test(q)) {
    if (lang === 'roman') {
      return {
        matched: true,
        text: 'Programmer Joke 😄:\n\nClient: "Website me bas 2 minute ka chhota sa change karna hai!"\nDeveloper: *6 ghante baad, 47 stackoverflow tabs open, aur database crash!* 💻☕\n\nKhair, Salman Ansari ke sath aapka project bilkul smooth aur bug-free deliver hota hai! Kisi project ke baare me baat karein?',
      };
    }
    return {
      matched: true,
      text: "Programmer humor 😄:\n\"There are 10 types of people in the world: those who understand binary, and those who don't.\"\n\nJokes aside, Salman Ansari builds clean, production-grade applications that don't crash in production! Anything specific you would like to know about his projects?",
    };
  }

  // Rank projects
  const ranked = rankProjects(q, knowledge.projects);
  if (ranked && ranked.score >= 2) {
    return { matched: true, text: projectAnswer(ranked.project, lang) };
  }

  if (skill) {
    return { matched: true, text: skillAnswer(skill, knowledge, lang) };
  }

  return { matched: false, text: fallback };
}

function scoreIntents(q, skill) {
  const hit = (weight, pattern) => (pattern.test(q) ? weight : 0);
  return {
    socials: Math.max(
      hit(8, /number|phone|mobile|whatsapp|insta|instagram|facebook|\bfb\b|social|call/),
      hit(7, /kahan rabta|kaise baat/),
    ),
    contact: Math.max(
      hit(8, /contact|hire|email|reach|get in touch|message (him|you)|rabta|raabta|kaise baat|kaam chahiye|available|open to work|freelance|looking for work/),
      hit(7, /can i (hire|contact)|kaise contact|are you available/),
    ),
    resume: hit(8, /\bcv\b|resume|download cv/),
    location: hit(8, /where (are|is|does|do) (you|u|he|salman)|where.*(from|live)|location|karachi|pakistan|based in|which city|from where|live in|kahan (rehta|rehte|se)|kidhar (rehta|hai)/),
    education: hit(8, /educat|aptech|diploma|\bhsc\b|jinnah|studied|study|degree|qualification|parhai|taleem|talim|college|school|convent/),
    experience: hit(8, /experience|visual technology|internship|worked at|work history|tajarba|tajurba|kitna tajarba|kitne saal/),
    services: hit(7, /service|offer|kya kya banata|what do you offer|full stack service|what (can|does) (he|you) (build|make|offer)|make (a )?websites?|build (a )?websites?|website bana|banwana|banwani/),
    live: hit(8, /live demo|live link|deployed|hosted|working link|website link/),
    projects: Math.max(
      hit(8, /project|portfolio|how many|show me (his|your)|dikhao|built project|kaam|kya banaya|banaye/),
      hit(6, /work (he|you) (have|has|did)|(his|your) work/),
    ),
    skills: Math.max(
      hit(8, /skill|technolog|stack|language|framework|what (does he|do you) know|kya aata|kya ata|kya seekha|tools|tech stack/),
      skill ? 4 : 0,
    ),
    bio: Math.max(
      hit(8, /who is|who are (you|u)|what does (he|salman) do|what do you do|tell me about|about (salman|you)|introduce|yourself|bare me|baare|name|naam|kaun (hai|ho)|kon (hai|ho)|taaruf/),
      hit(5, /developer|full stack|who are he|he is who/),
    ),
  };
}

function contactAnswer(knowledge, whatsapp, github, linkedin, instagram, lang) {
  if (lang === 'roman') {
    return `Aap Salman Ansari se direct rabta kar sakte hain:\n\n- 💬 **WhatsApp**: [+92 322 9011489](${whatsapp})\n- 📬 **Contact Form**: [Contact Page](/contact)\n- 💼 **LinkedIn**: [Salman Ansari LinkedIn](${linkedin})\n- 💻 **GitHub**: [Salman Ansari GitHub](${github})\n- 📸 **Instagram**: [instagram.com/salmanansari.web](${instagram})`;
  }
  return `You can get in touch with Salman Ansari directly:\n\n- 💬 **WhatsApp**: [+92 322 9011489](${whatsapp})\n- 📬 **Contact Form**: [Contact Page](/contact)\n- 💼 **LinkedIn**: [LinkedIn Profile](${linkedin})\n- 💻 **GitHub**: [GitHub Profile](${github})\n- 📸 **Instagram**: [Instagram Profile](${instagram})`;
}

function educationAnswer(knowledge, lang) {
  if (lang === 'roman') {
    return `Salman Ansari ki education background:\n\n🎓 **Academic Background**:\n- **Intermediate (HSC)** in Commerce — Jinnah Government College, Karachi.\n- **Convent Grammer School** — Matriculation with Computer Science as major subject.\n\n💻 **Current Education & Training**:\n- **Web Development Course** — Aptech Learning Center (HTML5, CSS3, JavaScript, PHP, ASP.NET Core, C#, Database Management).\n- **Complete IT & Web Development Course** (3-Year Program) — Professional hands-on web technologies and software engineering.`;
  }
  return `Salman Ansari's education background:\n\n🎓 **Academic Background**:\n- **Intermediate (HSC) in Commerce** — Jinnah Government College, Karachi.\n- **Convent Grammar School** — Matriculation with Computer Science.\n\n💻 **Current Education & Training**:\n- **Web Development Course** — Aptech Learning Center (HTML5, CSS3, JS, PHP, ASP.NET Core, C#, SQL Server).\n- **Complete IT & Web Development Course** (3-Year Program) — Modern web architecture and hands-on software development.`;
}

function experienceAnswer(knowledge, lang) {
  if (lang === 'roman') {
    return `Salman ko 2+ saal ka practical web development experience hai. Unhone production e-commerce systems (PHP & MERN - Junaid Brothers, Velora Store, ÉLÉGANCE COUTURE), enterprise ASP.NET Core portals (NexaDesk), aur CRM solutions (NexaFlow) banaye aur deploy kiye hain.`;
  }
  return `Salman has 2+ years of hands-on full-stack development experience designing and launching enterprise ASP.NET Core web apps, production PHP/MySQL systems, and scalable MERN applications.`;
}

function servicesAnswer(knowledge, whatsapp, lang) {
  if (lang === 'roman') {
    return `Salman Ansari ye services provide karte hain:\n\n1. 🌐 **Custom Web Development**: PHP/MySQL, ASP.NET Core, aur MERN stack par responsive web apps.\n2. 🛒 **E-Commerce Solutions**: Product catalog, cart, checkout, order management, aur admin dashboard.\n3. 📊 **Business Portals & CRM**: Lead management, ticketing systems, healthcare portals.\n4. 📱 **Frontend & UI/UX**: Fast, mobile-first, animated modern interfaces.\n\nAap apna project discuss karne ke liye direct Salman se [WhatsApp](${whatsapp}) ya [Contact Page](/contact) par baat kar sakte hain.`;
  }
  return `Services offered by Salman Ansari:\n\n1. 🌐 **Full Stack Web Development**: ASP.NET Core, PHP/MySQL, MERN Stack.\n2. 🛒 **E-Commerce Platforms**: Complete digital storefronts with catalog, cart, and payment workflows.\n3. 📊 **Enterprise Portals & CRM**: Lead pipelines, support desk tickets, and healthcare portals.\n4. 📱 **Frontend Architecture**: Fast, mobile-responsive, animated UI with clean UX.\n\nReach out to discuss your project:\n[WhatsApp (+92 322 9011489)](${whatsapp}) · [Contact Page](/contact)`;
}

function liveProjectsAnswer(lang) {
  if (lang === 'roman') {
    return `Salman Ansari ke live deployed projects:\n\n1. 👔 **[Junaid Brothers E-Commerce](https://junaidbrothers.infinityfreeapp.com/)** — Full-featured fashion storefront (PHP & MySQL).\n2. 🛠️ **[NexaDesk IT Support](https://www.salmandevelopernexadesk.somee.com/)** — Role-based enterprise ticket management (ASP.NET Core & SQL Server).\n3. 📈 **[NexaFlow CRM](https://nexaflowcrm.wuaze.com/auth/login.php)** — Client pipeline & lead tracker (PHP & MySQL).\n4. 🛍️ **[Velora Store](https://frontend-velora-store.vercel.app/)** — Modern reactive footwear e-commerce (MERN Stack).\n5. 🍽️ **[Resturent Dining & Table Booking](https://salmananxari.netlify.app/)** — Fine dining & menu UX showcase (HTML, CSS, JS).\n6. ⚡ **[NEXUS Future Tech](https://salmanproject.youware.app/)** — Next-gen dark-mode electronics storefront.\n\nAap in sabhi links par click karke direct live website dekh sakte hain!`;
  }
  return `Salman Ansari's live projects:\n\n1. 👔 **[Junaid Brothers E-Commerce](https://junaidbrothers.infinityfreeapp.com/)** — Fashion e-commerce platform (PHP & MySQL).\n2. 🛠️ **[NexaDesk IT Support](https://www.salmandevelopernexadesk.somee.com/)** — Enterprise ticket management (ASP.NET Core & SQL Server).\n3. 📈 **[NexaFlow CRM](https://nexaflowcrm.wuaze.com/auth/login.php)** — Client interactions & pipeline CRM (PHP & MySQL).\n4. 🛍️ **[Velora Store](https://frontend-velora-store.vercel.app/)** — Reactive footwear e-commerce (MERN Stack).\n5. 🍽️ **[Resturent Dining & Booking](https://salmananxari.netlify.app/)** — Fine dining experience & table reservation (HTML, CSS, JS).\n6. ⚡ **[NEXUS Future Tech](https://salmanproject.youware.app/)** — Futuristic electronics & hardware storefront.\n\nClick any link above to visit the live websites!`;
}

function bioAnswer(knowledge, lang) {
  const { name, role, location } = knowledge.profile;
  if (lang === 'roman') {
    return `${name} Karachi, Pakistan se ek ${role} hain. Unka focus high-performance web applications par hai — chahe responsive frontends hon ya scalable backends (ASP.NET Core, PHP, MERN). Unke banaye systems me e-commerce, enterprise help desks, aur CRMs shamil hain.`;
  }
  return `${name} is a ${role} based in ${location}. He specializes in crafting modern, high-performance web applications spanning ASP.NET Core MVC & C#, PHP & MySQL, and the MERN Stack.`;
}

function skillAnswer(skill, knowledge, lang) {
  const used = knowledge.projects.filter((project) =>
    project.stack.some((item) => item.toLowerCase().includes(skill.toLowerCase().split(' ')[0]))
  );
  const where = used.length ? ` (${used.map((project) => project.title).join(', ')})` : '';
  if (lang === 'roman') {
    return `Ji bilkul! ${skill} Salman ke primary tech stack me shamil hai${where ? `, aur unhone ispar projects jese ${used[0]?.title || 'web apps'} develop kiye hain` : ''}. Mazeed janne ke liye [Projects Page](/projects) dekhein.`;
  }
  return `Yes. ${skill} is a core part of Salman's stack.${where ? ` He used it on projects like ${used.map((p) => p.title).join(', ')}.` : ''}`;
}

function projectAnswer(project, lang) {
  const live = project.live ? `\n🔗 **Live Demo**: [Visit Live Website ↗](${project.live})` : '';
  if (lang === 'roman') {
    return `**${project.title}**\n\n${project.summary}\n\n🛠️ **Tech Stack**: ${project.stack.join(', ')}${live}\n\nMazeed details: [${project.title} Case Study](${project.path})`;
  }
  return `**${project.title}**\n\n${project.summary}\n\n🛠️ **Tech Stack**: ${project.stack.join(', ')}${live}\n\nRead more on the [${project.title} Case Study](${project.path})`;
}

function listAnswer(label, projects, lang) {
  const lines = projects.map((project) => {
    const liveLink = project.live ? ` — [Live Demo ↗](${project.live})` : '';
    return `- **[${project.title}](${project.path})** (${project.stack.join(', ')})${liveLink}`;
  });
  const heading = lang === 'roman' ? `Salman ke Projects` : label;
  return `${heading}:\n\n${lines.join('\n')}\n\nMazeed dekhne ke liye [Projects Page](/projects) visit karein.`;
}

function byStack(projects, pattern) {
  return projects.filter((project) => pattern.test(`${project.category} ${project.stack.join(' ')} ${project.title}`));
}

function matchSkill(question, skills) {
  return skills.find((skill) => {
    const name = skill.toLowerCase();
    const escaped = name.replace(/[.+#]/g, '\\$&');
    if (new RegExp(`\\b${escaped}\\b`, 'i').test(question)) return true;
    if (name === 'asp.net core' && /asp\.net|\.net|dotnet/.test(question)) return true;
    if (name === 'c#' && /c#|csharp|c sharp/.test(question)) return true;
    if (name === 'node.js' && /\bnode\b|nodejs/.test(question)) return true;
    if (name === 'express.js' && /\bexpress\b/.test(question)) return true;
    if (name === 'sql server' && /\bsql\b/.test(question)) return true;
    if (name === 'javascript' && /\bjs\b/.test(question)) return true;
    if (name === 'wordpress' && /wordpress|wp\b/.test(question)) return true;
    return false;
  });
}

function rankProjects(question, projects) {
  const stop = new Set([
    'the', 'a', 'an', 'is', 'are', 'what', 'who', 'how', 'his', 'about', 'tell', 'show',
    'project', 'projects', 'salman', 'does', 'have', 'with', 'and', 'for', 'from', 'that',
    'this', 'where', 'many', 'does', 'he', 'kya', 'hai', 'dikhao', 'banaya'
  ]);
  const words = question.split(/[^a-z0-9+#]+/).filter((word) => word.length > 2 && !stop.has(word));
  let best = null;
  for (const project of projects) {
    const title = project.title.toLowerCase();
    const blob = `${title} ${project.summary} ${project.overview} ${project.solution || ''} ${project.stack.join(' ')} ${project.slug}`.toLowerCase();
    let score = 0;
    for (const word of words) {
      if (title.includes(word)) score += 3;
      else if (blob.includes(word)) score += 1;
    }
    if (!best || score > best.score) best = { project, score };
  }
  return best && best.score > 0 ? best : null;
}
