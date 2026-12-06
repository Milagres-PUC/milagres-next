export const college = {
  name: 'Milagres PU College',
  since: 1982,
  address: 'Milagres PU College, Hampankatta, Mangaluru, Karnataka 575001',
  phones: ['0824-2448633', '9902048633', '6366215537'],
  email: 'milagrespucmangalore@yahoo.co.in',
  principal: 'Mr. Melwin A. Vas',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Milagres+PU+College+Hampankatta+Mangaluru',
  instagram: 'https://www.instagram.com/milagrespucollege/',
  admissionForm: 'https://docs.google.com/forms/d/e/1FAIpQLSdTwoN8ynyn7jfw2vXhzU3fWuWQNXiJmHYWJZIpr4TBgVcnmw/viewform',
  // Paste the student portal link here when it is ready.
  loginUrl: '',
};

export type Combo = { code: string; stream: 'Science' | 'Commerce'; subjects: string[] };

export const combos: Combo[] = [
  { code: 'PCMB', stream: 'Science', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'] },
  { code: 'PCMC', stream: 'Science', subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'] },
  { code: 'CSBA', stream: 'Commerce', subjects: ['Computer Science', 'Statistics', 'Business Studies', 'Accountancy'] },
  { code: 'HEBA', stream: 'Commerce', subjects: ['History', 'Economics', 'Business Studies', 'Accountancy'] },
  { code: 'CEBA', stream: 'Commerce', subjects: ['Computer Science', 'Economics', 'Business Studies', 'Accountancy'] },
  { code: 'SEBA', stream: 'Commerce', subjects: ['Statistics', 'Economics', 'Business Studies', 'Accountancy'] },
];

export const features = [
  'Value-based quality education since 1982',
  'Opportunity for all-round development',
  'Co-education',
  'Experienced, dedicated and efficient faculty',
  'Affordable fee structure',
  'Sports, games and extra-curricular activities through clubs and associations',
  'Best performing NSS unit',
  'In-campus counselling by qualified persons',
  'Remedial classes for slow learners',
  'Career guidance by professionals',
  'CA coaching classes',
  'Located in the heart of Mangaluru city',
  'Scholarship for meritorious students*',
  'Special consideration in fees and uniforms for girls*',
];

export const clubs = [
  { title: 'NSS Unit', text: 'Cleanliness drives and outreach visits, such as the one to Seon Ashram, Gandibagilu.' },
  { title: 'Youth Red Cross Unit', text: 'Works with the NSS Unit on cleanliness and outreach programmes.' },
  { title: 'Eco Club', text: 'Organised Vanamahotsava Day with tree plantation on the college grounds.' },
  { title: 'Cultural Club', text: 'Runs cultural events with the Student Council, such as Onam.' },
  { title: 'Anti-Drug Cell', text: 'Organises drug abuse awareness programmes.' },
  { title: 'Student Council', text: 'Elected representatives who help organise Teachers’ Day, Onam and more.' },
];

export const programmes: { month: string; items: string[] }[] = [
  { month: 'June', items: ['Anti-Drug Day', 'Students Council Inauguration', 'Club Inauguration', 'Vanamahotsava', 'Freshers Day', 'Orientation Programme, 2nd PUC', 'Orientation Programme, 1st PUC', 'Yoga Day'] },
  { month: 'July', items: ['Talent Fest', 'Institutional Feast Day', 'College Assembly, 1st PUC', 'College Assembly, 2nd PUC'] },
  { month: 'August', items: ['Lab Inauguration', 'Independence Day', 'Throw Ball Match at Father Muller Stadium', 'Cleaning by NSS', 'Onam Celebration', 'Parents Teachers Meeting', 'Cleaning by Students Council', 'Kabaddi Match'] },
  { month: 'September', items: ['Outreach Programme, NSS', 'Teachers Day', 'Kabaddi Match, Taluk Level', 'Milagres Kabaddi League Match', 'Mangalore Taluk Level Throw Ball Match', 'Karate Tournament, District Level'] },
  { month: 'October', items: ['Gandhi Jayanti', 'Father Muller Hospital Science Fest', 'Career Guidance Programme'] },
  { month: 'November', items: ['Sports Meet', 'Children’s Day Celebration'] },
];

export const rules = [
  { title: 'College timings', text: 'Be in college by 8.50 am. Morning session 8.55 am to 12.40 pm. Lunch break 12.40 to 1.25 pm. Afternoon session 1.25 to 3.15 pm. Saturday 8.55 am to 12.15 pm.' },
  { title: 'Latecomers', text: 'A late student cannot attend the first hour, gets no attendance for it and stays one hour after college. The gate closes at 9.00 am.' },
  { title: 'Absence', text: 'Leave only in an emergency. Bring a leave note in the diary signed by a parent, and send a voice note to the Class Guide before 8.45 am. If a student falls sick in college, parents are called to collect them.' },
  { title: 'Attendance', text: 'At least 75% attendance in every subject is needed to sit the annual or public exam. Students with 100% attendance are rewarded at the end of the year.' },
  { title: 'Uniform and ID card', text: 'Only the prescribed uniform on all days, with proper haircuts and clean shaves for boys. The college ID card must be worn at all times on campus.' },
  { title: 'Food', text: 'Lunch only in the classrooms during the lunch break. No other food inside the college building. Chips, paan packets and chewing gum are fined.' },
  { title: 'Vehicles', text: 'As per government order, students up to II PUC may not bring their vehicles.' },
  { title: 'Language', text: 'Students speak English within the college premises. Other languages are fined.' },
  { title: 'Books', text: 'Keep the language textbooks (English, Hindi or Kannada) and use the college long notebooks for every subject. Never leave notebooks in the desk.' },
  { title: 'Mobile phones and gadgets', text: 'Mobile phones, smart watches and electronic gadgets are strictly not allowed on campus. They are confiscated and not returned.' },
  { title: 'Tests and exams', text: 'Two tests and one mid-term exam a year count towards internal assessment, along with assignments submitted on time. Malpractice is a serious offence.' },
  { title: 'Discipline', text: 'Repeated rule breaking leads to a fine, then a warning letter and a call to parents, and finally suspension or dismissal.' },
  { title: 'College calendar', text: 'Students bring the calendar every day. Parents are advised to read it.' },
  { title: 'Good study habits', text: 'Set clear goals, be attentive in class, make a study schedule, organise a study space, revise regularly, take practice tests, stay healthy and stay positive.' },
];
