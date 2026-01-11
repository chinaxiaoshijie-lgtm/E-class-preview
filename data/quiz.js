// Quiz Questions Data
const quizData = {
    questions: [
        {
            id: 1,
            type: "multiple-choice",
            question: {
                en: "What does 'uninhabitable' mean?",
                zh: "'Uninhabitable'是什么意思？"
            },
            options: [
                { en: "Cannot be lived in", zh: "无法居住" },
                { en: "Very beautiful", zh: "非常美丽" },
                { en: "Far away", zh: "很远" },
                { en: "Very small", zh: "非常小" }
            ],
            correct: 0,
            explanation: {
                en: "Uninhabitable means cannot be lived in.",
                zh: "Uninhabitable的意思是无法居住。"
            }
        },
        {
            id: 2,
            type: "multiple-choice",
            question: {
                en: "Which is the nearest neighbor of Tuvalu?",
                zh: "图瓦卢最近的邻居是哪个？"
            },
            options: [
                { en: "New Zealand", zh: "新西兰" },
                { en: "Australia", zh: "澳大利亚" },
                { en: "Fiji", zh: "斐济" },
                { en: "Monaco", zh: "摩纳哥" }
            ],
            correct: 2,
            explanation: {
                en: "Fiji is the nearest neighbor of Tuvalu.",
                zh: "斐济是图瓦卢最近的邻居。"
            }
        },
        {
            id: 3,
            type: "multiple-choice",
            question: {
                en: "How far is Fiji from Tuvalu?",
                zh: "斐济距离图瓦卢多远？"
            },
            options: [
                { en: "About 500 km", zh: "约500公里" },
                { en: "About 1050 km", zh: "约1050公里" },
                { en: "About 2000 km", zh: "约2000公里" },
                { en: "About 5000 km", zh: "约5000公里" }
            ],
            correct: 1,
            explanation: {
                en: "Fiji is about 1050 kilometers from Tuvalu.",
                zh: "斐济距离图瓦卢约1050公里。"
            }
        },
        {
            id: 4,
            type: "multiple-choice",
            question: {
                en: "What does 'Tuvalu' mean?",
                zh: "'Tuvalu'是什么意思？"
            },
            options: [
                { en: "Beautiful islands", zh: "美丽的岛屿" },
                { en: "Eight standing together", zh: "八个站在一起" },
                { en: "Peaceful land", zh: "和平的土地" },
                { en: "Ocean paradise", zh: "海洋天堂" }
            ],
            correct: 1,
            explanation: {
                en: "Tuvalu means 'eight standing together' in Tuvaluan language.",
                zh: "Tuvalu在图瓦卢语中的意思是'八个站在一起'。"
            }
        },
        {
            id: 5,
            type: "multiple-choice",
            question: {
                en: "What causes the sea level to rise?",
                zh: "什么导致海平面上升？"
            },
            options: [
                { en: "Fishing", zh: "捕鱼" },
                { en: "Tourism", zh: "旅游业" },
                { en: "Greenhouse gases", zh: "温室气体" },
                { en: "Population growth", zh: "人口增长" }
            ],
            correct: 2,
            explanation: {
                en: "The emission of greenhouse gases causes global warming, which leads to rising sea levels.",
                zh: "温室气体排放导致全球变暖，进而导致海平面上升。"
            }
        },
        {
            id: 6,
            type: "multiple-choice",
            question: {
                en: "How do rising sea levels affect Tuvalu?",
                zh: "海平面上升如何影响图瓦卢？"
            },
            options: [
                { en: "It helps tourism", zh: "它有助于旅游业" },
                { en: "It threatens life and damages homes", zh: "它威胁生命并损坏房屋" },
                { en: "It makes the country larger", zh: "它使国家变大" },
                { en: "It brings more rain", zh: "它带来更多降雨" }
            ],
            correct: 1,
            explanation: {
                en: "Rising sea levels threaten life and damage buildings and homes in Tuvalu.",
                zh: "海平面上升威胁图瓦卢的生命并损坏建筑物和房屋。"
            }
        },
        {
            id: 7,
            type: "multiple-choice",
            question: {
                en: "Which country will take in Tuvaluans?",
                zh: "哪个国家愿意接收图瓦卢人？"
            },
            options: [
                { en: "New Zealand", zh: "新西兰" },
                { en: "Australia", zh: "澳大利亚" },
                { en: "United States", zh: "美国" },
                { en: "United Kingdom", zh: "英国" }
            ],
            correct: 0,
            explanation: {
                en: "New Zealand has agreed to take in Tuvaluans.",
                zh: "新西兰已经同意接收图瓦卢人。"
            }
        },
        {
            id: 8,
            type: "multiple-choice",
            question: {
                en: "When will Tuvalu be uninhabitable?",
                zh: "图瓦卢什么时候将变得无法居住？"
            },
            options: [
                { en: "In about 10 years", zh: "约10年后" },
                { en: "In about 25 years", zh: "约25年后" },
                { en: "In about 50 years", zh: "约50年后" },
                { en: "In about 100 years", zh: "约100年后" }
            ],
            correct: 2,
            explanation: {
                en: "Tuvalu will be uninhabitable in about 50 years due to rising sea levels.",
                zh: "由于海平面上升，图瓦卢大约50年后将变得无法居住。"
            }
        },
        {
            id: 9,
            type: "fill-blank",
            question: {
                en: "Tuvalu will be covered by ___ in about 50 years.",
                zh: "图瓦卢大约50年后将被___覆盖。"
            },
            answer: {
                en: "sea",
                zh: "海"
            },
            explanation: {
                en: "Tuvalu will be covered by sea in about 50 years.",
                zh: "图瓦卢大约50年后将被大海覆盖。"
            }
        },
        {
            id: 10,
            type: "fill-blank",
            question: {
                en: "Tuvalu is the ___ smallest country in the world.",
                zh: "图瓦卢是世界第___小的国家。"
            },
            answer: {
                en: "fourth",
                zh: "第四"
            },
            explanation: {
                en: "Tuvalu is the fourth smallest country in the world.",
                zh: "图瓦卢是世界第四小的国家。"
            }
        }
    ]
};