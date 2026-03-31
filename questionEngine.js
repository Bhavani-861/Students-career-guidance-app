// Dynamic Question Engine - Non-repeating, stream-aware, multi-difficulty

const questionBank = {
    interest: [
        // RIASEC-based Interest Questions
        { id: 'i1', text: 'I enjoy building or fixing things with my hands', dimension: 'R', difficulty: 'easy' },
        { id: 'i2', text: 'I like working outdoors or with physical equipment', dimension: 'R', difficulty: 'easy' },
        { id: 'i3', text: 'I am curious about how machines and technology work', dimension: 'R', difficulty: 'medium' },
        { id: 'i4', text: 'I enjoy solving complex puzzles and brain teasers', dimension: 'I', difficulty: 'easy' },
        { id: 'i5', text: 'I like conducting experiments and exploring new ideas', dimension: 'I', difficulty: 'medium' },
        { id: 'i6', text: 'I am fascinated by scientific discoveries and research', dimension: 'I', difficulty: 'medium' },
        { id: 'i7', text: 'I express myself through art, music, or creative writing', dimension: 'A', difficulty: 'easy' },
        { id: 'i8', text: 'I enjoy designing, decorating, or styling things', dimension: 'A', difficulty: 'easy' },
        { id: 'i9', text: 'I prefer creating original work over following instructions', dimension: 'A', difficulty: 'medium' },
        { id: 'i10', text: 'I feel happy when helping others solve their problems', dimension: 'S', difficulty: 'easy' },
        { id: 'i11', text: 'I enjoy teaching, coaching, or mentoring others', dimension: 'S', difficulty: 'medium' },
        { id: 'i12', text: 'Working in a team energizes me more than solo work', dimension: 'S', difficulty: 'easy' },
        { id: 'i13', text: 'I like taking charge and leading group projects', dimension: 'E', difficulty: 'easy' },
        { id: 'i14', text: 'I enjoy persuading others and selling ideas', dimension: 'E', difficulty: 'medium' },
        { id: 'i15', text: 'I see myself starting my own business someday', dimension: 'E', difficulty: 'medium' },
        { id: 'i16', text: 'I prefer organized, systematic work with clear rules', dimension: 'C', difficulty: 'easy' },
        { id: 'i17', text: 'I am good at managing data, records, and files', dimension: 'C', difficulty: 'medium' },
        { id: 'i18', text: 'I enjoy tasks that require precision and accuracy', dimension: 'C', difficulty: 'medium' },
        { id: 'i19', text: 'I am drawn to environmental and nature conservation work', dimension: 'R', difficulty: 'hard' },
        { id: 'i20', text: 'I enjoy debating and analyzing complex societal issues', dimension: 'I', difficulty: 'hard' },
        { id: 'i21', text: 'I would love to create films, animations, or multimedia content', dimension: 'A', difficulty: 'hard' },
        { id: 'i22', text: 'I am passionate about social justice and community service', dimension: 'S', difficulty: 'hard' },
        { id: 'i23', text: 'I want to manage large-scale projects and operations', dimension: 'E', difficulty: 'hard' },
        { id: 'i24', text: 'I find satisfaction in financial planning and accounting', dimension: 'C', difficulty: 'hard' },
    ],

    personality: [
        // Big Five simplified
        { id: 'p1', text: 'I am always eager to try new experiences and explore unfamiliar ideas', dimension: 'openness', difficulty: 'easy' },
        { id: 'p2', text: 'I appreciate art, beauty, and creative expressions', dimension: 'openness', difficulty: 'easy' },
        { id: 'p3', text: 'I often think about deep philosophical questions', dimension: 'openness', difficulty: 'medium' },
        { id: 'p4', text: 'I prefer imaginative solutions over conventional ones', dimension: 'openness', difficulty: 'hard' },
        { id: 'p5', text: 'I always plan my tasks carefully before starting', dimension: 'conscientiousness', difficulty: 'easy' },
        { id: 'p6', text: 'I meet deadlines and keep my commitments reliably', dimension: 'conscientiousness', difficulty: 'easy' },
        { id: 'p7', text: 'I pay close attention to details in everything I do', dimension: 'conscientiousness', difficulty: 'medium' },
        { id: 'p8', text: 'I maintain discipline even when no one is watching', dimension: 'conscientiousness', difficulty: 'hard' },
        { id: 'p9', text: 'I feel energized when I am around other people', dimension: 'extraversion', difficulty: 'easy' },
        { id: 'p10', text: 'I am usually the one to start conversations at gatherings', dimension: 'extraversion', difficulty: 'medium' },
        { id: 'p11', text: 'I enjoy being the center of attention', dimension: 'extraversion', difficulty: 'medium' },
        { id: 'p12', text: 'I find it easy to make friends in new environments', dimension: 'extraversion', difficulty: 'easy' },
        { id: 'p13', text: 'I trust people easily and give them the benefit of the doubt', dimension: 'agreeableness', difficulty: 'easy' },
        { id: 'p14', text: 'I prioritize harmony and avoid unnecessary conflicts', dimension: 'agreeableness', difficulty: 'medium' },
        { id: 'p15', text: 'I am willing to compromise my needs for others happiness', dimension: 'agreeableness', difficulty: 'hard' },
        { id: 'p16', text: 'I empathize deeply with others emotions and struggles', dimension: 'agreeableness', difficulty: 'medium' },
        { id: 'p17', text: 'I remain calm and composed under stressful situations', dimension: 'neuroticism', difficulty: 'easy' },
        { id: 'p18', text: 'I rarely feel anxious or worried about things beyond my control', dimension: 'neuroticism', difficulty: 'medium' },
        { id: 'p19', text: 'I recover quickly from setbacks and disappointments', dimension: 'neuroticism', difficulty: 'medium' },
        { id: 'p20', text: 'I maintain emotional balance even during major life changes', dimension: 'neuroticism', difficulty: 'hard' },
    ],

    aptitude: {
        logical: [
            { id: 'al1', text: 'If all roses are flowers and some flowers fade quickly, which is true?', options: ['All roses fade quickly', 'Some roses may fade quickly', 'No roses fade quickly', 'Roses are not flowers'], answer: 1, difficulty: 'easy', streams: ['all'] },
            { id: 'al2', text: 'Complete the series: 2, 6, 12, 20, 30, ?', options: ['36', '40', '42', '44'], answer: 2, difficulty: 'medium', streams: ['all'] },
            { id: 'al3', text: 'A is taller than B. B is taller than C. C is taller than D. Who is the shortest?', options: ['A', 'B', 'C', 'D'], answer: 3, difficulty: 'easy', streams: ['all'] },
            { id: 'al4', text: 'If APPLE is coded as 50, then BANANA is coded as?', options: ['60', '42', '48', '55'], answer: 1, difficulty: 'medium', streams: ['all'] },
            { id: 'al5', text: 'Which number replaces the question mark: 3, 9, 27, 81, ?', options: ['162', '243', '324', '189'], answer: 1, difficulty: 'easy', streams: ['all'] },
            { id: 'al6', text: 'In a certain code, COMPUTER is written as RFUVQNPC. How is MEDICINE written?', options: ['EOJDJEFM', 'FEMDJJOE', 'ENICIDM', 'MEDICCNE'], answer: 0, difficulty: 'hard', streams: ['all'] },
            { id: 'al7', text: 'Find the odd one out: 2, 3, 5, 7, 9, 11', options: ['2', '9', '5', '11'], answer: 1, difficulty: 'medium', streams: ['all'] },
            { id: 'al8', text: 'If 5 workers can build a wall in 10 days, how many days will 10 workers take?', options: ['5 days', '10 days', '15 days', '20 days'], answer: 0, difficulty: 'medium', streams: ['MPC', 'MEC', 'CEC'] },
        ],
        verbal: [
            { id: 'av1', text: 'Choose the synonym of "Benevolent":', options: ['Cruel', 'Kind', 'Angry', 'Lazy'], answer: 1, difficulty: 'easy', streams: ['all'] },
            { id: 'av2', text: 'Choose the antonym of "Ephemeral":', options: ['Temporary', 'Permanent', 'Fragile', 'Brief'], answer: 1, difficulty: 'medium', streams: ['all'] },
            { id: 'av3', text: '"She spoke with great _____ about her achievements." Choose the best word:', options: ['modesty', 'arrogance', 'humility', 'pride'], answer: 0, difficulty: 'medium', streams: ['all'] },
            { id: 'av4', text: 'Identify the correctly spelled word:', options: ['Accomodate', 'Accommodate', 'Acomodate', 'Acommodate'], answer: 1, difficulty: 'easy', streams: ['all'] },
            { id: 'av5', text: 'Choose the meaning of the idiom "Burning the midnight oil":', options: ['Wasting energy', 'Working late at night', 'Setting things on fire', 'Cooking food'], answer: 1, difficulty: 'medium', streams: ['all'] },
            { id: 'av6', text: 'Which sentence is grammatically correct?', options: ['She don\'t like apples', 'She doesn\'t likes apples', 'She doesn\'t like apples', 'She not like apples'], answer: 2, difficulty: 'easy', streams: ['all'] },
            { id: 'av7', text: '"The _____ of the orchestra left the audience mesmerized." Best option:', options: ['cacophony', 'harmony', 'discord', 'noise'], answer: 1, difficulty: 'hard', streams: ['all'] },
            { id: 'av8', text: 'Read the passage and infer: "Despite the rain, the marathon continued..." The organizers were:', options: ['Careless', 'Determined', 'Lazy', 'Frightened'], answer: 1, difficulty: 'hard', streams: ['all'] },
        ],
        numerical: [
            { id: 'an1', text: 'What is 15% of 200?', options: ['25', '30', '35', '40'], answer: 1, difficulty: 'easy', streams: ['all'] },
            { id: 'an2', text: 'If x + 5 = 12, what is the value of 2x?', options: ['14', '12', '10', '7'], answer: 0, difficulty: 'easy', streams: ['MPC', 'MEC', 'CEC'] },
            { id: 'an3', text: 'A train travels 300 km in 5 hours. What is its speed?', options: ['50 km/h', '55 km/h', '60 km/h', '65 km/h'], answer: 2, difficulty: 'easy', streams: ['all'] },
            { id: 'an4', text: 'What is the compound interest on ₹10,000 at 10% for 2 years?', options: ['₹2,000', '₹2,100', '₹2,200', '₹2,500'], answer: 1, difficulty: 'medium', streams: ['MPC', 'MEC', 'CEC'] },
            { id: 'an5', text: 'The ratio of boys to girls in a class is 3:5. If there are 40 students, how many are boys?', options: ['12', '15', '18', '20'], answer: 1, difficulty: 'medium', streams: ['all'] },
            { id: 'an6', text: 'A shopkeeper sells an item at 20% profit. Cost price is ₹500. Find selling price:', options: ['₹550', '₹600', '₹650', '₹700'], answer: 1, difficulty: 'medium', streams: ['CEC', 'MEC'] },
            { id: 'an7', text: 'What is the area of a circle with radius 7 cm? (π = 22/7)', options: ['144 cm²', '154 cm²', '164 cm²', '174 cm²'], answer: 1, difficulty: 'hard', streams: ['MPC'] },
            { id: 'an8', text: 'Find the probability of getting a sum of 7 when two dice are thrown:', options: ['1/6', '5/36', '1/4', '7/36'], answer: 0, difficulty: 'hard', streams: ['MPC', 'Computer Science'] },
        ],
    },

    skills: [
        { id: 'sk1', name: 'programming', label: 'Programming / Coding', category: 'Technical' },
        { id: 'sk2', name: 'mathematics', label: 'Mathematics & Calculations', category: 'Technical' },
        { id: 'sk3', name: 'analytical', label: 'Analytical Thinking', category: 'Cognitive' },
        { id: 'sk4', name: 'problem-solving', label: 'Problem Solving', category: 'Cognitive' },
        { id: 'sk5', name: 'communication', label: 'Communication Skills', category: 'Soft Skills' },
        { id: 'sk6', name: 'leadership', label: 'Leadership & Management', category: 'Soft Skills' },
        { id: 'sk7', name: 'creativity', label: 'Creativity & Design', category: 'Creative' },
        { id: 'sk8', name: 'research', label: 'Research & Analysis', category: 'Cognitive' },
        { id: 'sk9', name: 'writing', label: 'Writing & Content Creation', category: 'Creative' },
        { id: 'sk10', name: 'biology', label: 'Biology & Life Sciences', category: 'Technical' },
        { id: 'sk11', name: 'chemistry', label: 'Chemistry', category: 'Technical' },
        { id: 'sk12', name: 'physics', label: 'Physics & Mechanics', category: 'Technical' },
        { id: 'sk13', name: 'empathy', label: 'Empathy & Emotional Intelligence', category: 'Soft Skills' },
        { id: 'sk14', name: 'marketing', label: 'Marketing & Sales', category: 'Business' },
        { id: 'sk15', name: 'accounting', label: 'Accounting & Finance', category: 'Business' },
        { id: 'sk16', name: 'design-tools', label: 'Design Software (Photoshop, Figma)', category: 'Technical' },
        { id: 'sk17', name: 'statistics', label: 'Statistics & Data Analysis', category: 'Technical' },
        { id: 'sk18', name: 'critical-thinking', label: 'Critical Thinking', category: 'Cognitive' },
        { id: 'sk19', name: 'current-affairs', label: 'Current Affairs & General Knowledge', category: 'Knowledge' },
        { id: 'sk20', name: 'social-media', label: 'Social Media Management', category: 'Digital' },
    ],
};

// Fisher-Yates shuffle
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

export function getInterestQuestions(count = 12) {
    const shuffled = shuffle(questionBank.interest);
    // Ensure balanced RIASEC dimensions
    const dimensions = ['R', 'I', 'A', 'S', 'E', 'C'];
    const selected = [];
    const perDimension = Math.floor(count / 6);

    dimensions.forEach(dim => {
        const dimQuestions = shuffled.filter(q => q.dimension === dim);
        selected.push(...dimQuestions.slice(0, perDimension));
    });

    // Fill remaining slots randomly
    const remaining = shuffled.filter(q => !selected.includes(q));
    selected.push(...remaining.slice(0, count - selected.length));

    return shuffle(selected).slice(0, count);
}

export function getPersonalityQuestions(count = 10) {
    const shuffled = shuffle(questionBank.personality);
    const dimensions = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'];
    const selected = [];
    const perDimension = Math.floor(count / 5);

    dimensions.forEach(dim => {
        const dimQuestions = shuffled.filter(q => q.dimension === dim);
        selected.push(...dimQuestions.slice(0, perDimension));
    });

    return shuffle(selected).slice(0, count);
}

export function getAptitudeQuestions(stream = 'all', count = 12) {
    const allLogical = questionBank.aptitude.logical.filter(
        q => q.streams.includes('all') || q.streams.includes(stream)
    );
    const allVerbal = questionBank.aptitude.verbal.filter(
        q => q.streams.includes('all') || q.streams.includes(stream)
    );
    const allNumerical = questionBank.aptitude.numerical.filter(
        q => q.streams.includes('all') || q.streams.includes(stream)
    );

    const perType = Math.floor(count / 3);
    const selected = [
        ...shuffle(allLogical).slice(0, perType),
        ...shuffle(allVerbal).slice(0, perType),
        ...shuffle(allNumerical).slice(0, count - perType * 2),
    ];

    return shuffle(selected);
}

export function getSkillOptions() {
    return questionBank.skills;
}

export function calculateRiasecScores(answers, questions) {
    const scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    const counts = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

    questions.forEach((q, idx) => {
        const answer = answers[idx];
        if (answer !== undefined) {
            scores[q.dimension] += answer;
            counts[q.dimension]++;
        }
    });

    // Normalize to 0-10 scale
    Object.keys(scores).forEach(key => {
        scores[key] = counts[key] > 0 ? Math.round((scores[key] / (counts[key] * 5)) * 10) : 5;
    });

    return scores;
}

export function calculateBigFiveScores(answers, questions) {
    const scores = { openness: 0, conscientiousness: 0, extraversion: 0, agreeableness: 0, neuroticism: 0 };
    const counts = { openness: 0, conscientiousness: 0, extraversion: 0, agreeableness: 0, neuroticism: 0 };

    questions.forEach((q, idx) => {
        const answer = answers[idx];
        if (answer !== undefined) {
            scores[q.dimension] += answer;
            counts[q.dimension]++;
        }
    });

    Object.keys(scores).forEach(key => {
        scores[key] = counts[key] > 0 ? Math.round((scores[key] / (counts[key] * 5)) * 10) : 5;
    });

    // Invert neuroticism (lower is better for emotional stability)
    scores.neuroticism = 10 - scores.neuroticism;

    return scores;
}

export function calculateAptitudeScores(answers, questions) {
    let logical = 0, verbal = 0, numerical = 0;
    let logCount = 0, verbCount = 0, numCount = 0;

    questions.forEach((q, idx) => {
        const isCorrect = answers[idx] === q.answer;
        if (q.id.startsWith('al')) {
            logCount++;
            if (isCorrect) logical++;
        } else if (q.id.startsWith('av')) {
            verbCount++;
            if (isCorrect) verbal++;
        } else if (q.id.startsWith('an')) {
            numCount++;
            if (isCorrect) numerical++;
        }
    });

    return {
        logical: logCount > 0 ? Math.round((logical / logCount) * 10) : 5,
        verbal: verbCount > 0 ? Math.round((verbal / verbCount) * 10) : 5,
        numerical: numCount > 0 ? Math.round((numerical / numCount) * 10) : 5,
    };
}

export { questionBank };
