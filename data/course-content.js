// Course Content Data
const courseContent = {
    title: {
        en: "Tuvalu - a disaster waiting to happen",
        zh: "图瓦卢 - 即将发生的灾难"
    },
    paragraphs: {
        basic: {
            p1: {
                en: "Tuvalu is a tiny country in the Pacific Ocean. It is disappearing because of rising sea levels. The country will be under the sea in about 50 years. People cannot live there anymore because it is becoming uninhabitable.",
                zh: "图瓦卢是太平洋上的一个小国家。由于海平面上升，它正在消失。这个国家大约50年后将被淹没。人们无法在那里生活，因为它正在变得无法居住。",
                vocabulary: ["disappearing", "uninhabitable"]
            },
            p23: {
                en: "Tuvalu is the fourth smallest country in the world. Its nearest neighbor is Fiji, about 1050 kilometers away. The name Tuvalu means 'eight standing together'. This refers to the eight islands that make up the country.",
                zh: "图瓦卢是世界上第四小的国家。它最近的邻居是斐济，距离约1050公里。图瓦卢这个名字的意思是'八个站在一起'。这指的是组成这个国家的八个岛屿。",
                vocabulary: ["neighbor", "distance", "refer"]
            },
            p46: {
                en: "Climate change is affecting Tuvalu badly. Global warming has begun to threaten life and damage buildings and homes. Rising sea levels have also killed fish in the seas. Fish is an important food source for people. The level of salt in groundwater has increased too. This water is the only source of fresh water for people and farm animals.",
                zh: "气候变化严重影响了图瓦卢。全球变暖已经开始威胁生命，并损坏建筑物和房屋。海平面上升也杀死了海里的鱼。鱼是人们重要的食物来源。地下水中的盐分水平也增加了。这些水是人们和农场动物唯一的淡水来源。",
                vocabulary: ["climate", "threaten", "damage", "source", "groundwater"]
            },
            p78: {
                en: "In the future, Tuvaluans will have to leave their islands. New Zealand has agreed to take in Tuvaluans. However, Australia will not accept them. This is a big problem for the people of Tuvalu.",
                zh: "在未来，图瓦卢人将不得不离开他们的岛屿。新西兰已经同意接收图瓦卢人。然而，澳大利亚不会接受他们。这对图瓦卢人民来说是一个大问题。",
                vocabulary: ["agree", "accept", "problem"]
            }
        },
        advanced: {
            p1: {
                en: "Tuvalu, a small Pacific island nation, faces an existential threat from rising sea levels caused by climate change. Within approximately five decades, this low-lying country is projected to be completely submerged, rendering it uninhabitable. The disappearance of Tuvalu represents one of the most immediate and visible consequences of global warming.",
                zh: "图瓦卢，这个太平洋小岛国，面临着由气候变化引起的海平面上升带来的生存威胁。在大约五十年内，这个低海拔国家预计将被完全淹没，使其变得无法居住。图瓦卢的消失代表了全球变暖最直接和最可见的后果之一。",
                vocabulary: ["existential", "submerged", "rendering", "consequences"]
            },
            p23: {
                en: "Comprising eight coral atolls and islands, Tuvalu ranks as the world's fourth smallest nation by land area. Situated approximately 1,050 kilometers northeast of Fiji, its nearest neighbor, Tuvalu's name derives from the Tuvaluan language meaning 'eight standing together,' alluding to its cluster of eight principal islands.",
                zh: "图瓦卢由八个珊瑚环礁和岛屿组成，按陆地面积计算，它是世界上第四小的国家。位于其最近的邻居斐济东北约1050公里处，图瓦卢这个名字源自图瓦卢语，意为'八个站在一起'，暗指其八个主要岛屿的集群。",
                vocabulary: ["comprising", "atolls", "situated", "derives", "alluding"]
            },
            p46: {
                en: "The impacts of climate change on Tuvalu are multifaceted and devastating. Global warming has initiated a cascade of environmental crises: threatening human life, damaging infrastructure, and destroying marine ecosystems. Rising sea levels have decimated fish populations, jeopardizing a critical food source. Simultaneously, saltwater intrusion has contaminated groundwater reserves, the only freshwater supply for both the population and livestock.",
                zh: "气候变化对图瓦卢的影响是多方面且毁灭性的。全球变暖引发了一系列环境危机：威胁人类生命，破坏基础设施，并摧毁海洋生态系统。海平面上升已经破坏了鱼类种群，危及关键的食物来源。同时，海水入侵污染了地下水储备，这是人口和牲畜唯一的淡水供应。",
                vocabulary: ["multifaceted", "devastating", "initiated", "cascade", "infrastructure", "decimated", "jeopardizing", "simultaneously", "intrusion", "contaminated", "reserves", "livestock"]
            },
            p78: {
                en: "The future of Tuvalu's inhabitants necessitates a profound adaptation: climate-induced displacement. Tuvaluans face the inevitability of abandoning their ancestral homeland. New Zealand has demonstrated humanitarian responsibility by agreeing to accept climate refugees from Tuvalu, while Australia has declined similar commitments, presenting significant diplomatic and ethical challenges for the region.",
                zh: "图瓦卢居民的未来需要深刻的适应：气候引起的流离失所。图瓦卢人面临着放弃其祖传家园的必然性。新西兰表现出人道主义责任，同意接收来自图瓦卢的气候难民，而澳大利亚拒绝了类似的承诺，这给该地区带来了重大的外交和道德挑战。",
                vocabulary: ["inhabitants", "necessitates", "profound", "adaptation", "displacement", "inevitability", "abandoning", "ancestral", "demonstrated", "humanitarian", "responsibility", "declined", "commitments", "diplomatic", "ethical"]
            }
        }
    },
    vocabulary: {
        "disappearing": {
            definition: { en: "Gradually ceasing to be visible", zh: "逐渐消失" },
            example: { en: "The island is disappearing under the sea.", zh: "这个岛屿正在海面下消失。" }
        },
        "uninhabitable": {
            definition: { en: "Cannot be lived in", zh: "无法居住的" },
            example: { en: "The area is becoming uninhabitable.", zh: "这个地区正变得无法居住。" }
        },
        "neighbor": {
            definition: { en: "A person or thing located near another", zh: "邻居" },
            example: { en: "Fiji is Tuvalu's nearest neighbor.", zh: "斐济是图瓦卢最近的邻居。" }
        },
        "distance": {
            definition: { en: "The space between two things", zh: "距离" },
            example: { en: "The distance is about 1050 kilometers.", zh: "距离大约是1050公里。" }
        },
        "refer": {
            definition: { en: "To mention or relate to something", zh: "指的是" },
            example: { en: "The name refers to eight islands.", zh: "这个名字指的是八个岛屿。" }
        },
        "climate": {
            definition: { en: "The weather conditions in an area", zh: "气候" },
            example: { en: "Climate change is a big problem.", zh: "气候变化是一个大问题。" }
        },
        "threaten": {
            definition: { en: "To cause danger to something", zh: "威胁" },
            example: { en: "Rising seas threaten the islands.", zh: "海平面上升威胁着这些岛屿。" }
        },
        "damage": {
            definition: { en: "To harm or break something", zh: "损坏" },
            example: { en: "The storm damaged many homes.", zh: "风暴损坏了许多房屋。" }
        },
        "source": {
            definition: { en: "The place where something comes from", zh: "来源" },
            example: { en: "Fish is a food source for people.", zh: "鱼是人们的食物来源。" }
        },
        "groundwater": {
            definition: { en: "Water under the ground", zh: "地下水" },
            example: { en: "They need clean groundwater.", zh: "他们需要干净的地下水。" }
        },
        "agree": {
            definition: { en: "To say yes to something", zh: "同意" },
            example: { en: "New Zealand agreed to help.", zh: "新西兰同意提供帮助。" }
        },
        "accept": {
            definition: { en: "To take or receive something", zh: "接受" },
            example: { en: "Australia will not accept them.", zh: "澳大利亚不会接受他们。" }
        },
        "problem": {
            definition: { en: "A difficult situation", zh: "问题" },
            example: { en: "This is a big problem for them.", zh: "这对他们来说是一个大问题。" }
        },
        "existential": {
            definition: { en: "Relating to existence", zh: "存在的" },
            example: { en: "It is an existential threat.", zh: "这是一个存在威胁。" }
        },
        "submerged": {
            definition: { en: "Under water", zh: "被淹没的" },
            example: { en: "The islands will be submerged.", zh: "这些岛屿将被淹没。" }
        },
        "rendering": {
            definition: { en: "Causing to become", zh: "使成为" },
            example: { en: "Rendering it uninhabitable.", zh: "使其无法居住。" }
        },
        "consequences": {
            definition: { en: "Results or effects", zh: "后果" },
            example: { en: "The consequences are serious.", zh: "后果很严重。" }
        },
        "comprising": {
            definition: { en: "Made up of", zh: "由...组成" },
            example: { en: "Comprising eight islands.", zh: "由八个岛屿组成。" }
        },
        "atolls": {
            definition: { en: "Ring-shaped coral islands", zh: "环礁" },
            example: { en: "Tuvalu has many atolls.", zh: "图瓦卢有许多环礁。" }
        },
        "situated": {
            definition: { en: "Located in a particular place", zh: "位于" },
            example: { en: "It is situated in the Pacific.", zh: "它位于太平洋。" }
        },
        "derives": {
            definition: { en: "Comes from", zh: "源于" },
            example: { en: "The name derives from Tuvaluan.", zh: "这个名字源自图瓦卢语。" }
        },
        "alluding": {
            definition: { en: "Referring indirectly", zh: "暗指" },
            example: { en: "Alluding to its history.", zh: "暗指它的历史。" }
        },
        "multifaceted": {
            definition: { en: "Having many aspects", zh: "多方面的" },
            example: { en: "The impacts are multifaceted.", zh: "影响是多方面的。" }
        },
        "devastating": {
            definition: { en: "Very destructive", zh: "毁灭性的" },
            example: { en: "The effects are devastating.", zh: "后果是毁灭性的。" }
        },
        "initiated": {
            definition: { en: "Started", zh: "开始" },
            example: { en: "It has initiated changes.", zh: "它已经开始改变。" }
        },
        "cascade": {
            definition: { en: "A series of events", zh: "一系列" },
            example: { en: "A cascade of problems.", zh: "一系列问题。" }
        },
        "infrastructure": {
            definition: { en: "Buildings and systems", zh: "基础设施" },
            example: { en: "They need better infrastructure.", zh: "他们需要更好的基础设施。" }
        },
        "decimated": {
            definition: { en: "Greatly reduced", zh: "大幅减少" },
            example: { en: "Fish populations were decimated.", zh: "鱼类种群大幅减少。" }
        },
        "jeopardizing": {
            definition: { en: "Putting in danger", zh: "危及" },
            example: { en: "Jeopardizing food security.", zh: "危及食品安全。" }
        },
        "simultaneously": {
            definition: { en: "At the same time", zh: "同时" },
            example: { en: "They happened simultaneously.", zh: "它们同时发生。" }
        },
        "intrusion": {
            definition: { en: "Unwanted entry", zh: "入侵" },
            example: { en: "Saltwater intrusion is bad.", zh: "海水入侵是坏事。" }
        },
        "contaminated": {
            definition: { en: "Made dirty or harmful", zh: "被污染的" },
            example: { en: "The water was contaminated.", zh: "水被污染了。" }
        },
        "reserves": {
            definition: { en: "Supplies kept for later", zh: "储备" },
            example: { en: "Water reserves are low.", zh: "水储备很低。" }
        },
        "livestock": {
            definition: { en: "Farm animals", zh: "牲畜" },
            example: { en: "Farmers need livestock.", zh: "农民需要牲畜。" }
        },
        "inhabitants": {
            definition: { en: "People who live in a place", zh: "居民" },
            example: { en: "The inhabitants are worried.", zh: "居民们很担心。" }
        },
        "necessitates": {
            definition: { en: "Makes necessary", zh: "使成为必要" },
            example: { en: "This necessitates action.", zh: "这使得采取行动成为必要。" }
        },
        "profound": {
            definition: { en: "Very deep or serious", zh: "深远的" },
            example: { en: "It has a profound effect.", zh: "它有深远的影响。" }
        },
        "adaptation": {
            definition: { en: "Changing to fit conditions", zh: "适应" },
            example: { en: "Adaptation is necessary.", zh: "适应是必要的。" }
        },
        "displacement": {
            definition: { en: "Being forced to leave home", zh: "流离失所" },
            example: { en: "Climate displacement is increasing.", zh: "气候流离失所在增加。" }
        },
        "inevitability": {
            definition: { en: "Being certain to happen", zh: "必然性" },
            example: { en: "The inevitability of change.", zh: "变化的必然性。" }
        },
        "abandoning": {
            definition: { en: "Leaving behind", zh: "放弃" },
            example: { en: "They are abandoning their homes.", zh: "他们正在放弃家园。" }
        },
        "ancestral": {
            definition: { en: "Related to ancestors", zh: "祖先的" },
            example: { en: "Ancestral homeland.", zh: "祖先的家园。" }
        },
        "demonstrated": {
            definition: { en: "Showed clearly", zh: "展示" },
            example: { en: "They demonstrated support.", zh: "他们展示了支持。" }
        },
        "humanitarian": {
            definition: { en: "Concerned with human welfare", zh: "人道主义的" },
            example: { en: "Humanitarian aid is needed.", zh: "需要人道主义援助。" }
        },
        "responsibility": {
            definition: { en: "Duty to do something", zh: "责任" },
            example: { en: "It is our responsibility.", zh: "这是我们的责任。" }
        },
        "declined": {
            definition: { en: "Refused", zh: "拒绝" },
            example: { en: "Australia declined to help.", zh: "澳大利亚拒绝提供帮助。" }
        },
        "commitments": {
            definition: { en: "Promises to do something", zh: "承诺" },
            example: { en: "International commitments.", zh: "国际承诺。" }
        },
        "diplomatic": {
            definition: { en: "Related to diplomacy", zh: "外交的" },
            example: { en: "Diplomatic relations.", zh: "外交关系。" }
        },
        "ethical": {
            definition: { en: "Related to moral principles", zh: "道德的" },
            example: { en: "Ethical considerations.", zh: "道德考虑。" }
        }
    }
};