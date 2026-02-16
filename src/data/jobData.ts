import type { Job } from '../types/Job';

const companies = [
    'Infosys', 'TCS', 'Wipro', 'Accenture', 'Capgemini', 'Cognizant',
    'IBM', 'Oracle', 'SAP', 'Dell',
    'Amazon', 'Flipkart', 'Swiggy', 'Razorpay', 'PhonePe', 'Paytm',
    'Zoho', 'Freshworks', 'Juspay', 'CRED',
    'Zomato', 'Ola', 'Urban Company', 'Groww', 'Zerodha',
    'Microsoft', 'Google', 'Adobe', 'Cisco', 'Salesforce'
];

const roles = [
    'SDE Intern', 'Graduate Engineer Trainee', 'Junior Backend Developer',
    'Frontend Intern', 'QA Intern', 'Data Analyst Intern',
    'Java Developer', 'Python Developer', 'React Developer', 'Full Stack Developer',
    'DevOps Engineer', 'Machine Learning Engineer', 'Product Analyst', 'UX Designer'
];

const locations = ['Bangalore', 'Hyderabad', 'Pune', 'Chennai', 'Mumbai', 'Delhi NCR', 'Gurgaon', 'Noida', 'Kolkata', 'Ahmedabad'];
const modes: ('Remote' | 'Hybrid' | 'Onsite')[] = ['Remote', 'Hybrid', 'Onsite'];
const experiences: ('Fresher' | '0-1' | '1-3' | '3-5')[] = ['Fresher', '0-1', '1-3', '3-5'];
const sources: ('LinkedIn' | 'Naukri' | 'Indeed')[] = ['LinkedIn', 'Naukri', 'Indeed'];
const salaryRanges = ['3–5 LPA', '6–10 LPA', '10–18 LPA', '₹15k–₹40k/month', '₹20k–₹50k/month', 'Not Disclosed'];

const skillsPool = [
    'Java', 'Python', 'React', 'Node.js', 'SQL', 'AWS', 'Docker', 'Kubernetes',
    'C++', 'JavaScript', 'TypeScript', 'Go', 'Rust', 'Spring Boot', 'Django',
    'Flask', 'MongoDB', 'PostgreSQL', 'Redis', 'Kafka', 'HTML', 'CSS', 'Redux'
];

const descriptions = [
    "We are looking for a passionate developer to join our team. You will be responsible for building scalable web applications and ensuring high performance.",
    "Exciting opportunity for freshers to kickstart their career in software development. Training will be provided on cutting-edge technologies.",
    "Join our dynamic team to work on challenging projects. Good knowledge of algorithms and data structures is required.",
    "Seeking an intern with a strong foundation in computer science principles. You will work closely with senior engineers on real-world problems.",
    "Responsible for developing and maintaining backend services. Experience with cloud platforms is a plus.",
    "Looking for a frontend enthusiast who loves creating beautiful user interfaces. Familiarity with modern frameworks is essential."
];

const generateJob = (id: number): Job => {
    const company = companies[Math.floor(Math.random() * companies.length)];
    const title = roles[Math.floor(Math.random() * roles.length)];
    const exp = experiences[Math.floor(Math.random() * experiences.length)];

    // Adjust salary based on experience roughly
    let salary = salaryRanges[Math.floor(Math.random() * salaryRanges.length)];
    if (title.includes('Intern')) {
        salary = ['₹15k–₹40k/month', '₹20k–₹50k/month'][Math.floor(Math.random() * 2)];
    } else if (exp === '3-5') {
        salary = ['10–18 LPA', '18–25 LPA', 'Not Disclosed'][Math.floor(Math.random() * 3)];
    }

    const numSkills = 3 + Math.floor(Math.random() * 4);
    const jobSkills = [];
    for (let i = 0; i < numSkills; i++) {
        jobSkills.push(skillsPool[Math.floor(Math.random() * skillsPool.length)]);
    }

    return {
        id: `job-${id}`,
        title: title,
        company: company,
        location: locations[Math.floor(Math.random() * locations.length)],
        mode: modes[Math.floor(Math.random() * modes.length)],
        experience: exp,
        skills: Array.from(new Set(jobSkills)), // Unique skills
        source: sources[Math.floor(Math.random() * sources.length)],
        postedDaysAgo: Math.floor(Math.random() * 11),
        salaryRange: salary,
        applyUrl: `https://www.${sourceToDomain(sources[Math.floor(Math.random() * sources.length)])}/${id}`,
        description: descriptions[Math.floor(Math.random() * descriptions.length)] + " " + descriptions[Math.floor(Math.random() * descriptions.length)]
    };
};

const sourceToDomain = (source: string) => {
    switch (source) {
        case 'LinkedIn': return 'linkedin.com/jobs';
        case 'Naukri': return 'naukri.com/job-listings';
        case 'Indeed': return 'in.indeed.com/viewjob';
        default: return 'example.com';
    }
}

export const jobData: Job[] = Array.from({ length: 60 }, (_, i) => generateJob(i + 1));
