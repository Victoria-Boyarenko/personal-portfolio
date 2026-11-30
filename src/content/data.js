// Add only verified public information. Import local images from ../assets when available.
export const profile = {photo:null, github:null, email:null};
export const education = [
 {dates:'2013–2024', key:'school'}, {dates:'2023–2024',key:'art'}, {dates:'2023–2024',key:'aiplus'}, {dates:'2024–',key:'kbtu'}
];
export const skills = [['Python','C++','Java','JavaScript'],['HTML','CSS','Angular','Django'],['SQL','PostgreSQL'],['GitHub','Postman','Cisco Packet Tracer','Adobe Photoshop','Microsoft Excel']];
// Add verified subject names, e.g. {ru:'...',kz:'...',en:'...'}.
export const semesters = Array.from({length:5},(_,i)=>({number:i+1,subjects:[]}));
export const projects = ['Anime Store','Python Games','Phonebook','University Management System','Smart Campus Room Availability Checker','GoodTill','Anime Fan Website'].map((name,i)=>({name,github:null,technologies: i===1?['Python']:i===4?['Python','React','TypeScript']:[]}));
// {src: importedImage, alt:{ru:'...',kz:'...',en:'...'}}
export const gallery=[];
