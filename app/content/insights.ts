/**
 * Insights posts (spec: docs/04_pages/06_insights.md, D40).
 *
 * Posts are plain data rather than MDX, so no extra build tooling is needed.
 * Each body is a list of blocks rendered inside `Prose`.
 *
 * The first three posts were written by the web team from the starter topics
 * in the spec and approved for launch (D43). They are general practical
 * advice: no statistics, no client stories and no claims about how any
 * newsroom works internally. Keep new posts to the same standard.
 *
 * No `~/` runtime imports: routes.ts and site-routes.ts load this file.
 */

import type { PhotoKey } from "./images"
import type { PillarSlug } from "./services"

export type InsightBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }

export type InsightPost = {
  slug: string
  title: string
  /** 140 to 160 characters. Used as the lead and the meta description. */
  description: string
  /** ISO date, YYYY-MM-DD: the day the post is published. */
  date: string
  author: string
  pillar: PillarSlug
  cover: PhotoKey
  coverAlt: string
  body: InsightBlock[]
}

/** Byline until the client names the author of each post (Q11). */
const defaultAuthor = "Media Consultants Limited"

export const posts: InsightPost[] = [
  {
    slug: "getting-a-press-release-published-in-uganda",
    title: "How to get a press release published in Uganda’s national papers",
    description:
      "Editors receive far more releases than they can use. Here is how to write and send one that a news desk at a national paper can run with little extra work.",
    date: "2026-11-28",
    author: defaultAuthor,
    pillar: "media-relations",
    cover: "mediaMonitoring",
    coverAlt:
      "A person highlighting a newspaper beside a stack of papers, a cup of tea and a handwritten media monitoring sheet",
    body: [
      {
        type: "p",
        text: "Every day a news desk receives more press releases than it could ever print. Most are set aside within seconds, not because the organisation behind them is unimportant, but because the release makes the editor do too much work to find the story. The releases that get used are the ones that read like news and arrive ready to publish.",
      },
      {
        type: "p",
        text: "Here is what that means in practice for an institution or company that wants coverage in New Vision, Daily Monitor, The Observer or any other national title.",
      },
      { type: "h2", text: "Start with the news, not the organisation" },
      {
        type: "p",
        text: "An editor reads the headline and the first paragraph and decides. If those two lines do not say what has happened, who it affects and why it matters now, the rest will not be read. Put the most important fact first. Leave the history of the organisation, the thanks to partners and the mission statement for the end, or leave them out.",
      },
      {
        type: "p",
        text: "A useful test: if the release were cut after the first paragraph, would a reader still know the story? If not, rewrite the opening.",
      },
      { type: "h2", text: "Write it the way the paper would" },
      {
        type: "p",
        text: "Newspapers have a house style, and copy that already reads like a news story needs less editing. Use short paragraphs and plain words. Write in the third person. Attribute opinions to a named person with a title. Keep adjectives such as “world-class” and “state-of-the-art” out: they read as advertising, and an editor will cut them or cut the release.",
      },
      {
        type: "ul",
        items: [
          "A headline that states the news in one line",
          "A first paragraph that answers who, what, when and where",
          "One or two quotes from a named spokesperson that add a view, not a repeat of the facts",
          "Figures, dates and names checked twice",
          "A short paragraph about the organisation at the end",
          "A contact name and a phone number that will be answered",
        ],
      },
      { type: "h2", text: "Make the facts easy to check" },
      {
        type: "p",
        text: "Journalists are wary of claims they cannot verify. If the release quotes a figure, say where it comes from. If it announces an event, give the exact venue, date and time. If it refers to a report or a policy, attach it or link to it. The less a reporter has to chase, the more likely the story is to run on time.",
      },
      { type: "h2", text: "Send it to the right person at the right time" },
      {
        type: "p",
        text: "A release addressed to a general inbox competes with everything else in it. Find out which editor or reporter covers your subject, whether that is business, education, health or regional news, and send it to them directly. Paste the text into the body of the email as well as attaching it, and use a subject line that states the story.",
      },
      {
        type: "p",
        text: "Timing matters as much as the address. Send it early enough in the day for the desk to plan around it, and avoid releasing important news when a bigger story is certain to dominate. If the news is embargoed, say so clearly at the top, with the date and time it may be published.",
      },
      { type: "h2", text: "Give the paper something to show" },
      {
        type: "p",
        text: "A good photograph can be the difference between a paragraph on an inside page and a proper story. Send one or two high-resolution images with captions that name the people in them from left to right. Avoid group photos of people standing in a line; a picture of the work itself, the building, the product or the people it serves is usually stronger.",
      },
      { type: "h2", text: "Follow up once, then be available" },
      {
        type: "p",
        text: "A short call or message to check the release arrived, and to offer an interview, is reasonable. Repeated chasing is not. The most valuable thing after sending is to be reachable: when a reporter calls with a question, the spokesperson should be ready to answer that day.",
      },
      { type: "h2", text: "When to buy space instead" },
      {
        type: "p",
        text: "Some announcements are important to you but are not news to a reader: an annual general meeting notice, a tender, a list of admitted students, an anniversary. These belong in paid space, as an advert, a supplement or an official announcement. Knowing which route fits saves time and protects your relationship with the news desk for the stories that do matter.",
      },
      {
        type: "p",
        text: "The takeaway is simple: write for the editor, not for the organisation. A release that is clear, checked, well timed and sent to the right person gives your news the best chance of being printed as you intended.",
      },
    ],
  },
  {
    slug: "crisis-communication-the-first-24-hours",
    title: "Crisis communication: the first 24 hours for an institution",
    description:
      "When something goes wrong, the first day shapes how the public remembers it. A practical guide to what an institution should do, say and avoid in those hours.",
    date: "2026-11-28",
    author: defaultAuthor,
    pillar: "research-reputation",
    cover: "pressConference",
    coverAlt:
      "A man in a suit at a lectern crowded with microphones, facing reporters with raised hands and camera operators in a dim hall",
    body: [
      {
        type: "p",
        text: "An accident on a school trip. A data breach. A product recall. Allegations against a senior official. Whatever the cause, the first 24 hours of a crisis decide much of what follows. In that time the public forms a first impression of what happened and, just as importantly, of how the institution responded.",
      },
      {
        type: "p",
        text: "Institutions that come through a crisis with their reputation intact rarely improvise. They follow a few clear steps, and they take them quickly.",
      },
      { type: "h2", text: "Hour one: establish the facts and the team" },
      {
        type: "p",
        text: "Before anyone speaks publicly, a small group needs to agree on what is known, what is not yet known and who is in charge. That group is usually the head of the institution, the communications lead, a legal adviser and the person closest to the incident. Write the known facts down. Everything said later must match that page.",
      },
      {
        type: "p",
        text: "Decide on one spokesperson. Conflicting statements from different people do more damage than almost anything else in the first day.",
      },
      { type: "h2", text: "Put people first" },
      {
        type: "p",
        text: "If anyone has been hurt or put at risk, they and their families come before the press. Contact them directly and early, so they do not learn the news from social media or a radio bulletin. Staff should hear from leadership before they hear from outside, too: they will be asked questions by friends and neighbours, and they need to know what to say.",
      },
      { type: "h2", text: "Say something early, even if it is short" },
      {
        type: "p",
        text: "Silence is filled by speculation. Within the first few hours, issue a short holding statement. It does not need every answer. It needs to show that the institution knows, cares and is acting.",
      },
      {
        type: "ul",
        items: [
          "What happened, in plain words, as far as it is confirmed",
          "Concern for anyone affected",
          "What the institution is doing now",
          "When it will share more, and where",
          "A contact for media enquiries",
        ],
      },
      {
        type: "p",
        text: "Do not speculate about causes, blame individuals or give figures that have not been confirmed. A correction later costs more credibility than a careful “we are still establishing the facts” now.",
      },
      { type: "h2", text: "Keep every channel consistent" },
      {
        type: "p",
        text: "The same message should appear on the website, social media accounts, the reception desk and in replies to journalists. Pin the statement where people will look for it. Pause any scheduled promotional posts: a cheerful advert running beside news of a crisis looks careless at best.",
      },
      { type: "h2", text: "Listen as well as speak" },
      {
        type: "p",
        text: "Monitor what is being said in the press, on radio talk shows and online. Monitoring shows which questions people are asking, which rumours need correcting and whether the message is landing. It also tells the team when the story is fading, so it does not keep it alive with unnecessary statements.",
      },
      {
        type: "h2",
        text: "Prepare for the questions you would rather not answer",
      },
      {
        type: "p",
        text: "Before any interview or press conference, list the hardest questions a reporter could ask and agree honest answers. If something cannot be discussed, for legal or privacy reasons, say why rather than refusing without explanation. “No comment” reads as having something to hide.",
      },
      { type: "h2", text: "Close the first day with a plan for the next" },
      {
        type: "p",
        text: "By the end of the first 24 hours the institution should have issued its first statement, spoken to the people most affected, briefed its staff and agreed when it will next update the public. Keep that promise. Regular, honest updates are how trust is rebuilt.",
      },
      { type: "h2", text: "The best time to prepare is before" },
      {
        type: "p",
        text: "Most of this is easier with a plan written in calm conditions: a list of likely scenarios, a crisis team with named roles, contact lists, draft holding statements and a trained spokesperson. An institution that has rehearsed its first hour will handle its first day far better.",
      },
      {
        type: "p",
        text: "The takeaway: in a crisis, speed, honesty and one consistent voice matter more than having every answer. Say what you know, show what you are doing and tell people when you will say more.",
      },
    ],
  },
  {
    slug: "what-an-opinion-poll-can-tell-you-before-a-campaign",
    title: "What a public opinion poll can tell you before a campaign",
    description:
      "A poll before a campaign shows what your audience already knows, believes and needs to hear. How ministries, institutions and brands can use one to plan.",
    date: "2026-11-28",
    author: defaultAuthor,
    pillar: "research-reputation",
    cover: "researchTeam",
    coverAlt:
      "Three colleagues around a table with printed charts and a laptop, in an office overlooking a hillside neighbourhood",
    body: [
      {
        type: "p",
        text: "Many communication campaigns are planned on assumptions: that people have heard of a programme, that they misunderstand a policy, that a brand is seen as expensive. Sometimes those assumptions are right. Often they are only partly right, and a campaign built on them spends its budget answering the wrong question.",
      },
      {
        type: "p",
        text: "A well-designed public opinion poll, run before the campaign begins, replaces assumptions with evidence. Here is what it can tell a ministry, an institution or a brand.",
      },
      { type: "h2", text: "Who already knows, and who does not" },
      {
        type: "p",
        text: "The first thing a poll measures is awareness. How many people in the target audience have heard of the programme, product or policy? Where do they live, how old are they, which language do they prefer? A campaign that needs to build awareness from nothing looks very different from one that needs to correct what people already think.",
      },
      { type: "h2", text: "What people believe, and why" },
      {
        type: "p",
        text: "Awareness is only the start. A poll can ask what people understand a policy to mean, what they think a brand stands for, and whether they trust the institution behind it. The answers often reveal a specific misunderstanding or concern that the campaign can address directly, rather than repeating general messages.",
      },
      { type: "h2", text: "Which channels reach them" },
      {
        type: "p",
        text: "Asking people where they get their news and information, whether from radio, television, newspapers, social media, community meetings or word of mouth, shows where the budget should go. Audiences in different regions or age groups often rely on very different channels, and the poll shows that difference with numbers rather than guesses.",
      },
      { type: "h2", text: "Who they trust to tell them" },
      {
        type: "p",
        text: "The messenger can matter as much as the message. A poll can test which voices an audience finds credible: health workers, teachers, religious and community leaders, local officials, journalists or well-known personalities. That shapes who should front the campaign.",
      },
      { type: "h2", text: "A baseline to measure against" },
      {
        type: "p",
        text: "Perhaps the most useful thing a pre-campaign poll provides is a starting point. If the same questions are asked again after the campaign, the difference shows what changed. Without a baseline, an organisation can report how many adverts ran, but not whether anyone’s understanding or behaviour moved.",
      },
      { type: "h2", text: "What makes a poll worth trusting" },
      {
        type: "p",
        text: "A poll is only as good as its design. Before relying on the results, check a few things.",
      },
      {
        type: "ul",
        items: [
          "The sample matches the audience the campaign is meant to reach, by region, age, gender and other factors that matter",
          "The sample is large enough for the comparisons you want to make, such as between regions",
          "Questions are neutral, short and asked in the respondents’ own language",
          "Interviewers are trained, and the fieldwork is supervised and checked",
          "The report states how the poll was done and its margin of error",
        ],
      },
      { type: "h2", text: "Turning results into a plan" },
      {
        type: "p",
        text: "Data on its own does not change a campaign. The value comes from translating it into decisions: which audience to prioritise, which message to lead with, which channels to fund and which spokespeople to use. A good research report ends with those recommendations, presented clearly enough to be acted on in a single meeting.",
      },
      {
        type: "p",
        text: "The takeaway: a poll before a campaign costs a fraction of the campaign itself, and it tells you where to spend the rest. It also gives you a baseline, so that afterwards you can show what the campaign achieved.",
      },
    ],
  },
]

/** Every post, newest first. */
export const postsByDate = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date)
)

const postsPerPage = 3

export const insightPages = Array.from(
  { length: Math.max(1, Math.ceil(postsByDate.length / postsPerPage)) },
  (_, index) => ({
    path: index === 0 ? "/insights" : `/insights/page/${index + 1}`,
    posts: postsByDate.slice(index * postsPerPage, (index + 1) * postsPerPage),
  })
)

export function getPost(slug: string): InsightPost | undefined {
  return postsByDate.find((post) => post.slug === slug)
}

/** "28 November 2026". UTC, so the prerendered HTML and the browser agree. */
export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`))
}

/** Copy for the Insights pages. TITLE Insights on media and communication in Uganda */
export const insightsCopy = {
  header: {
    eyebrow: "Insights",
    title: "Latest Insights",
    lead: "Short, practical articles from our team on media relations, research, reputation and digital work.",
  },
  listTitle: "Latest articles",
  cardLink: "Read the article",
  byline: "By",
  relatedService: "Related service",
  moreTitle: "More insights",
  ctaTitle: "Want to talk this through?",
} as const
