-- Content addition — run once in the Supabase SQL Editor, after the code
-- that ships public/images/projects/chatter/ is live (the row points at
-- those images). Adds Chatter, the warehouse voice agent, as a public project.
--
-- Everything below describes what is in the Chatter repository. No users,
-- research, metrics, or results are claimed, and the page says that the
-- warehouse data and action endpoints are samples. There is no "overview"
-- section on purpose: the page leads with the problem. Edit any of it
-- afterwards in /admin/projects.
--
-- Safe to run twice: an existing 'chatter' row is left untouched.

insert into projects (
  slug, title, company, role, type, year, summary, featured, visibility, impact,
  hero_image_url, hero_image_alt, screenshot_style, screenshots_heading,
  sections, screenshots, sort_order
)
select
  'chatter',
  'Chatter',
  'Chatter',
  'Product Designer & Builder',
  'AI Voice Agent',
  '2026',
  'Warehouse floor managers have to piece one decision together from stock forecasts, procedures, and tickets. Chatter lets them ask out loud, in the language they speak, and act on the answer.',
  false,
  'public',
  array[
    'One spoken question instead of separate lookups across stock forecasts, procedures, and floor tickets',
    'Understands Tamil, Hindi, and English, plus the Tanglish and Hinglish mixes people speak at work',
    'Shows the source behind an answer, and asks for a yes before anything is moved, ordered, or logged'
  ],
  '/images/projects/chatter/banner.webp',
  'Chatter warehouse voice agent — voice console and conversation shown on desktop and mobile',
  'laptop',
  'Application Screens',
  $json${
    "problem": {
      "heading": "The problem",
      "body": "A floor manager looks after stock, equipment, and deliveries across several hubs, and even a simple decision is spread over different places. Take one item from Chatter's sample data. Chennai has 85 cold packs left against a 7-day demand of 420, which is 1.4 days of cover. Fixing that means checking the forecast, finding out that Pune has 640 to spare, reading the transfer procedure to see if a move is allowed, and then raising it. That is a lot of screens for someone standing on a warehouse floor, and those screens expect typed English when the question in their head is \"Chennai la stock evlo irukku?\""
    },
    "journey": {
      "heading": "How Chatter solves it",
      "body": "The manager holds the orb and asks. Chatter looks up the forecast, the procedure, or the ticket, and answers in one to three sentences, in the same language. If the answer calls for action, the manager can ask for a stock transfer, a purchase order, or a ticket in the same conversation. Chatter reads the details back, waits for a yes, haan, or aamaa, and returns a reference number. Every confirmed action lands in an audit log."
    },
    "decisions": {
      "heading": "Design decisions",
      "body": "A correct number for the wrong warehouse is still a wrong answer, so Chatter never guesses the hub. If the manager doesn't name one, it asks, and offers Chennai, Delhi, and Pune as one-tap choices. Data answers name the hub and the item first, so a mix-up is easy to hear. Sources sit under the answer as chips that open the record. Nothing runs without a confirmation, because speech can be misheard."
    },
    "uiDesign": {
      "heading": "UI design",
      "body": "The orb is the main control, and its movement shows whether Chatter is listening, thinking, or speaking. The active hub, the item in focus, and the last action stay visible beside the conversation. On a phone, the navigation moves to the bottom of the screen, within reach of a thumb. Typing is always available for when the floor is too loud or the microphone is blocked."
    },
    "challenges": {
      "heading": "Challenges",
      "body": "Speech recognition can mistake Tamil for Hindi, which would make the agent reply in the wrong language. Managers can lock the reply language, and Chatter keeps to it whatever the transcript looks like. To check answers across languages, the app includes a 50-question benchmark: ten questions each in English, Tamil, Hindi, Tanglish, and Hinglish, including some it should decline because the data isn't there."
    },
    "takeaways": {
      "heading": "Where it stands",
      "body": "Chatter is a working prototype built with Google's Gemini Live API. It runs on sample data for three hubs, 20 items, 8 procedures, and 15 tickets, and its transfers and orders go to a built-in mock system. The settings include connection points for real inventory and ticketing systems."
    }
  }$json$::jsonb,
  $json$[
    { "src": "/images/projects/chatter/talk.webp", "caption": "Voice console, ready for a question" },
    { "src": "/images/projects/chatter/ask-which-hub.webp", "caption": "Asking which hub, then answering with its source" },
    { "src": "/images/projects/chatter/confirm-transfer.webp", "caption": "A stock transfer waiting for confirmation" },
    { "src": "/images/projects/chatter/audit-log.webp", "caption": "Audit log of executed actions" },
    { "src": "/images/projects/chatter/benchmark.webp", "caption": "50-question benchmark across five languages" }
  ]$json$::jsonb,
  coalesce(max(sort_order), -1) + 1
from projects
on conflict (slug) do nothing;
