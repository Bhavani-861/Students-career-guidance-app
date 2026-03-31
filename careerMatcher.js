// Career Matching Algorithm
// Uses RIASEC scores, Big Five traits, aptitude scores, and skills to match careers

const careerProfiles = [
    {
        id: 1,
        title: 'Software Engineer',
        cluster: 'Technology',
        riasec: { R: 3, I: 9, A: 5, S: 4, E: 3, C: 7 },
        bigFive: { openness: 8, conscientiousness: 8, extraversion: 4, agreeableness: 5, neuroticism: 3 },
        requiredAptitude: { logical: 9, verbal: 6, numerical: 8 },
        skills: ['programming', 'problem-solving', 'analytical', 'mathematics', 'communication'],
        salary: '₹6L - ₹40L/year',
        demand: 'Very High',
        demandScore: 95,
        education: 'B.Tech/B.E in CSE/IT → M.Tech (Optional)',
        exams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'VITEEE'],
        colleges: ['IIT Bombay', 'IIT Delhi', 'IIT Madras', 'BITS Pilani', 'NIT Trichy'],
        growthData: [60, 70, 75, 82, 88, 95],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Design, develop, and maintain software systems. Work with teams to build applications that solve real-world problems.',
        streams: ['MPC', 'Computer Science', 'Diploma'],
    },
    {
        id: 2,
        title: 'Data Scientist',
        cluster: 'Technology',
        riasec: { R: 2, I: 9, A: 4, S: 3, E: 4, C: 8 },
        bigFive: { openness: 9, conscientiousness: 8, extraversion: 4, agreeableness: 5, neuroticism: 3 },
        requiredAptitude: { logical: 9, verbal: 5, numerical: 10 },
        skills: ['statistics', 'machine-learning', 'python', 'analytical', 'mathematics'],
        salary: '₹8L - ₹50L/year',
        demand: 'Very High',
        demandScore: 98,
        education: 'B.Tech/BSc in CSE/Stats/Math → MS/M.Tech in Data Science',
        exams: ['JEE Main', 'JEE Advanced', 'CUET', 'IIT JAM'],
        colleges: ['IIT Hyderabad', 'IISc Bangalore', 'ISI Kolkata', 'IIT Madras', 'CMI Chennai'],
        growthData: [40, 55, 68, 78, 88, 98],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Analyze complex datasets to extract insights and build predictive models using AI and machine learning.',
        streams: ['MPC', 'Computer Science'],
    },
    {
        id: 3,
        title: 'Doctor (MBBS)',
        cluster: 'Healthcare',
        riasec: { R: 5, I: 8, A: 3, S: 9, E: 4, C: 6 },
        bigFive: { openness: 6, conscientiousness: 9, extraversion: 6, agreeableness: 9, neuroticism: 3 },
        requiredAptitude: { logical: 7, verbal: 7, numerical: 6 },
        skills: ['biology', 'empathy', 'problem-solving', 'communication', 'attention-to-detail'],
        salary: '₹8L - ₹30L/year',
        demand: 'High',
        demandScore: 85,
        education: 'MBBS (5.5 yrs) → MD/MS Specialization',
        exams: ['NEET UG', 'AIIMS', 'JIPMER'],
        colleges: ['AIIMS Delhi', 'CMC Vellore', 'JIPMER Puducherry', 'Maulana Azad Medical College', 'KGMU Lucknow'],
        growthData: [70, 72, 75, 78, 82, 85],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Diagnose and treat patients, perform surgeries, and contribute to medical research and public health.',
        streams: ['BiPC'],
    },
    {
        id: 4,
        title: 'Chartered Accountant',
        cluster: 'Finance',
        riasec: { R: 2, I: 6, A: 2, S: 4, E: 7, C: 10 },
        bigFive: { openness: 4, conscientiousness: 10, extraversion: 5, agreeableness: 5, neuroticism: 3 },
        requiredAptitude: { logical: 7, verbal: 6, numerical: 10 },
        skills: ['accounting', 'taxation', 'mathematics', 'attention-to-detail', 'analytical'],
        salary: '₹7L - ₹35L/year',
        demand: 'High',
        demandScore: 80,
        education: 'B.Com → CA Foundation → CA Inter → CA Final',
        exams: ['CA Foundation', 'CA Intermediate', 'CA Final'],
        colleges: ['ICAI (Institute)', 'SRCC Delhi', 'LSR Delhi', 'Christ University', 'Loyola College Chennai'],
        growthData: [65, 68, 72, 75, 78, 80],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Manage financial records, audit accounts, provide tax advisory, and ensure regulatory compliance for organizations.',
        streams: ['CEC', 'MEC'],
    },
    {
        id: 5,
        title: 'Civil Services (IAS/IPS)',
        cluster: 'Government',
        riasec: { R: 3, I: 7, A: 4, S: 9, E: 9, C: 7 },
        bigFive: { openness: 7, conscientiousness: 9, extraversion: 8, agreeableness: 7, neuroticism: 2 },
        requiredAptitude: { logical: 8, verbal: 9, numerical: 6 },
        skills: ['leadership', 'communication', 'current-affairs', 'analytical', 'decision-making'],
        salary: '₹8L - ₹25L/year + Benefits',
        demand: 'Stable',
        demandScore: 90,
        education: 'Any Graduation → UPSC Preparation',
        exams: ['UPSC CSE Prelims', 'UPSC CSE Mains', 'UPSC Interview'],
        colleges: ['Any University', 'JNU Delhi', 'Delhi University', 'Hyderabad University', 'BHU Varanasi'],
        growthData: [80, 82, 84, 86, 88, 90],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Serve as administrative officers in the Indian government, making policies and managing governance at district and national levels.',
        streams: ['MPC', 'BiPC', 'CEC', 'MEC', 'Arts & Humanities'],
    },
    {
        id: 6,
        title: 'Graphic Designer',
        cluster: 'Creative Arts',
        riasec: { R: 4, I: 5, A: 10, S: 4, E: 5, C: 3 },
        bigFive: { openness: 10, conscientiousness: 6, extraversion: 5, agreeableness: 6, neuroticism: 5 },
        requiredAptitude: { logical: 5, verbal: 5, numerical: 3 },
        skills: ['creativity', 'design-tools', 'visual-thinking', 'communication', 'typography'],
        salary: '₹3L - ₹20L/year',
        demand: 'High',
        demandScore: 75,
        education: 'BDes/BFA → MDes (Optional)',
        exams: ['NID DAT', 'UCEED', 'CEED', 'NIFT Entrance'],
        colleges: ['NID Ahmedabad', 'IDC IIT Bombay', 'Srishti Bangalore', 'Pearl Academy', 'NIFT Delhi'],
        growthData: [50, 55, 62, 68, 73, 75],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Create visual concepts using software to communicate ideas that inspire and captivate consumers.',
        streams: ['Arts & Humanities', 'Computer Science'],
    },
    {
        id: 7,
        title: 'Mechanical Engineer',
        cluster: 'Engineering',
        riasec: { R: 9, I: 8, A: 4, S: 3, E: 4, C: 6 },
        bigFive: { openness: 6, conscientiousness: 8, extraversion: 4, agreeableness: 5, neuroticism: 3 },
        requiredAptitude: { logical: 8, verbal: 5, numerical: 9 },
        skills: ['mathematics', 'physics', 'cad-design', 'problem-solving', 'analytical'],
        salary: '₹4L - ₹25L/year',
        demand: 'Medium',
        demandScore: 65,
        education: 'B.Tech in Mechanical Engineering → M.Tech (Optional)',
        exams: ['JEE Main', 'JEE Advanced', 'GATE', 'MHT-CET'],
        colleges: ['IIT Bombay', 'IIT Kanpur', 'NIT Surathkal', 'BITS Pilani', 'VIT Vellore'],
        growthData: [55, 58, 60, 62, 64, 65],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Design, manufacture, and maintain mechanical systems. Work in automotive, aerospace, energy, and manufacturing sectors.',
        streams: ['MPC', 'Diploma'],
    },
    {
        id: 8,
        title: 'Pharmacist',
        cluster: 'Healthcare',
        riasec: { R: 6, I: 7, A: 2, S: 7, E: 3, C: 8 },
        bigFive: { openness: 5, conscientiousness: 9, extraversion: 5, agreeableness: 8, neuroticism: 3 },
        requiredAptitude: { logical: 6, verbal: 6, numerical: 6 },
        skills: ['chemistry', 'biology', 'attention-to-detail', 'communication', 'mathematics'],
        salary: '₹3L - ₹15L/year',
        demand: 'Medium',
        demandScore: 70,
        education: 'B.Pharm (4 yrs) → M.Pharm (Optional)',
        exams: ['GPAT', 'State Pharmacy Exams', 'NIPER JEE'],
        colleges: ['NIPER Mohali', 'Jamia Hamdard', 'Manipal College', 'ICT Mumbai', 'JSS Mysore'],
        growthData: [55, 58, 62, 65, 68, 70],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Prepare and dispense medications, advise patients on drug usage, and work in pharmaceutical research.',
        streams: ['BiPC'],
    },
    {
        id: 9,
        title: 'Digital Marketing Manager',
        cluster: 'Business & Marketing',
        riasec: { R: 2, I: 5, A: 7, S: 6, E: 9, C: 5 },
        bigFive: { openness: 8, conscientiousness: 7, extraversion: 8, agreeableness: 6, neuroticism: 4 },
        requiredAptitude: { logical: 6, verbal: 8, numerical: 5 },
        skills: ['marketing', 'seo', 'social-media', 'analytical', 'creativity'],
        salary: '₹4L - ₹25L/year',
        demand: 'Very High',
        demandScore: 88,
        education: 'BBA/B.Com/Any Degree → MBA Marketing / Digital Marketing Certification',
        exams: ['CAT', 'XAT', 'SNAP', 'MAT'],
        colleges: ['IIM Ahmedabad', 'IIM Bangalore', 'MICA Ahmedabad', 'XLRI Jamshedpur', 'SP Jain Mumbai'],
        growthData: [50, 60, 70, 78, 84, 88],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Plan and execute digital marketing campaigns across channels to drive brand awareness and revenue growth.',
        streams: ['CEC', 'MEC', 'Arts & Humanities', 'Computer Science'],
    },
    {
        id: 10,
        title: 'Psychologist',
        cluster: 'Social Sciences',
        riasec: { R: 2, I: 8, A: 5, S: 10, E: 4, C: 5 },
        bigFive: { openness: 9, conscientiousness: 7, extraversion: 6, agreeableness: 9, neuroticism: 3 },
        requiredAptitude: { logical: 7, verbal: 9, numerical: 4 },
        skills: ['empathy', 'communication', 'analytical', 'listening', 'research'],
        salary: '₹3L - ₹18L/year',
        demand: 'Growing',
        demandScore: 72,
        education: 'BA/BSc Psychology → MA/MSc Psychology → MPhil Clinical Psychology',
        exams: ['CUET', 'DU Entrance', 'JNU Entrance', 'TISS BAT'],
        colleges: ['NIMHANS Bangalore', 'Delhi University', 'JNU Delhi', 'TISS Mumbai', 'Christ University'],
        growthData: [40, 48, 55, 62, 68, 72],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Study human behavior and mental processes, provide therapy, and help individuals overcome psychological challenges.',
        streams: ['Arts & Humanities', 'BiPC'],
    },
    {
        id: 11,
        title: 'Electrician / ITI Technician',
        cluster: 'Vocational / Trades',
        riasec: { R: 10, I: 5, A: 3, S: 4, E: 3, C: 6 },
        bigFive: { openness: 4, conscientiousness: 8, extraversion: 4, agreeableness: 5, neuroticism: 3 },
        requiredAptitude: { logical: 6, verbal: 4, numerical: 6 },
        skills: ['electrical-systems', 'safety', 'problem-solving', 'manual-dexterity', 'mathematics'],
        salary: '₹2L - ₹8L/year',
        demand: 'High',
        demandScore: 75,
        education: 'ITI (2 yrs) → Apprenticeship → Diploma (Optional)',
        exams: ['ITI Entrance', 'State ITI CET', 'NCVT'],
        colleges: ['Govt ITI Colleges', 'CITI Chennai', 'Govt Polytechnic Colleges'],
        growthData: [60, 63, 66, 69, 72, 75],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Install, maintain, and repair electrical systems in homes, businesses, and industrial settings.',
        streams: ['ITI', 'Diploma', 'Vocational'],
    },
    {
        id: 12,
        title: 'Lawyer / Advocate',
        cluster: 'Law',
        riasec: { R: 2, I: 7, A: 5, S: 7, E: 9, C: 7 },
        bigFive: { openness: 7, conscientiousness: 8, extraversion: 8, agreeableness: 5, neuroticism: 4 },
        requiredAptitude: { logical: 9, verbal: 10, numerical: 4 },
        skills: ['critical-thinking', 'communication', 'research', 'argumentation', 'writing'],
        salary: '₹4L - ₹30L/year',
        demand: 'High',
        demandScore: 78,
        education: 'BA LLB (5 yrs) / LLB (3 yrs) → LLM (Optional)',
        exams: ['CLAT', 'AILET', 'LSAT India', 'MH-CET Law'],
        colleges: ['NLSIU Bangalore', 'NALSAR Hyderabad', 'NLU Delhi', 'NUJS Kolkata', 'GNLU Gandhinagar'],
        growthData: [60, 64, 68, 72, 75, 78],
        youtubeId: 'dQw4w9WgXcQ',
        description: 'Represent clients in legal matters, draft legal documents, and argue cases in courts of law.',
        streams: ['CEC', 'Arts & Humanities'],
    },
];

export function calculateCareerMatches(assessmentResults) {
    const { riasecScores, bigFiveScores, aptitudeScores, skillScores } = assessmentResults;

    const matches = careerProfiles.map(career => {
        let score = 0;
        let totalWeight = 0;

        // RIASEC match (weight: 35%)
        if (riasecScores) {
            const riasecKeys = ['R', 'I', 'A', 'S', 'E', 'C'];
            let riasecMatch = 0;
            riasecKeys.forEach(key => {
                const diff = Math.abs((riasecScores[key] || 5) - career.riasec[key]);
                riasecMatch += (10 - diff) / 10;
            });
            riasecMatch = (riasecMatch / 6) * 100;
            score += riasecMatch * 0.35;
            totalWeight += 0.35;
        }

        // Big Five match (weight: 25%)
        if (bigFiveScores) {
            const b5Keys = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'];
            let b5Match = 0;
            b5Keys.forEach(key => {
                const diff = Math.abs((bigFiveScores[key] || 5) - career.bigFive[key]);
                b5Match += (10 - diff) / 10;
            });
            b5Match = (b5Match / 5) * 100;
            score += b5Match * 0.25;
            totalWeight += 0.25;
        }

        // Aptitude match (weight: 25%)
        if (aptitudeScores) {
            const aptKeys = ['logical', 'verbal', 'numerical'];
            let aptMatch = 0;
            aptKeys.forEach(key => {
                const userScore = aptitudeScores[key] || 5;
                const required = career.requiredAptitude[key];
                const diff = Math.max(0, required - userScore);
                aptMatch += (10 - diff) / 10;
            });
            aptMatch = (aptMatch / 3) * 100;
            score += aptMatch * 0.25;
            totalWeight += 0.25;
        }

        // Skills match (weight: 15%)
        if (skillScores && skillScores.length > 0) {
            const matchingSkills = career.skills.filter(s => skillScores.includes(s));
            const skillMatch = (matchingSkills.length / career.skills.length) * 100;
            score += skillMatch * 0.15;
            totalWeight += 0.15;
        }

        const finalScore = totalWeight > 0 ? Math.round(score / totalWeight) : 50;

        return {
            ...career,
            matchScore: Math.min(99, Math.max(30, finalScore)),
        };
    });

    return matches.sort((a, b) => b.matchScore - a.matchScore).slice(0, 5);
}

export function getCareerProfile(id) {
    return careerProfiles.find(c => c.id === id);
}

export function getAllCareers() {
    return careerProfiles;
}

export { careerProfiles };
