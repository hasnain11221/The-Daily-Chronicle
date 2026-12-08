// Demonstration editorial stories. Replace with researched, fact-checked journalism before publishing.

export type ArticleSection = { heading: string; paragraphs: string[] };

export type Article = {
  id: string;
  category: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  read: string;
  image: string;
  featured?: boolean;
  /** Opening paragraphs of the story. */
  body: string[];
  /** Shown only on the full article page. */
  keyPoints?: string[];
  pullQuote?: string;
  sections?: ArticleSection[];
};

export const NAV_CATEGORIES = [
  "World",
  "Pakistan",
  "Politics",
  "Business",
  "Technology",
  "Science",
  "Sports",
  "Culture",
] as const;

export const MORE_CATEGORIES = [
  "Education",
  "Health",
  "Entertainment",
  "Opinion",
  "Environment",
] as const;

export const FALLBACK_IMAGE = "/site-assets/1f720aa3120b6d6d.avif";

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const ARTICLES: Article[] = [
  {
    id: "urban-future",
    category: "Pakistan",
    title: "How Pakistan's cities are rethinking the future of urban living",
    summary:
      "From public transport to greener neighbourhoods, city planning is becoming a defining public conversation.",
    author: "Chronicle Editorial Desk",
    date: "December 8, 2026",
    read: "6 min read",
    image: "/site-assets/a4375eb5a2336b54.avif",
    featured: true,
    body: [
      "Cities are more than skylines and busy roads. They are living systems shaped by choices about transport, housing, public spaces and opportunity.",
      "Across Pakistan, urban development conversations increasingly focus on how cities can become easier to move around, healthier to live in and more resilient. Meaningful progress depends on local evidence, transparent planning and public participation.",
      "For residents, the most visible improvements are often practical: reliable public transport, safe footpaths, accessible parks and neighbourhood services that work consistently.",
      "The future of urban living will be shaped by connected decisions, measured by whether everyday life becomes more accessible and sustainable.",
    ],
    keyPoints: [
      "Planning debates are shifting from big projects to everyday liveability.",
      "Transport, housing and green space work best when they are planned together.",
      "Residents judge progress by services that work reliably, not by announcements.",
    ],
    pullQuote:
      "A city is judged less by its skyline than by how easy it is to cross the street.",
    sections: [
      {
        heading: "Moving people, not just vehicles",
        paragraphs: [
          "Transport is usually where the conversation begins. Wider roads can ease one junction while pushing congestion to the next, which is why planners increasingly talk about moving people rather than vehicles: frequent buses, safe crossings and routes that connect homes to work, school and markets.",
          "The details decide whether a service is used. A bus that arrives on time, a stop that is lit at night and a fare that a daily commuter can afford matter more to riders than the size of the fleet.",
        ],
      },
      {
        heading: "Housing and the shape of neighbourhoods",
        paragraphs: [
          "Where homes are built shapes everything that follows. Neighbourhoods far from jobs lengthen commutes and raise household costs, while well-located housing near services can shorten journeys for thousands of families at once.",
          "Mixed neighbourhoods, where shops, clinics and schools sit within walking distance, tend to stay active through the day and are easier to serve with public transport.",
        ],
      },
      {
        heading: "Greener, cooler streets",
        paragraphs: [
          "Parks and tree cover are no longer treated only as decoration. Shade lowers street temperatures, open ground absorbs rainwater and public spaces give people somewhere to gather that costs nothing to enter.",
          "Small interventions add up: a planted median, a restored playground or a protected drainage channel can change how a neighbourhood copes with heat and heavy rain.",
        ],
      },
      {
        heading: "Who gets a say",
        paragraphs: [
          "Plans drawn without residents often miss how streets are actually used. Public hearings, published budgets and clear timelines let people see what was promised and check what was delivered.",
          "The cities that improve steadily are usually the ones that measure results, admit what did not work and adjust, rather than starting again with each new plan.",
        ],
      },
    ],
  },
  {
    id: "global-cooperation",
    category: "World",
    title: "The new shape of global cooperation",
    summary:
      "As nations face shared challenges, diplomacy and practical partnerships are taking on renewed importance.",
    author: "Mariam Ahmed",
    date: "December 8, 2026",
    read: "5 min read",
    image: "/site-assets/2c59103784132bec.avif",
    body: [
      "Global challenges rarely stop at national borders. Public health, climate pressures, trade and emerging technologies require decisions that reach beyond any one country.",
      "Cooperation can take many forms, from formal agreements to research partnerships. Each approach depends on trust, clear goals and shared responsibility.",
      "For readers, the important question is what changes as a result. Transparent commitments and measurable outcomes help distinguish announcements from lasting progress.",
    ],
    keyPoints: [
      "Shared problems are pushing countries toward practical, issue-by-issue partnerships.",
      "Smaller working groups often move faster than large summits.",
      "Published targets and follow-up reviews are the best test of a commitment.",
    ],
    pullQuote: "Trust between countries is built in the follow-up, not at the signing ceremony.",
    sections: [
      {
        heading: "From grand summits to working groups",
        paragraphs: [
          "Large gatherings still set the tone, but much of the practical work now happens in smaller formats: regional forums, technical committees and partnerships built around a single issue such as water, health data or shipping routes.",
          "These arrangements are less visible, yet they can be easier to sustain because the goals are narrow and the participants have a direct stake in the outcome.",
        ],
      },
      {
        heading: "Why trust is the hard part",
        paragraphs: [
          "Agreements depend on each side believing the other will follow through. That belief is built slowly, through shared information, predictable behaviour and a record of kept promises.",
          "When trust is thin, even sensible proposals stall. Independent monitoring and open reporting can help, because they let every party check progress without relying on goodwill alone.",
        ],
      },
      {
        heading: "What readers should look for",
        paragraphs: [
          "A joint statement is a starting point. The more useful questions are who is responsible for each commitment, what the deadline is and how results will be published.",
          "Cooperation that survives a change of government or a difficult year is usually the kind that was specific from the beginning.",
        ],
      },
    ],
  },
  {
    id: "small-business",
    category: "Business",
    title: "Small businesses find new paths to growth",
    summary:
      "Digital tools are opening fresh opportunities for entrepreneurs willing to adapt and experiment.",
    author: "Ayesha Khan",
    date: "December 7, 2026",
    read: "6 min read",
    image: "/site-assets/0c531f72389c805b.avif",
    body: [
      "Digital storefronts, online payments and social platforms have widened how small businesses introduce products and serve customers.",
      "Technology alone does not guarantee growth. Owners still need to understand audiences, manage costs, protect customer information and provide dependable service.",
      "The most useful digital strategy is often one that solves a specific business problem.",
    ],
    keyPoints: [
      "Online tools lower the cost of reaching new customers.",
      "Growth still depends on the basics: cash flow, service and trust.",
      "Starting with one clear problem beats adopting every new tool.",
    ],
    pullQuote: "The best digital strategy is usually the one that fixes a single, specific problem.",
    sections: [
      {
        heading: "A shopfront that never closes",
        paragraphs: [
          "For a small shop, an online presence can mean orders arriving after the shutters come down. A simple catalogue, clear prices and a way to pay are often enough to reach customers who would never have walked past the door.",
          "Messaging apps and social platforms have become informal sales counters, where questions are answered and orders are confirmed in a few lines of text.",
        ],
      },
      {
        heading: "The costs that are easy to miss",
        paragraphs: [
          "Selling online brings its own expenses: delivery, returns, platform fees and the time spent answering messages. Owners who track these early are better placed to price their products honestly.",
          "Customer information also needs care. Keeping records secure and collecting only what is needed protects both the buyer and the reputation of the business.",
        ],
      },
      {
        heading: "Starting small",
        paragraphs: [
          "Many owners begin with a single change, such as accepting digital payments or keeping stock in a spreadsheet, and build from there once it proves useful.",
          "Experimenting in small steps keeps the risk manageable and makes it easier to see which tools actually bring in customers.",
        ],
      },
    ],
  },
  {
    id: "ai-chapter",
    category: "Technology",
    title: "Artificial intelligence enters a new chapter",
    summary:
      "The next phase of AI is less about novelty and more about responsibly solving everyday problems.",
    author: "Usman Raza",
    date: "December 7, 2026",
    read: "7 min read",
    image: "/site-assets/ae1cfdb0fd5b98c9.avif",
    body: [
      "Artificial intelligence is moving into tools used in workplaces, classrooms and consumer services. Questions of reliability, privacy and accountability are increasingly practical.",
      "Useful systems need careful testing, clear explanations of limitations and human oversight where mistakes can have serious consequences.",
      "The technology's next chapter will be judged by whether people can understand it, challenge it and benefit fairly.",
    ],
    keyPoints: [
      "AI is becoming a feature inside everyday tools rather than a product on its own.",
      "Reliability and privacy are now practical concerns for ordinary users.",
      "Human oversight matters most where errors carry real consequences.",
    ],
    pullQuote: "The real test of a new technology is whether people can question it.",
    sections: [
      {
        heading: "From demonstration to daily use",
        paragraphs: [
          "The early excitement around AI was driven by what it could produce on demand. The quieter shift is its arrival inside familiar software: drafting a reply, summarising a long document or sorting a crowded inbox.",
          "In that setting the standard changes. A tool used every day has to be dependable, and users need to know when to check its work.",
        ],
      },
      {
        heading: "Knowing the limits",
        paragraphs: [
          "AI systems can sound confident while being wrong. Clear labelling, honest descriptions of what a tool can and cannot do, and easy ways to report mistakes help people use it sensibly.",
          "Privacy is part of the same conversation. Users reasonably want to know what happens to the information they type in and who can see it.",
        ],
      },
      {
        heading: "Keeping people in charge",
        paragraphs: [
          "In areas such as health, finance and education, a mistake can affect someone's life. That is where a person reviewing the result remains essential, with the authority to overrule it.",
          "Fair access matters too. The benefits of these tools will be uneven if they are available only to those who can afford them or who already have the skills to use them.",
        ],
      },
    ],
  },
  {
    id: "independent-voices",
    category: "Culture",
    title: "Why independent voices still matter",
    summary:
      "Local storytelling, creative communities and new platforms are reshaping the cultural landscape.",
    author: "Sara Malik",
    date: "December 6, 2026",
    read: "4 min read",
    image: "/site-assets/1f720aa3120b6d6d.avif",
    body: [
      "Culture is shaped by local artists, writers, independent publishers and community spaces. Their work introduces perspectives that might otherwise remain unheard.",
      "Digital platforms made publishing more accessible, while making it harder to separate careful work from fast-moving claims. Editorial standards and sourcing remain essential.",
      "Independent voices matter when they document overlooked experiences and invite critical engagement.",
    ],
    keyPoints: [
      "Small publishers and community spaces carry stories larger outlets miss.",
      "Easier publishing has made careful sourcing more valuable, not less.",
      "Independent work lasts when readers support it directly.",
    ],
    pullQuote: "A culture is richer for the stories that would otherwise go untold.",
    sections: [
      {
        heading: "Stories from close to home",
        paragraphs: [
          "Independent writers and artists often work closest to the communities they describe. A neighbourhood bookshop, a small press or a local reading circle can keep a language, a craft or a memory in circulation.",
          "That closeness shows in the detail. Work made from inside a community tends to notice what a passing visitor would overlook.",
        ],
      },
      {
        heading: "The challenge of being heard",
        paragraphs: [
          "Publishing is easier than it has ever been, but attention is harder to earn. Careful work competes with material designed to travel fast, whether or not it is accurate.",
          "Clear sourcing, corrections when something is wrong and a consistent voice help independent creators build an audience that returns.",
        ],
      },
    ],
  },
  {
    id: "climate-conversation",
    category: "Environment",
    title: "The changing conversation around climate",
    summary: "Communities are looking for practical ways to prepare for environmental change.",
    author: "Chronicle Environment Desk",
    date: "December 5, 2026",
    read: "5 min read",
    image: "/site-assets/931c11e9c7cfd3d5.avif",
    body: [
      "Climate change is also a question of preparation: how homes, services and infrastructure respond to environmental risks.",
      "Local planning can identify vulnerable areas, improve early-warning communication and protect essential services. Effective action depends on reliable information.",
      "Strong plans reflect local conditions, include affected communities and are reviewed as evidence changes.",
    ],
    keyPoints: [
      "The focus is widening from long-term targets to preparing for present risks.",
      "Local knowledge is essential to identifying who and what is most exposed.",
      "Plans need regular review as conditions and evidence change.",
    ],
    pullQuote: "Preparation is rarely dramatic, which is exactly why it is easy to postpone.",
    sections: [
      {
        heading: "Preparing, not only predicting",
        paragraphs: [
          "Much of the public discussion once centred on distant targets. Increasingly it includes questions that are closer to home: which roads flood first, which clinics lose power and how warnings reach people in time.",
          "Answering them does not always require large budgets. Clearing drains before the rains, mapping low-lying streets and agreeing who calls whom in an emergency are practical first steps.",
        ],
      },
      {
        heading: "Listening to those most affected",
        paragraphs: [
          "People who live with a risk usually understand it best. Farmers, fishing communities and residents of informal settlements can point to changes long before they appear in a report.",
          "Including them in planning produces measures that are more likely to be used, and it builds the trust that any warning system depends on.",
        ],
      },
      {
        heading: "Plans that keep up",
        paragraphs: [
          "Conditions change, and so does the evidence. A plan written once and filed away quickly falls out of date.",
          "Reviewing what happened after each difficult season, and publishing what will be done differently, turns a document into a working tool.",
        ],
      },
    ],
  },
  {
    id: "science-everyday",
    category: "Science",
    title: "The science questions shaping everyday life",
    summary:
      "Research matters when discoveries are explained clearly and connected to public decisions.",
    author: "Hira Shah",
    date: "December 4, 2026",
    read: "4 min read",
    image: unsplash("1532094349884-543bc11b234d"),
    body: [
      "Research influences how societies understand health, food, energy, technology and the natural world.",
      "Clear science communication explains what is known, what remains uncertain and how evidence was gathered.",
      "Good reporting makes methods and limitations part of the story.",
    ],
    keyPoints: [
      "Scientific findings reach daily life through food, health, energy and technology.",
      "Uncertainty is a normal part of research, not a sign of failure.",
      "How a study was done matters as much as what it found.",
    ],
    pullQuote: "Saying what is not yet known is part of telling the truth about science.",
    sections: [
      {
        heading: "From the laboratory to the kitchen table",
        paragraphs: [
          "Few people read research papers, yet most live with their results: in the advice a doctor gives, the way food is stored or the efficiency of an appliance.",
          "That journey from finding to everyday practice can take years, and it passes through many hands. Each step is a chance for a result to be clarified or distorted.",
        ],
      },
      {
        heading: "Reading a study with care",
        paragraphs: [
          "A single study rarely settles a question. Useful things to ask are how many people or samples were involved, whether the result has been repeated and who paid for the work.",
          "Confidence grows as independent teams reach similar conclusions. Until then, honest reporting says plainly that the picture is still forming.",
        ],
      },
    ],
  },
  {
    id: "community-sport",
    category: "Sports",
    title: "Beyond the scoreboard: the power of community sport",
    summary: "Local clubs and school programmes can make sport a lasting part of community life.",
    author: "Bilal Hussain",
    date: "December 3, 2026",
    read: "3 min read",
    image: unsplash("1461896836934-ffe607ba8211"),
    body: [
      "Sport's community impact can be seen in confidence, teamwork and welcoming public spaces.",
      "Accessible facilities, trained coaches and safe programmes help more people take part.",
      "A strong sporting culture needs consistent support and inclusive participation.",
    ],
    keyPoints: [
      "Local sport builds confidence and friendships as well as fitness.",
      "Safe, open facilities decide who gets to take part.",
      "Steady support matters more than one-off events.",
    ],
    pullQuote: "The most important result is often how many people came back the next week.",
    sections: [
      {
        heading: "More than a game",
        paragraphs: [
          "A neighbourhood ground does several jobs at once. It is a place to exercise, a meeting point and, for many young people, the first setting where they learn to rely on a team.",
          "Coaches and volunteers hold much of this together, often unpaid. Their training and their time are what turn an open field into a programme.",
        ],
      },
      {
        heading: "Making room for everyone",
        paragraphs: [
          "Participation depends on practical things: whether a ground is lit and safe, whether sessions suit girls as well as boys, and whether equipment can be shared by those who cannot buy their own.",
          "Clubs that plan for these details tend to keep their players, and they give the wider community a reason to gather.",
        ],
      },
    ],
  },
  {
    id: "education-digital",
    category: "Education",
    title: "Rethinking how students learn in a digital age",
    summary:
      "The challenge is making learning meaningful, not simply bringing devices into classrooms.",
    author: "Nadia Iqbal",
    date: "December 2, 2026",
    read: "5 min read",
    image: unsplash("1503676260728-1c00da094a0b"),
    body: [
      "Digital tools changed how students find information and collaborate. Access to technology is only one part of a successful learning environment.",
      "Teachers remain central to helping students evaluate sources and build understanding.",
      "Modern education needs thoughtful teaching, equitable access and opportunities to apply knowledge.",
    ],
    keyPoints: [
      "Devices help only when they serve a clear learning goal.",
      "Teachers guide students in judging what they find online.",
      "Unequal access at home can widen gaps in the classroom.",
    ],
    pullQuote: "A screen can deliver information; it takes a teacher to turn it into understanding.",
    sections: [
      {
        heading: "Tools in service of teaching",
        paragraphs: [
          "A tablet or a laptop is a means, not a lesson. The classrooms that benefit most are those where technology supports something specific: practising a skill, exploring a simulation or working together on a shared document.",
          "Without that purpose, a device can become one more distraction on the desk.",
        ],
      },
      {
        heading: "Learning to weigh information",
        paragraphs: [
          "Students can reach more material than any previous generation, and not all of it is reliable. Checking who wrote something, when, and on what evidence is now a basic skill.",
          "Teachers are the ones who model that habit, asking not only for an answer but for where it came from.",
        ],
      },
      {
        heading: "Closing the access gap",
        paragraphs: [
          "Homework that assumes a fast connection disadvantages students who do not have one. Schools can soften the gap with shared devices, offline materials and time in class to complete digital tasks.",
          "Equal access is less about the latest equipment than about making sure no student is left out of the lesson.",
        ],
      },
    ],
  },
  {
    id: "health-information",
    category: "Health",
    title: "Why clear health information matters",
    summary:
      "Evidence-based communication helps people make sense of health choices and public guidance.",
    author: "Chronicle Desk",
    date: "December 1, 2026",
    read: "4 min read",
    image: unsplash("1576091160399-112ba8d25d1d"),
    body: [
      "Health information can influence decisions at home, in clinics and across communities. Confusing claims make guidance harder to understand.",
      "Responsible communication distinguishes general information from individual advice and points to qualified sources when needed.",
      "Trust grows when information is accurate, accessible and updated as knowledge changes.",
    ],
    keyPoints: [
      "Plain language helps people act on health guidance.",
      "General information is not a substitute for advice from a qualified professional.",
      "Guidance should be updated openly when the evidence changes.",
    ],
    pullQuote: "Clear guidance is a form of care in its own right.",
    sections: [
      {
        heading: "Plain words, careful claims",
        paragraphs: [
          "Health advice is only useful if people can follow it. Short sentences, familiar words and specific instructions work better than technical language, especially for readers under stress.",
          "Careful wording matters as much. Saying that something may help is different from saying that it will, and the difference shapes the choices people make.",
        ],
      },
      {
        heading: "Knowing where to turn",
        paragraphs: [
          "Articles and public messages can explain a topic, but they cannot examine a patient. Responsible sources say so and point readers toward a doctor, pharmacist or health worker for personal questions.",
          "When guidance changes, explaining why helps people keep trusting the next message as well as the last one.",
        ],
      },
    ],
  },
  {
    id: "screen-stories",
    category: "Entertainment",
    title: "The stories audiences carry beyond the screen",
    summary: "Film and television shape conversations about identity, memory and belonging.",
    author: "Maha Noor",
    date: "November 30, 2026",
    read: "4 min read",
    image: unsplash("1489599849927-2ee91cede3ba"),
    body: [
      "Stories on screen entertain and give audiences ways to explore unfamiliar experiences.",
      "A diverse creative landscape benefits from opportunities for new writers, performers and filmmakers.",
      "Memorable stories invite viewers to think, discuss and see the world from another point of view.",
    ],
    keyPoints: [
      "Screen stories shape how people talk about identity and belonging.",
      "New writers and filmmakers bring experiences audiences have not seen before.",
      "The stories that last are the ones people keep discussing afterwards.",
    ],
    pullQuote: "A good story ends on screen and continues in conversation.",
    sections: [
      {
        heading: "Seeing through someone else's eyes",
        paragraphs: [
          "A drama can place a viewer inside a life very different from their own for an hour or two. That experience can be more persuasive than an argument, because it is felt rather than explained.",
          "Families and friends often carry the discussion on after the credits, testing the story against what they know.",
        ],
      },
      {
        heading: "Room for new storytellers",
        paragraphs: [
          "Fresh perspectives usually arrive with new people. Workshops, small production grants and festivals that showcase first-time work help writers and directors find an audience.",
          "When more people get the chance to tell stories, viewers get a wider and more accurate picture of the society they live in.",
        ],
      },
    ],
  },
  {
    id: "policy-headlines",
    category: "Politics",
    title: "Understanding public policy beyond the headlines",
    summary:
      "A closer look at how decisions are made, who they affect and how citizens can follow the process.",
    author: "Chronicle Politics Desk",
    date: "November 29, 2026",
    read: "6 min read",
    image: "/site-assets/2c59103784132bec.avif",
    body: [
      "Policy announcements are the beginning of a longer process: consultation, review, implementation and evaluation.",
      "Readers can ask what problem a policy addresses, what evidence supports it, who delivers it and how outcomes are measured.",
      "Following those details helps distinguish intentions from demonstrated results.",
    ],
    keyPoints: [
      "An announcement is the first step of a policy, not the last.",
      "Delivery depends on budgets, staff and clear responsibility.",
      "Citizens can follow progress through public records and local reporting.",
    ],
    pullQuote: "The distance between a decision and its delivery is where most policies are decided.",
    sections: [
      {
        heading: "The long road from idea to law",
        paragraphs: [
          "A policy usually starts as a proposal, is debated and revised, and only then is approved. Each stage can change it substantially, which is why the final version may differ from the first headline.",
          "Committee discussions and public consultations are where much of that reshaping happens, though they receive far less attention than the announcement.",
        ],
      },
      {
        heading: "Where delivery succeeds or stalls",
        paragraphs: [
          "Once approved, a policy needs money, trained staff and someone clearly in charge. If any of these is missing, a well-designed plan can remain on paper.",
          "Local offices often carry the heaviest load, so how well they are resourced is a good indicator of what will actually change.",
        ],
      },
      {
        heading: "How to follow along",
        paragraphs: [
          "Budget documents, official notifications and audit reports are public in many cases and show whether commitments are being funded and met.",
          "Asking the same questions a year later, about what was promised and what was delivered, is one of the simplest ways to hold decisions to account.",
        ],
      },
    ],
  },
  {
    id: "critical-reading",
    category: "Opinion",
    title: "Why reading critically is a democratic habit",
    summary:
      "A healthy information culture depends on curiosity, source-checking and respectful disagreement.",
    author: "Editorial Desk",
    date: "November 28, 2026",
    read: "3 min read",
    image: unsplash("1455390582262-044cdead277a"),
    body: [
      "Opinion and analysis explore meaning, but should be distinguished from straight reporting.",
      "Critical reading means checking sources, looking for missing context and revising impressions when better evidence appears.",
      "A stronger public conversation requires people to explain reasoning and engage honestly with facts.",
    ],
    keyPoints: [
      "Knowing whether a piece is news or opinion changes how it should be read.",
      "Checking the source takes a moment and prevents most mistakes.",
      "Changing your mind in light of evidence is a strength.",
    ],
    pullQuote: "Disagreement is healthy when both sides are arguing about the same facts.",
    sections: [
      {
        heading: "News, analysis and opinion",
        paragraphs: [
          "A news report sets out what happened. Analysis explains why it might matter, and opinion argues for a view. All three are useful, provided the reader knows which one is in front of them.",
          "Clear labels help, and so does a simple habit: asking whether a sentence describes an event or makes a judgement about it.",
        ],
      },
      {
        heading: "A few questions worth asking",
        paragraphs: [
          "Who is telling me this, and how do they know? Is there another account of the same event? What would I expect to see if this were not true?",
          "None of these questions requires special training. Asked regularly, they make it harder to be misled and easier to disagree without hostility.",
        ],
      },
    ],
  },
];

export function findArticle(stories: Article[], id: string) {
  return stories.find((a) => a.id === id);
}

/** Stories matching a section ("All" for every section) and a free-text search. */
export function filterStories(stories: Article[], section: string, query: string) {
  const q = query.trim().toLowerCase();
  return stories.filter(
    (a) =>
      (section === "All" || a.category === section) &&
      `${a.title} ${a.summary} ${a.category} ${a.author}`.toLowerCase().includes(q),
  );
}
