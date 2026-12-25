// All the words on the site live here. Edit the text between the quotes.
// In prompts, [square brackets] mark the parts to fill in.

const LETTER = {
  hello: 'Merry Christmas, Mom and Dad.',
  text: [
    'You both already know your way around Claude a bit, so this isn\'t a class. It\'s something to keep open next to it as you use it more: prompts to borrow, ways to get better answers, and what to watch out for.',
    'I set it up around what you\'re each working on. Mom, that\'s your apps and your QuickBooks sessions. Dad, that\'s getting certified and finding your first clients. Pick your shop above, skip what you already know, and come back when you get stuck.'
  ],
  sign: 'Love, Nick'
};

const PAGES = [
  ['welcome', 'Welcome', ''],
  ['start', 'Start here', 'Learn'],
  ['prompting', 'How to ask', 'Learn'],
  ['safe', 'Stay safe', 'Learn'],
  ['path', 'My path', 'Build'],
  ['idea', 'Idea to business', 'Build'],
  ['tools', 'Power tools', 'Build'],
  ['week', '7-day plan', 'Keep handy'],
  ['library', 'Prompt library', 'Keep handy'],
  ['fix', 'When it goes wrong', 'Keep handy'],
  ['cheatsheet', 'Cheat sheet', 'Keep handy']
];

const START = [
  {
    id: 'st1', title: 'What Claude is',
    html: `<p>Claude is an AI assistant you talk to in normal sentences. It can write, explain, plan, search the web, read files and photos you give it, and make documents, spreadsheets and small apps.</p>
    <p>Think of a very fast new assistant on their first day. They are smart and willing, but they don't know you, your customers or your business until you tell them. They also sometimes say wrong things in a confident voice, so you stay the boss.</p>`
  },
  {
    id: 'st2', title: 'Get in and find your way around',
    html: `<ol>
      <li>On your computer, go to <a href="https://claude.ai" target="_blank" rel="noopener">claude.ai</a> and sign in. Use the same account in the Claude app on your phone.</li>
      <li>Type in the message box and press Enter. That is a chat.</li>
      <li>Use the + beside the message box to add a file or a photo.</li>
      <li>Start a new chat for each new topic. Claude does better when one chat is about one thing.</li>
    </ol>
    <p><b>Free or paid?</b> Click your name at the bottom left to see your plan. Free is enough for almost everything on this site. Paid mainly gives you more use before you hit a limit, plus extras. Compare them on the <a href="https://claude.com/pricing" target="_blank" rel="noopener">pricing page</a> before you upgrade.</p>`
  },
  {
    id: 'st3', title: 'Let Claude interview you',
    html: `<p>Copy this, paste it into a new chat, and answer what Claude asks. Don't worry about spelling or getting it perfect.</p>`,
    prompt: {
      sonya: `I'm Sonya. I teach small business owners how to use QuickBooks, and I've been building my own apps and websites. I've used Claude a little and want to get more out of it.\n\nAsk me 5 questions, one at a time, about what I want to build and where I get stuck. Then tell me the 3 most useful things you could help me with this week, in plain English.`,
      arnold: `I'm Arnold. I'm about to start studying for my personal trainer certification, and I want to train adults. I've used Claude a little and want to get more out of it.\n\nAsk me 5 questions, one at a time, about who I want to train and what I'm unsure about. Then tell me the 3 most useful things you could help me with this week, in plain English.`
    },
    after: `<p>When the answer comes back, reply to it. Say "make that shorter", "I don't understand the second one", or "no, that's not what I meant". The back-and-forth is where the good results come from.</p>`
  },
  {
    id: 'st4', title: 'Practice: when can you trust it?',
    html: `<p>Seven quick ones. For each, decide if you would use Claude's answer as it is, or check it first.</p>`,
    game: 'trust'
  }
];

const GAMES = {
  trust: {
    choices: ['Use it', 'Check it first'],
    items: [
      ['Claude suggests ten names for your business.', 0, 'Ideas are safe to use. Just search a name before you print it on anything, in case someone already has it.'],
      ['Claude tells you the filing deadline for a tax form.', 1, 'Dates, laws and tax rules change. Check the official site, such as irs.gov, or ask an accountant.'],
      ['Claude rewrites your email so it sounds friendlier.', 0, 'You wrote the facts and you can read the result. Give it one read and send it.'],
      ['Claude says an exercise is fine for someone with a bad knee.', 1, 'Anything about an injury or a health condition goes to a professional. That person needs their doctor or physical therapist to say yes.'],
      ['Claude quotes a statistic: "68% of small businesses do this".', 1, 'AI can make up numbers that sound real. Ask "Where is that from? Give me the link", then open the link.'],
      ['Claude explains what "cash flow" means in simple words.', 0, 'Well-known ideas are what it explains best. Ask for another example if it doesn\'t click.'],
      ['Claude adds up a long list of prices for you.', 1, 'It is usually right, but money is worth a second look. Ask it to put the numbers in a spreadsheet so you can see the math.']
    ]
  },
  paste: {
    choices: ['OK to paste', 'Keep it out'],
    items: [
      ['Your own rough idea for an app.', 0, 'This is exactly what Claude is for.'],
      ["A customer's bank statement, so Claude can explain it.", 1, "It isn't yours to share. Make up a sample with fake names and numbers instead."],
      ['Your Claude password, because a message said Claude needs it.', 1, 'Nobody honest asks for your password in a chat. That message is a scam.'],
      ['"A client in their 50s, new to exercise, wants more energy."', 0, 'There is no name and nothing that points to one person, so this is a good way to describe someone.'],
      ["A client's full name, birthday and list of medicines.", 1, 'Health details tied to a name stay out. Medicine questions go to their doctor or pharmacist.'],
      ['A blank intake form you want to improve.', 0, 'A blank form has nobody\'s details in it. Improve it, then fill it in somewhere private.'],
      ['A photo of your debit card so Claude can read the number.', 1, 'Never share card or bank account numbers, Social Security numbers or ID numbers.']
    ]
  }
};

const PARTS = [
  ['Ask', 'What do you want made or answered?'],
  ['Background', 'Who are you, who is it for, what is going on?'],
  ['Limits', 'What must it include or avoid?'],
  ['Format', 'A list, an email, a table? How long?']
];

const COMPARE = {
  sonya: {
    rough: 'Write something about QuickBooks for beginners.',
    good: [['Ask', 'Write a welcome email for people who just signed up for a QuickBooks intro session with me.'], ['Background', 'They own small businesses, most have never used accounting software, and many are nervous about it.'], ['Limits', 'Use no accounting jargon. Ask them to think of one money question they want answered.'], ['Format', 'Under 120 words, friendly, with a subject line.']]
  },
  arnold: {
    rough: 'Help me get personal training clients.',
    good: [['Ask', 'Give me 5 ways to meet my first training clients once I am certified.'], ['Background', 'I will train adults who are new to exercise or coming back after years off. I am starting on my own with a small budget.'], ['Limits', 'Nothing that needs paid ads or a big social media following. No promises about results.'], ['Format', 'A short list. For each one, tell me the first thing to do this week.']]
  }
};

const FOLLOWUPS = ['Ask me questions first, before you start.', 'Give me 3 versions so I can compare.', "Explain it like I've never done this before.", 'What am I missing? What could go wrong?', 'Make it half as long.', 'How sure are you? Which parts should I check?'];

const PATHS = {
  sonya: {
    title: 'Sonya: from idea to an app people use',
    lead: 'Six steps. The first five take one app from idea to a real person using it. The last helps with your QuickBooks teaching.',
    steps: [
      { t: 'Pick one small app', p: '<p>Most apps never get finished because they try to do ten things. Choose one person and one job. "Helps a new business owner see if they are ready for QuickBooks" is a good size. "Runs your whole business" is not.</p>',
        prompt: `I want to build one small, useful web app. My ideas are: [list your ideas].\n\nThe people I know best are small business owners who are new to bookkeeping. For each idea, tell me who would use it, the one job it does, and how hard it is for a beginner to build. Then recommend one, and tell me honestly if any idea is weak.` },
      { t: 'Plan it on one page before you build', p: '<p>Ten minutes of planning saves hours of redoing. Keep this plan and paste it in whenever you start a new chat about the app.</p>',
        prompt: `Help me plan this app before we build anything: [describe the app in a sentence or two].\n\nAsk me up to 6 questions first. Then write a one-page plan with: who it's for, the one job it does, each screen and what's on it, what happens when someone makes a mistake, and what we are leaving out of version one.` },
      { t: 'Build version one', p: '<p>Claude can build a working app right in the chat. You will see it beside the conversation and can click around in it. These are called artifacts.</p><p>Change one thing at a time. "Make the button bigger" works better than a list of twelve changes.</p>',
        prompt: `Build version one of this app as an interactive artifact I can click and try. Here is the plan:\n\n[paste your one-page plan]\n\nMake the text large and easy to read, make it work on a phone, and use made-up sample data. After you build it, tell me what to test first.`,
        end: '<div class="note"><p><b>Keep version one simple.</b> Leave out logins, payments and storing customer information. Those need extra security, so get an experienced person to check that part first.</p></div>' },
      { t: 'Try to break it', p: '<p>Test it the way a confused customer would.</p><ul><li>Leave boxes empty and press the button.</li><li>Type words where it wants a number.</li><li>Open it on your phone.</li><li>Do the math by hand once and compare.</li><li>Ask someone to use it while you stay quiet and watch.</li></ul>',
        prompt: `Act like a first-time user who is in a hurry and not good with computers. Go through this app and list everything that would confuse you or break. Put the worst problems first. Don't fix anything until I pick which ones.` },
      { t: 'Show it to one real person', p: '<p>Open the app, click <b>Share</b>, change who can open it to <b>Anyone with the link</b>, and copy the link. On the Free plan you can share documents, slides and sheets this way, but sharing an app by public link needs a paid plan.</p><p>Then ask that person what they would use it for. If they shrug, that is useful. Change it before you add more.</p>',
        prompt: `I'm about to show my app to a small business owner for the first time. The app does this: [one sentence].\n\nWrite me 5 short questions to ask after they try it. I want the truth, so don't write questions that push them to be nice.` },
      { t: 'Save time on your QuickBooks sessions', p: '<p>Claude is good at the work around a session: preparing, explaining and following up.</p><div class="note"><p><b>Check two things at work first.</b> Ask what your employer allows with AI tools, and whether they have rules about side businesses. Either way, never paste real customer names, numbers or files. Use made-up examples.</p></div>',
        prompt: `I teach small business owners the basics of QuickBooks and do a first assessment of how they could use it.\n\nCreate a friendly 10-question assessment for a [type of business, like a bakery]. For each question, add a note for me: what the answer tells me, and which part of QuickBooks to show them. Use no accounting jargon in the questions. Mark anything about QuickBooks features that I should double-check.` }
    ]
  },
  arnold: {
    title: 'Arnold: from getting certified to your first clients',
    lead: 'Seven steps. Start the first four now. Get the last three ready while you study, and use them once you are certified.',
    steps: [
      { t: 'Choose your certification', p: `<p>Look for one that is <b>NCCA accredited</b>. Many gyms want that, and insurers often do too. NASM, ACE and NSCA are well-known ones. You will usually need a high school diploma or GED and a current CPR/AED certificate.</p><p>Texas and other states don't license personal trainers, but certification, CPR/AED and liability insurance are what gyms and clients look for. <a href="https://www.nasm.org/resource-center/blog/certification/do-you-need-a-license-to-be-a-personal-trainer-state-by-state-rules" target="_blank" rel="noopener">NASM explains the rules here</a>.</p>`,
        prompt: `I want to become a certified personal trainer and work with adults. Search the web and compare NASM, ACE and NSCA certifications.\n\nShow me a table with: current cost, what's included, exam format, how long people usually study, and renewal rules. Link the official page for each one. Then ask me 3 questions and recommend one.`,
        end: '<p>Prices change and there are often sales, so check the official page before you pay.</p>' },
      { t: 'Study with Claude', p: '<p>Use your official course as the source, and use Claude to practice. It can quiz you, explain a page in plain words, and keep going over what you miss. On your phone, tap the sound wave by the message box to talk out loud.</p>',
        prompt: `I'm studying for my [name of certification] exam. Quiz me on [chapter or topic, like the muscles of the shoulder].\n\nAsk one question at a time. After each answer, tell me if I'm right and explain it simply. Go back to the ones I miss. At the end, list what I should review in my textbook.`,
        end: '<p>If Claude and your textbook disagree, go with the textbook. That is what the exam uses.</p>' },
      { t: 'Decide who you want to train', p: '<p>"Adults" is a big group. The trainer who says "I help people over 50 feel strong again" is easier to remember and recommend than the one who trains everybody.</p>',
        prompt: `I'm going to be a personal trainer for adults. Here's a bit about me: [your age, your own fitness story, who you get along with, where you live].\n\nSuggest 4 specific groups I could focus on. For each, tell me what they want, what worries them about hiring a trainer, and where I'd meet them near me. Then tell me which one fits me best and why.` },
      { t: 'Set your packages and prices', p: '<p>Keep it to two or three choices. Look up what trainers near you charge before you pick a number, then test it in the <a href="#idea">Idea to business</a> page.</p>',
        prompt: `Help me plan simple personal training packages. I'll train [who] in [my city], [in person / online / both].\n\nSearch for what independent trainers charge in my area and link your sources. Then suggest 3 packages with what's included and a price range. Remind me of costs beginners forget, like insurance, travel and unpaid time.` },
      { t: 'Prepare your client intake', p: '<p>Before anyone trains with you, find out about their health, injuries and goals. Your course will teach you a screening form. A widely used one is the <a href="https://eparmedx.com" target="_blank" rel="noopener">PAR-Q+</a>.</p><div class="note stop"><p><b>Send them to a doctor first</b> if they have chest pain, dizziness, a heart condition, a recent surgery, a new injury, or if their screening form says to. Claude can\'t clear someone to exercise.</p></div>',
        prompt: `I'm studying to be a personal trainer. Draft a friendly intake conversation for a new adult client: goals, past exercise, daily routine, what they enjoy, and what has made them quit before.\n\nKeep health screening separate and remind me to use the official form from my certification. Add a short list of answers that mean I should send them to their doctor before we start.` },
      { t: 'Draft programs, then check every line', p: '<p>Claude can give you a first draft fast. You are the trainer, so you decide what stays. Do this for paying clients only once you are certified and insured. Until then, use made-up clients for practice.</p>',
        prompt: `I'm practicing program design for my certification. Create a 4-week beginner plan for this made-up client: [age range, goal, days per week, equipment].\n\nFor each exercise include sets, reps, one form cue, an easier version, and why you chose it. Then list anything in this plan a certified trainer should question.`,
        end: '<p>Describe clients without their names: "mid-50s, new to exercise, wants to get up the stairs easily".</p>' },
      { t: 'Find your first five clients', p: '<p>They will probably come from people you already know. Make the list before you spend anything on ads.</p>',
        prompt: `I'm a newly certified personal trainer for [who]. Write a short, natural message I can text to people I know. Say what I do, who it's good for, and offer a free 20-minute chat.\n\nNo pressure, no hype, no promises about weight loss or results. Give me 3 versions that sound like a real person.` }
    ]
  }
};

const IDEA = [
  { t: 'Who it helps', intro: 'A business starts with a person who has a problem. Write it the way you would say it out loud.',
    fields: [['idea', 'What is your idea?', 'One or two sentences is enough.', 1], ['who', 'Who is it for?', 'Be specific. "New bakery owners" beats "businesses".'], ['problem', 'What problem do they have?', 'What is annoying, expensive or confusing for them?', 1]],
    prompt: d => `I have a small business idea and I want honest feedback.\n\nMy idea: ${d.idea}\nWho it's for: ${d.who}\nTheir problem: ${d.problem}\n\nIs the problem real and specific enough? Describe this customer's week and when the problem shows up. Tell me the weakest part of the idea and one way to make it sharper.` },
  { t: 'Will they pay?', intro: 'Find this out before you build anything. Talk to three real people. Ask what they do now, and listen more than you talk.',
    fields: [['now', 'What do they do about it today?', 'Pay someone, use a free tool, ask a friend, put up with it?', 1], ['ask', 'Which three people could you ask?', 'First names only. Pick people who fit, not just people who love you.']],
    prompt: d => `My business idea: ${d.idea}\nFor: ${d.who}\nWhat they do today instead: ${d.now}\n\nSearch for businesses already doing something like this and what they charge, with links. Then write 6 questions I can ask real people to find out if they'd pay. Avoid questions that make people say yes just to be polite.` },
  { t: 'Your offer', intro: 'Say exactly what someone gets. If a stranger can repeat it back to you, it is clear enough.',
    fields: [['name', 'What will you call it?', 'A plain name is fine for now.'], ['gets', 'What does the customer get?', 'List what is included.', 1], ['why', 'Why you?', 'What do you know or do that others don\'t?', 1]],
    prompt: d => `Help me make this offer clear.\n\nName: ${d.name}\nFor: ${d.who}\nProblem it solves: ${d.problem}\nWhat they get: ${d.gets}\nWhy me: ${d.why}\n\nWrite it as one sentence, then as a short paragraph for a web page. Use everyday words. Don't promise results I can't guarantee. Then tell me what a doubtful customer would ask.` },
  { t: 'The numbers', intro: 'Rough numbers are fine. Change them and watch what happens.', money: true,
    fields: [['price', 'Price for one sale ($)', '', 'n'], ['sales', 'Sales in a month', '', 'n'], ['each', 'Cost for each sale ($)', 'Supplies, fees, travel', 'n'], ['fixed', 'Monthly costs ($)', 'Insurance, tools, website', 'n']],
    prompt: (d, m) => `Check the numbers for my business: ${d.name}, for ${d.who}.\n\nPrice per sale: $${d.price}\nSales per month: ${d.sales}\nCost per sale: $${d.each}\nFixed costs per month: $${d.fixed}\nMy estimate before taxes: ${m}\n\nWhich costs am I forgetting? What happens if I sell half as much? Put it in a simple spreadsheet I can change. Then list what I should ask an accountant about, including taxes and registering the business.` },
  { t: 'A simple launch', intro: 'Your first launch can be one page, one message and one way to pay. It doesn\'t need a logo.',
    fields: [['where', 'Where do these people already spend time?', 'A Facebook group, a gym, a church, a business meetup?', 1], ['date', 'When will you open for the first customer?', 'Pick a real date.']],
    prompt: d => `Plan a very simple launch for ${d.name}.\n\nWhat it is: ${d.gets}\nFor: ${d.who}\nWhere they spend time: ${d.where}\nI want to open by: ${d.date}\n\nI'm one person with a small budget. Give me a week-by-week checklist with no more than 3 tasks a week. Mark what I can skip until I have 10 customers. Tell me which permits, insurance or rules to look up where I live.` },
  { t: 'First ten customers', intro: 'You find the first ten one at a time, by asking. This is the uncomfortable step, and it is the one that makes it a business.',
    fields: [['ten', 'Who could you contact this week?', 'First names only, one per line.', 1], ['say', 'What would you say to them?', 'Your own rough words.', 1]],
    prompt: d => `Help me get my first 10 customers for ${d.name}, which is for ${d.who}.\n\nThis is what I'd say in my own words: ${d.say}\n\nClean it up into a short text message and a short email, but keep it sounding like me. Give me one polite follow-up for people who don't answer. Then tell me what to ask each customer afterward so I can improve.` }
];

const EXAMPLES = {
  sonya: { idea: 'A short online check that shows new business owners if their bookkeeping is ready for software, and what to fix first.', who: 'People in their first year of running a small service business', problem: 'They have receipts everywhere, feel behind, and don\'t know where to start.', now: 'They put it off until tax time or pay someone to clean it up.', ask: 'Three business owners I know outside of work', name: 'Books Ready Check', gets: 'A 10-question check\nA simple to-do list\nA 45-minute call to go through it', why: 'I explain money software to beginners every week.', price: 60, sales: 8, each: 5, fixed: 40, where: 'Local small business groups online and meetups', date: 'March 1', ten: '', say: 'I made something to help new owners get their books in order. Want to try it and tell me what you think?' },
  arnold: { idea: 'Friendly strength training for adults who haven\'t exercised in years.', who: 'Adults over 50 who are nervous about the gym', problem: 'They want to feel stronger but worry about getting hurt or looking silly.', now: 'They walk sometimes, watch videos, or do nothing.', ask: 'Three friends who keep saying they should start', name: 'Strong Again', gets: 'A first chat about goals\nTwo sessions a week\nA simple plan for home', why: 'I\'m close to their age and I\'m patient.', price: 45, sales: 24, each: 6, fixed: 120, where: 'Church, the neighborhood park, community centers', date: 'One month after I\'m certified', ten: '', say: 'I\'m training people who are getting back into exercise. Want to talk for 20 minutes and see if it fits?' }
};

const KINDS = [
  ['Projects', 'A folder with a memory', 'Put your notes and files in once, and every chat inside starts with them. The Free plan allows up to 5.', 'Use it when you keep explaining the same thing.'],
  ['Connectors', 'A door to your other apps', 'They let Claude look in things like Gmail, Google Calendar or Google Drive, and sometimes make changes there. You sign in and choose what to allow.', 'Use it when you keep copying things from another app.'],
  ['Skills', 'Saved instructions', 'They teach Claude to do a job the same way every time, like formatting your session notes.', 'Use it when you repeat the same task every week.'],
  ['Plugins', 'A ready-made kit', 'One add-on that can bundle skills and connectors for one kind of work.', 'Use it when someone has already built what you need.']
];

const SETUPS = {
  sonya: [
    ['A project called "My app"', 'Add your one-page plan and a few notes about who it is for. Build in there from now on.'],
    ['Google Drive or Gmail, if you use them', 'Useful for finding your notes and drafting follow-ups. Connect your own account, not a work one, unless your employer says yes.'],
    ['Intuit QuickBooks plugin, only for your own books', 'It works in the US with QuickBooks Online, on the web and in the desktop app. It can change real records, so set its tools to "Always ask" and never connect a customer\'s company.']
  ],
  arnold: [
    ['A project called "Certification"', 'Add your study schedule and your own notes. Do all your quizzing in there so it stays in one place.'],
    ['Google Calendar, if you use it', 'Ask Claude to fit study time around your week. Later, use it to plan client sessions.'],
    ['A second project called "Training business"', 'Keep your packages, messages and blank forms here. Leave out client names and health details.']
  ]
};

const SAFE_NEVER = ['Passwords, PINs or the codes texted to your phone', 'Social Security, card, bank account or ID numbers', "Customers' or clients' names together with their money or health details", 'Anything your employer has told you to keep private'];

const SAFE_RULES = [
  ['It can be wrong and sound sure', 'Check anything about money, health, law, dates or statistics. Ask "Where is that from?" and open the link.'],
  ['You approve, Claude drafts', 'Read it before it goes to a real person. If Claude asks to send, buy, delete or change something, read what it says before you allow it.'],
  ['Scammers use AI too', 'A voice or video that sounds like family can be faked. If someone calls in a panic asking for money, hang up and call that person on the number you already have. Pick a family code word now.'],
  ['Go to the real address', 'Type claude.ai yourself. Don\'t use links in ads or surprise emails, and don\'t install "Claude" from an unknown site.'],
  ['Files and websites can carry tricks', 'A document or web page can contain hidden instructions meant for an AI. If Claude suddenly wants to do something you didn\'t ask for, say no.'],
  ['Know when to call a person', 'Use an accountant for taxes, a lawyer for contracts, and a doctor for health. Claude can help you write the questions to bring.']
];

const SAFE_SETUP = [
  ['sf1', 'Look at your privacy settings. In Claude, go to Settings, then Privacy. If you don\'t want your chats used to train AI models, turn off "Help improve our AI models".'],
  ['sf2', 'Turn on two-step verification in Settings, then Account, if it is offered. It texts you a code when you sign in.'],
  ['sf3', 'Agree on a family code word with Nick for emergency calls.'],
  ['sf4', 'Use a password for Claude and email that you don\'t use anywhere else.']
];

const WEEK = {
  sonya: [['Let Claude interview you', 'Tell it what you are working on and see what it suggests.', 'start'], ['Learn to ask', 'Build one prompt with the four parts.', 'prompting'], ['Set up safely', 'Do the practice round and the four settings.', 'safe'], ['Pick your app', 'Finish step 1 of your path and choose one idea.', 'path'], ['Plan it', 'Write your one-page plan. Save it in a project.', 'path'], ['Build version one', 'Let Claude build it. Change three things.', 'path'], ['Test the business', 'Fill in the first two steps for your app idea.', 'idea']],
  arnold: [['Let Claude interview you', 'Tell it what you are working on and see what it suggests.', 'start'], ['Learn to ask', 'Build one prompt with the four parts.', 'prompting'], ['Set up safely', 'Do the practice round and the four settings.', 'safe'], ['Compare certifications', 'Finish step 1 of your path.', 'path'], ['Make a study project', 'Set up your Certification project and do one quiz.', 'tools'], ['Decide who you train', 'Finish step 3 of your path.', 'path'], ['Test the business', 'Fill in the first two steps for your training idea.', 'idea']]
};

const LIBRARY = [
  ['Explain my own app to me', 'sonya', `Explain how this app works as if I'm smart but not a programmer. What are the main parts, and which part would I change to [what you want to change]?`],
  ['Fix an error', 'sonya', `My app isn't working. What I did: [steps]. What I expected: [what should happen]. What happened instead: [what you saw, or paste the error].\n\nExplain the likely cause in plain English, then fix only that. Don't change anything else.`],
  ['Plan a small website', 'sonya', `Plan a simple website for [business]. The visitor is [who] and I want them to [call, book, sign up].\n\nTell me which pages I need, what goes at the top of the home page, and write the words for it. Keep it to 3 pages or fewer.`],
  ['Turn a hard topic into a lesson', 'sonya', `Explain [bookkeeping topic, like reconciling] to a small business owner who has never done it. Use one everyday comparison and one example with made-up numbers. End with 3 quick questions to check they understood.`],
  ['Follow up after a session', 'sonya', `Write a short follow-up email after an intro session. We covered: [topics]. Their next steps are: [steps]. Friendly, clear, under 150 words. No real customer details are included here, so leave a blank for the name.`],
  ['Make a study schedule', 'arnold', `My certification exam is on [date]. I can study [days and hours]. The chapters are: [paste the list].\n\nMake a weekly schedule with review days and practice tests. Leave some room for weeks that go badly.`],
  ['Explain it simply', 'arnold', `Explain [exercise science topic] in plain words, then show how it matters when I'm training a real person. Give me a way to remember it for the exam.`],
  ['Practice a client conversation', 'arnold', `Play a new client who is 58, hasn't exercised in years and is nervous. I'll be the trainer. Stay in character and answer one message at a time. When I say "stop", tell me what I did well and what I should have asked.`],
  ['Weekly check-in message', 'arnold', `Write a short weekly check-in text for a training client. Ask about energy, soreness and what got in the way. Encouraging, not cheesy. Give me 4 versions so I don't repeat myself.`],
  ['Post for my neighborhood group', 'arnold', `Write a post for a local community group introducing me as a certified personal trainer for [who]. Mention [one true thing about you]. No hype and no promises about results. Under 100 words.`],
  ['Tell me what is wrong with my idea', 'business', `Here is my business idea: [idea]. Argue against it. Give me the 5 most likely reasons it fails, starting with the biggest. Then tell me the cheapest way to test the biggest one this week.`],
  ['Look at the competition', 'business', `Search for people or companies offering [what you sell] in [area or online]. Make a table with what they offer, their price and a link. Then tell me what customers complain about and where there's room for me.`],
  ['Write my "about me"', 'business', `Interview me, one question at a time, for the About section of my business. After 6 questions, write it in under 120 words. Use my own words where you can. Don't invent anything I didn't say.`],
  ['Answer an unhappy customer', 'business', `A customer wrote this: [paste it without their name]. What happened from my side: [your side].\n\nWrite a calm, fair reply that says what I'll do next. Don't admit to something that isn't true.`],
  ['What should I ask the accountant?', 'business', `I'm starting [business] in [state]. List the questions I should ask an accountant and the ones for a lawyer, in order of importance. Explain why each matters in one line. Link the official pages where I can read more.`],
  ['Plan my week', 'business', `I have [hours] this week for my business. My list is: [tasks]. Pick the 3 that bring me closer to a paying customer, put them on specific days, and tell me what to ignore for now.`],
  ['Understand a letter or bill', 'everyday', `I'm attaching a letter. Tell me in plain English what it says, what I have to do and by when. Quote the line that shows the deadline. Tell me if anything looks like a scam.`],
  ['Compare before I buy', 'everyday', `I want to buy [item] for [use], under [budget]. Search for current options, compare 3 with links, and recommend one. Tell me what people don't like about it.`],
  ['Get my computer to behave', 'everyday', `I'm on a [Mac or Windows] computer and [what's happening]. Give me one step at a time and wait for me to say it worked before the next one.`]
];

const FIX = [
  ['The answer is too general', 'Claude didn\'t have enough background.', `That's too general. Ask me 3 questions about my situation, then try again.`],
  ['It is too long or too complicated', 'Ask for the size you want.', `Give me the short version in 5 sentences, with no jargon.`],
  ['I think that fact is wrong', 'It might be. Ask for a source, then open it yourself.', `I'm not sure that's right. Search for it, show me the official source, and tell me what you got wrong if it was wrong.`],
  ['It misunderstood what I want', 'Correct it once. If it keeps going the wrong way, start a new chat with a better first message.', `That's not what I meant. I want [what you want], not [what it did]. Tell me what you think I'm asking before you start.`],
  ['It has started mixing things up', 'Very long chats get muddled. Move to a new one and take a summary with you.', `Summarize what we've decided and what's left to do, so I can paste it into a new chat.`],
  ['It changed something in my app I liked', 'Tell it exactly what to put back.', `Put [the part] back the way it was. From now on, change only what I ask for and tell me what you changed.`],
  ['It doesn\'t sound like me', 'Give it something you wrote.', `This doesn't sound like me. Here is something I wrote: [paste a message or email]. Rewrite it to match.`],
  ['It says I\'ve hit a limit', 'Every plan has a usage limit, and it resets. The message tells you when. Wait, or do another step on this site in the meantime.', '']
];
