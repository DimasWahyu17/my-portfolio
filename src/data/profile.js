export const profile = {
  name: 'Dimas Wahyu',
  roles: ['Web Developer', 'Mobile Developer', 'Fullstack Developer'],
  lead: 'Fresh Graduate in Informatics (S1) from Universitas Jenderal Achmad Yani Yogyakarta, focused on web and mobile application development and document management systems.',
  about: [
    'Fresh Graduate in Informatics (S1) from Universitas Jenderal Achmad Yani Yogyakarta, focused on web and mobile application development and document management systems.',
    'Experienced as an ICT Intern at the Salatiga City Education Office and led a fullstack team in building a decision support system (React, Flask, MySQL). Disciplined, adaptive, and solution-oriented — comfortable working in collaborative team environments.',
  ],
  education: {
    school: 'Universitas Jenderal Achmad Yani Yogyakarta',
    degree: 'Bachelor of Informatics (S1)',
    location: 'Sleman Regency, Special Region of Yogyakarta, Indonesia',
    gpa: '3.69',
    period: '2022 – 2026',
  },
  looking: ['Web Developer', 'Mobile Developer', 'Fullstack Developer'],
  languages: [
    { name: 'Indonesian', level: 'Active (spoken & written)' },
    { name: 'English', level: 'Good listening & reading comprehension; speaking skills are still developing' },
  ],
  achievements: [
    {
      title: 'Intellectual Property Right (HKI) for Computer Program: Malioboro Transport',
      period: 'January 2025',
      role: 'Lead Fullstack Developer — Decision Support System Project (AHP Method)',
    },
  ],
  phone: '083879336341',
  email: 'ryudimas17@gmail.com',
  address: 'Godean, Yogyakarta',
  github: 'https://github.com/DimasWahyu17',
  linkedin: 'https://www.linkedin.com/in/dimas-wahyu-2b6b64276',
  portfolio: 'https://dimaswahyu17.github.io/portofolio/',
  cv: './CV_Dimas_Wahyu.pdf',
};

export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;
