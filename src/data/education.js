export const academicEducation = [
  {
    id: 'hsc',
    title: 'Intermediate (HSC)',
    place: 'Commerce',
    detail: 'Completed Intermediate (HSC) in Commerce from Jinnah Government College, Karachi. Gained foundational knowledge in accounting, economics, and business studies. This education helped develop analytical thinking and a basic understanding of commercial concepts.',
    icon: 'study',
  },
  {
    id: 'convent-grammar',
    title: 'Convent Grammer School',
    place: 'Matriculation',
    detail: 'Completed Matriculation from Convent Grammar School with Computer Science as a major subject. Developed a strong foundation in basic computing, problem-solving, and technology concepts. This early exposure enhanced interest and skills in the field of technology.',
    icon: 'school',
  },
];

export const currentEducation = [
  {
    id: 'aptech-web',
    title: 'Web Development Course',
    place: 'Aptech Learning Center',
    detail: 'Currently enrolled in a comprehensive Web Development course at Aptech Learning Center. The program covers both front-end and back-end technologies, including HTML5, CSS3, JavaScript, PHP, ASP.NET Core, C#, and database management. This course focuses on building dynamic, responsive, and secure web applications.',
    icon: 'screen',
  },
  {
    id: 'complete-it',
    title: 'Complete IT & Web Development Course',
    place: 'Professional Training Program',
    detail: 'Currently enrolled in a 3-year Complete IT and Web Development course, focusing on modern web technologies, programming concepts, and practical development skills. This program is designed to build a strong foundation in the IT field with hands-on project experience.',
    icon: 'screen',
  },
];

// Backward compatibility
export const education = [...academicEducation, ...currentEducation];
export const experience = [];
