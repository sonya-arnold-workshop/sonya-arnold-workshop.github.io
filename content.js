// All the words on the site live here. Edit the text between the quotes.
// In prompts, [square brackets] mark the parts to fill in.

const LETTER = {
  hello: 'Merry Christmas, Mom and Dad.',
  text: [
    'You both already know your way around Claude a bit, so this isn\'t a class. It\'s something to keep open next to it as you use it more: prompts to borrow, ways to get better work out of it, and what to watch out for.',
    'I set it up around what you\'re each working on. Mom, that\'s your apps and your QuickBooks sessions. Dad, that\'s getting certified and finding your first clients. Open your door and grab whatever looks useful. There\'s no order to it, and there are a few games in there too.'
  ],
  sign: 'Love, Nick'
};

const PAGES = [
  ['welcome', 'Welcome', ''],
  ['path', 'My shop', ''],
  ['workshops', 'Workshops', ''],
  ['spinner', 'Idea spinner', 'Play'],
  ['practice', 'Tricky customer', 'Play'],
  ['challenge', '10-minute challenges', 'Play'],
  ['idea', 'Idea to business', 'Work'],
  ['library', 'Prompt library', 'Work'],
  ['prompting', 'Better answers', 'Get more from Claude'],
  ['tools', 'Power tools', 'Get more from Claude'],
  ['safe', 'Stay safe', 'Get more from Claude'],
  ['fix', 'When it goes wrong', 'Keep handy'],
  ['cheatsheet', 'Cheat sheet', 'Keep handy']
];

// What sits on each shelf. Every shelf holds exactly six boxes so they line up.
// ['path', n] is a topic from PATHS, ['move', n] from MOVES, ['lib', 'title'] from LIBRARY,
// ['work', n] is a workshop from WORKSHOPS. ['page', name, title, description] links to a page. The last word is the icon.
const CLAUDE_SHELVES = [
  ['Make it real', [['work', 0, 'key'], ['work', 1, 'photo'], ['work', 2, 'mic'], ['work', 3, 'speaker'], ['work', 4, 'film'], ['work', 5, 'rocket']]],
  ['Better results', [['talk', 'chat'], ['move', 0, 'copy'], ['move', 4, 'bulb'], ['move', 5, 'file'], ['move', 1, 'list'], ['move', 2, 'eye']]],
  ['Set Claude up right', [['page', 'prompting', 'Build a strong prompt', 'Fill in the blanks', 'pen'], ['page', 'tools', 'Projects, connectors, plugins', 'What to set up', 'plug'], ['move', 6, 'id'], ['move', 3, 'star'], ['move', 7, 'spin'], ['page', 'safe', 'Stay safe', 'With two quick games', 'shield']]]
];
const SHELVES = {
  sonya: [
    ['Build an app', [['path', 0, 'target'], ['path', 1, 'map'], ['path', 2, 'window'], ['path', 3, 'bolt'], ['path', 4, 'person'], ['lib', 'Fix an error', 'wrench']]],
    ['QuickBooks sessions', [['page', 'practice', 'Handle a nervous customer', 'Play it out', 'chat'], ['path', 5, 'clock'], ['lib', 'Turn a hard topic into a lesson', 'book'], ['lib', 'Follow up after a session', 'mail'], ['lib', 'Build a mini course', 'cap'], ['lib', 'Explain a report in plain words', 'chart']]],
    ['Start a business', [['page', 'spinner', 'Spin up an idea', 'Three reels, one button', 'spin'], ['page', 'idea', 'Turn an idea into a plan', 'With a profit calculator', 'calc'], ['lib', 'Tell me what is wrong with my idea', 'help'], ['lib', 'Look at the competition', 'search'], ['lib', 'Plan a small website', 'globe'], ['lib', 'What should I ask the accountant?', 'clip']]],
    ...CLAUDE_SHELVES
  ],
  arnold: [
    ['Get certified', [['path', 0, 'target'], ['path', 1, 'cap'], ['lib', 'Make a study schedule', 'cal'], ['lib', 'Explain it simply', 'book'], ['lib', 'Turn my notes into flashcards', 'copy'], ['lib', 'Give me a mock exam', 'clip']]],
    ['Work with clients', [['page', 'practice', 'Handle a tricky first client', 'Play it out', 'chat'], ['path', 2, 'person'], ['path', 4, 'file'], ['path', 5, 'gym'], ['lib', 'Practice a client conversation', 'mic'], ['lib', 'Weekly check-in message', 'mail']]],
    ['Start the business', [['page', 'spinner', 'Spin up an idea', 'Three reels, one button', 'spin'], ['path', 3, 'tag'], ['path', 6, 'star'], ['page', 'idea', 'Turn an idea into a plan', 'With a profit calculator', 'calc'], ['lib', 'Post for my neighborhood group', 'horn'], ['lib', 'Tell me what is wrong with my idea', 'help']]],
    ...CLAUDE_SHELVES
  ]
};

const ICONS = {
  key: 'M8 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12h9v3.500M17 12v3', photo: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.500 9h.01', speaker: 'M4 9.500v5h3.500L13 19V5L7.500 9.500zM16 9c1.500 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11', film: 'M3 5h18v14H3zM10 9l5 3-5 3z', rocket: 'M12 3c4 2 5 6 5 10l-2 3H9l-2-3c0-4 1-8 5-10zM7 12l-3 4 4 .5M17 12l3 4-4 .5M12 9h.01M10 19l2 2 2-2',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12h.01', map: 'M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14', window: 'M3 4h18v16H3zM3 9h18M6 6.500h.01M9 6.500h.01', bolt: 'M13 2 5 13h6l-1 9 8-12h-6z', person: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c1-5 4-6 8-6s7 1 8 6', wrench: 'M15 4a5 5 0 0 0-6 6.500L3.500 16 8 20.500l5.500-5.500A5 5 0 0 0 20 9l-3.500 2.500-4-4z',
  chat: 'M4 5h16v11H11l-5 4v-4H4z', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.500 2', book: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14', mail: 'M3 5h18v14H3zM3 7l9 6 9-6', cap: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0M22 9v6', chart: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-6',
  spin: 'M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500', calc: 'M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01', help: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.500 9.500a2.500 2.500 0 1 1 3.700 2.200c-.8.500-1.200.9-1.200 1.800M12 17h.01', search: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 21 21', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18', clip: 'M5 4h14v17H5zM9 4V2.500h6V4M9 11h6M9 15h6',
  mic: 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3', copy: 'M8 8h12v12H8zM16 8V4H4v12h4', bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500.6 1.100.6 2.100h5.800c0-1 0-1.600.6-2.100A6 6 0 0 0 12 3z', file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', list: 'M5 6h.01M9 6h11M5 12h.01M9 12h11M5 18h.01M9 18h11', eye: 'M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  pen: 'M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4', plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4', id: 'M3 5h18v14H3zM9 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5.500 16.500c.5-2.500 6.500-2.500 7 0M15 10h3M15 14h3', star: 'M12 3l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300 7.600 14 3 9.600l6.300-.8z', shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z M8.500 12l2.500 2.500 4.500-5', cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4', gym: 'M8 12h8M4 9v6M7 6v12M17 6v12M20 9v6', tag: 'M3 4h8l10 10-7 7L3 11zM7.500 8h.01', horn: 'M4 10v4h3l8 5V5L7 10zM18 9c1.500 1.500 1.500 4.500 0 6'
};

const VIDEOS = {
  tour: ['The one-minute tour', 'Dibs shows you around.'],
  ask: ['Better answers', 'Four things to tell Claude, and what to do with the first draft.'],
  tools: ['Projects, connectors, skills and plugins', 'What each one is for, in plain words.'],
  safe: ['What stays out of the chat', 'What to keep private and what to double-check.'],
  plan: ['From a spin to a plan', 'How the spinner and the planner work together.']
};


// Hands-on workshops. "how" says how this very site did it.
const SITES = [
  ['Pixabay', 'https://pixabay.com', 'Photos, video, music and sound effects', 'Free, and you don\'t have to give credit. Don\'t resell a file as it is.'],
  ['Pexels', 'https://www.pexels.com', 'Photos and video', 'Free, and you don\'t have to give credit. Don\'t suggest the people in them endorse you.'],
  ['Unsplash', 'https://unsplash.com', 'Photos', 'Free to use, business included. Credit is appreciated.'],
  ['Freesound', 'https://freesound.org', 'Sound effects', 'Check each sound. CC0 is free to use, Attribution needs credit, and Noncommercial is off limits for a business. You need a free account.'],
  ['Wikimedia Commons', 'https://commons.wikimedia.org', 'Photos, maps, diagrams and history', 'Every file has its own license. Read it on the file\'s page.']
];
const WORKSHOPS = [
  { title: 'Give Claude approved sites', icon: 'key', tag: 'Do this one first', extra: 'sites',
    html: `<p>When Claude builds a file or an app, it can only download from websites you allow. That's why it sometimes says it can't get a photo. You fix it once, in settings.</p>
    <ol><li>On your computer, open <b>Settings</b>, then <b>Capabilities</b>.</li><li>Turn on <b>Use the internet while making files</b>.</li><li>Next to <b>Allowed websites</b>, click <b>Manage</b>.</li><li>Pick <b>Standard download sites only</b>. That covers GitHub and the usual places code comes from.</li><li>Under <b>Add a website</b>, add the sites you trust, one at a time.</li><li>Start a new chat and try it.</li></ol>
    <p>The Free plan has the internet switch but no list of allowed websites. On Free, download the file yourself and attach it to the chat. That works every time.</p>
    <div class="note"><p><b>Keep the list short.</b> "Any website" is easier, but a small list means a sneaky web page can't talk Claude into sending your files somewhere strange.</p></div>`,
    prompts: [['Find out what to add', `I want you to use photos and sounds from [Pixabay] in things you build for me.\n\nTry downloading one small test file from there. If it's blocked, tell me the exact website addresses to add in my settings, including any separate address the files are stored on. Don't try to get around the block.`]],
    how: 'Photo sites often keep the actual files at a second address, such as cdn.pixabay.com or images.pexels.com. If the main site is allowed and it still fails, that second address is usually why.' },
  { title: 'Use real photos and video', icon: 'photo', tag: 'And stay out of trouble', extra: 'table',
    html: `<p>Real photos make a small business look real. But "I found it on Google" isn't permission. Use sites that say you can, and keep a note of where each one came from.</p>`,
    prompts: [['Find photos that fit', `Find 5 photos for [my website about small business bookkeeping] on Pixabay or Pexels.\n\nThe look I want: [warm, real people, natural light]. Avoid anything that looks staged.\n\nFor each one, give me the link, why it fits, and what its license allows. Wait for me to choose before you download any.`], ['Put them in and keep the receipts', `Use the photos I picked. Shrink them so the page loads fast, and write a short description of each for people who can't see it.\n\nThen make a credits list with the file name, the link, who made it and the license.`]],
    how: 'Your own phone photos are the best ones of all. Nobody else has them, and you already own them. Ask before you post a customer or client.' },
  { title: 'Add a voice like Dibs', icon: 'mic', tag: 'Hear the difference inside', extra: 'voice',
    html: `<p>Dibs' voice is a free one called <b>Kokoro</b>. It turns writing into speech, it's free for business use, and Claude can run it for you. Allow <b>Standard download sites</b> first, because that's how Claude fetches it.</p><p>The voice is only half of it. The other half is writing words that are meant to be said out loud. Listen:</p>`,
    prompts: [['Write it for the ear', `Write a [60-second] script about [topic] for [who's listening]. It will be read out loud, so write it the way people talk.\n\nPut one idea on each line. Keep most sentences under 12 words, and use contractions. Start with a hook, not a welcome. Mark a one-second pause with (beat) and put the word to stress in bold.\n\nAim for about 145 words a minute.`], ['Turn it into a voice', `Turn this script into a voice recording using the free Kokoro voice model.\n\nFirst make a 10-second sample in 3 different voices so I can choose. Then record the whole script in the one I pick. Turn each (beat) into a real one-second pause and lean on the bold words. Give me an MP3.\n\n[paste your script]`], ['Fix the bits that sound off', `The part where it says "[the phrase]" sounds [rushed, flat, robotic]. Fix only that part. Keep the speed and everything else the same.`]],
    how: 'Dibs took four tries. What helped most was telling Claude exactly which part was off. "Make it better" changes everything. "Only these words" changes the right thing.',
    end: '<div class="note stop"><p><b>Whose voice is it?</b> Never copy a real person\'s voice without their clear permission. If someone could think a real person is talking, tell them it\'s an AI voice.</p></div>' },
  { title: 'Add sounds to clicks', icon: 'speaker', tag: 'Tap the pads', extra: 'pads',
    html: `<p>Small sounds make an app feel finished. The trick is to match the sound to what happened: a soft click for a button, a bright chime for a win. Tap these. They're the real sounds from this site:</p>`,
    prompts: [['Sounds made in code', `Add sound effects to my app. Make them in code with the Web Audio API, so there are no files to download.\n\nMatch each sound to the action: a soft click for buttons, a chime when something is finished, a low gentle tone for a wrong answer. Keep them short and quiet.\n\nAdd a button to turn sound off, and remember the choice.`], ['Real recorded sounds', `Find a [shop bell] sound on Pixabay or Freesound that I can use in a business app. Give me 3 choices with links and tell me the license for each. Use the one I pick when [someone opens the door].`]],
    how: 'Every click on this site is made in code. No downloads, no licenses, and the page stays fast. Always give people an off switch.' },
  { title: 'Make a how-to video', icon: 'film', tag: 'Like the tour',
    html: `<p>The videos here weren't filmed with a camera. Claude took pictures of the real site, moved a pretend mouse across them, and lined it all up with Dibs' voice. You can do the same for an app or a service.</p>
    <ol><li>Write the script first. Every picture should match a line in it.</li><li>Record the voice, so you know how long each line takes.</li><li>Have Claude take real screenshots of your app.</li><li>Look at a few still frames before it makes the whole video.</li><li>Watch it once with the sound on and once with it off.</li></ol>`,
    prompts: [['Make the video', `Make a [45-second] how-to video for [my app]. Use real screenshots of it, not drawings of what it might look like.\n\nShow a mouse pointer clicking what the voice is talking about. Zoom in so it's readable on a phone, and add captions. I'll give you the script and the voice recording.\n\nBefore you make the full video, show me 6 still frames so I can fix things early.`]],
    how: 'Keep each video under a minute and about one thing. Five short ones get watched. One long one doesn\'t.' },
  { title: 'Put your site online', icon: 'rocket', tag: 'Free, with GitHub',
    html: `<p>This site lives on GitHub Pages, which is free. You upload the files, GitHub gives you a link, and anyone can open it.</p>
    <ol><li>Make a free account at <a href="https://github.com" target="_blank" rel="noopener">github.com</a>. Your username shows up in the link, so choose one you'd put on a business card.</li><li>Make a new <b>public</b> repository. That's GitHub's word for a project folder.</li><li>Upload your files. The main page has to be called <b>index.html</b>.</li><li>Open <b>Settings</b>, then <b>Pages</b>. Under Branch, choose <b>main</b> and save.</li><li>Wait a couple of minutes, then open your link on your phone too.</li></ol>`,
    prompts: [['Get it ready to upload', `Get my site ready for GitHub Pages. Give me the finished files with the main page named index.html, and make sure all the pictures and links still work once it's uploaded.\n\nThen walk me through uploading it, one step at a time. Wait for me to say it worked before the next step.`], ['Check it before you share it', `Here's my live site: [link]. Check it like a first-time visitor on a phone. Look for broken links, missing pictures, slow pages and anything confusing. List the problems, worst first.`]],
    how: 'You can also let Claude do the clicking if you use Claude in Chrome. You stay in charge of passwords.',
    end: '<div class="note stop"><p><b>Public means public.</b> Anyone can read everything you upload. Leave out passwords, secret keys and customer information.</p></div>' }
];

const REELS = {
  sonya: [
    ['A simple app', 'A one-hour workshop', 'A printable kit', 'A monthly check-in', 'A 5-minute quiz', 'A starter website', 'A short video series', 'A done-with-you setup'],
    ['new food truck owners', 'hair stylists', 'first-year contractors', 'home bakers', 'dog groomers', 'church groups', 'Etsy sellers', 'mobile mechanics', 'house cleaners', 'music teachers'],
    ['know if they made money this month', 'stop losing receipts', 'set prices that cover their costs', 'get paid on time', 'get ready for tax season', 'send their first invoice', 'see which job earns the most', 'plan for a slow month']
  ],
  arnold: [
    ['A park class', 'A one-on-one program', 'A 20-minute home routine', 'A walking group', 'A small group of four', 'A online check-in', 'A lunch-break session', 'A Saturday workshop'].map(x => x.replace('A online', 'An online')),
    ['new retirees', 'busy grandparents', 'desk workers', 'weekend golfers', 'nurses on night shift', 'couples', 'long-haul drivers', 'people new to the gym', 'dads over 40', 'teachers'],
    ['feel stronger on the stairs', 'build a habit that lasts', 'learn the gym without feeling lost', 'move more during the workday', 'keep up with the kids', 'get back to exercise after years off', 'work on their balance', 'have more energy after work']
  ]
};

const SCENES = {
  sonya: { who: 'Dana', about: 'Dana just opened a bakery and signed up for a session with you. Pick what you would say.', turns: [
    ["Honestly, I'm terrible with money stuff. My receipts are in a shoebox.", [["Lots of owners start with a shoebox. What do you most want to know about your money?", 2, 'You took the shame out of it and found out what she cares about.'], ["First we need to set up your chart of accounts.", 0, 'You lost her at "chart of accounts". Start with her problem, then the software.'], ["Don't worry, the software does everything.", 1, 'Kind, but it isn\'t true, and she will find out.']]],
    ["I guess... am I actually making a profit?", [["Let me show you every feature from the top.", 0, 'She asked one question. Answer that one.'], ["Good question. Let's look at the one report that answers it, using a sample bakery.", 2, 'One question, one report, and made-up numbers. That is a good lesson.'], ["You should ask an accountant that.", 1, 'Sometimes true, but you can teach her to read the report first.']]],
    ["Can I just email you my bank login so you can set it up?", [["Sure, that's faster.", 0, 'Never. If anything goes wrong, you are both in trouble.'], ["Let's talk about that later.", 1, 'She might send it anyway. Say no clearly.'], ["Please don't send your login to anyone, me included. I'll walk you through connecting it yourself.", 2, 'Clear, kind, and she still gets help.']]],
    ["Then could you paste my bank statement into that AI thing?", [["I keep customers' records out of AI tools. I can show you with made-up numbers.", 2, 'That is exactly the line to hold.'], ["Only if you black out your name.", 1, 'Account numbers and payments can still point to her. Use a made-up sample.'], ["Great idea, send it over.", 0, 'It isn\'t yours to share, even when she offers.']]]
  ] },
  arnold: { who: 'Ray', about: 'It\'s a year from now and you are certified. Ray, 58, is thinking about hiring you. Pick what you would say.', turns: [
    ["I haven't worked out in fifteen years. I feel dumb even asking.", [["We'll get you ripped in 8 weeks.", 0, 'He is nervous and you just promised something you can\'t guarantee.'], ["I'm glad you did. What would you like to do that's hard right now?", 2, 'He relaxes, and you learn his real goal.'], ["Wow, fifteen years is a long time.", 1, 'True, but now he feels worse. Point him forward.']]],
    ["Keep up with my grandkids. My knee's been acting up, though.", [["Squats will fix that.", 0, 'You can\'t diagnose a knee. Find out more first.'], ["We'll just skip legs.", 1, 'Careful, but it is still a guess. Ask if a doctor has seen it.'], ["Good to know. Has a doctor looked at it? Let's do the health form before anything physical.", 2, 'Screening first, every time.']]],
    ["I also get dizzy sometimes when I climb stairs.", [["Thanks for telling me. I'd like your doctor to check that before we train. I'll be here after.", 2, 'Dizziness means a doctor first. You also kept the door open.'], ["Drink more water and you'll be fine.", 0, 'That could be something serious. He needs a doctor.'], ["Let's go easy today and see how it feels.", 0, 'Going easy is still training. With dizziness, stop and send him to his doctor.']]],
    ["My doctor cleared me! So how much weight will I lose?", [["Ten pounds the first month.", 0, 'You can\'t know that, and he will hold you to it.'], ["I can't promise a number. Let's set goals you control, like two sessions a week, and track them.", 2, 'Honest, and it gives him something he can win at.'], ["Let's not worry about that.", 1, 'It matters to him. Give him an honest answer.']]]
  ] }
};

const CHALLENGES = {
  both: [
    ['Explain this thing', 'Take a photo of something confusing, like a manual or a warranty. Cover any account numbers. Ask Claude to explain it in five sentences.'],
    ['Lose an argument', 'Tell Claude your best idea and ask it to argue against you. See if you can win.'],
    ['Three audiences', 'Take one message you wrote. Have Claude rewrite it for a friend, a customer and a banker.'],
    ['No typing allowed', 'Tap the sound wave by the message box and plan your week out loud.'],
    ['Catch the mistake', 'Ask Claude about something you know really well. Find one thing it got wrong or left out, and tell it.'],
    ['Sixty-second pitch', 'Explain your business to Claude in one minute. Ask it what was unclear.']
  ],
  sonya: [
    ['Napkin to app', 'Draw an app screen on paper, take a photo, and ask Claude to build it.'],
    ['One-message app', 'Get Claude to build a tip calculator in a single message. Then change three things about it.'],
    ['Bakery talk', 'Pick one bookkeeping word and have Claude explain it using only cupcakes.'],
    ['Break it on purpose', 'Open something you built and try to crash it in five minutes. Tell Claude what you found.']
  ],
  arnold: [
    ['Quiz on a walk', 'Have Claude quiz you out loud on five muscles while you walk.'],
    ['The busy client', 'Ask Claude to play a client who says he has no time. Get him to agree to ten minutes a week.'],
    ['Playground gym', 'Ask Claude for three partner games adults could play in a park with no equipment.'],
    ['Name that studio', 'Get twenty names for your training business. Cut it to three, then ask Claude to poke holes in them.']
  ]
};

const INTERVIEW = {
  sonya: `I'm Sonya. I teach small business owners how to use QuickBooks, and I build my own apps and websites. I already use Claude and want to get more out of it.\n\nInterview me, one question at a time, about what I'm building and where I lose time. After 5 questions, tell me the 3 highest-value things we could do together this week, and which one to start with.`,
  arnold: `I'm Arnold. I'm about to start studying for my personal trainer certification, and I want to train adults. I already use Claude and want to get more out of it.\n\nInterview me, one question at a time, about who I want to train and what is in my way. After 5 questions, tell me the 3 highest-value things we could do together this week, and which one to start with.`
};

const MOVES = [
  ['Show it a few examples', 'Two or three examples teach Claude more than a page of description. Pick ones that differ a little, so it learns the style and doesn\'t copy one of them.', `Here are examples of what I want.\n\nExample 1: [paste one]\nExample 2: [paste another]\n\nWhat I like about them: [the tone, the length, the layout].\n\nMake a new one for [your topic] in the same style, with fresh wording.`],
  ['Make it plan before it works', 'For anything big, approve the plan first. Fixing a plan takes seconds. Fixing a finished app takes an evening.', `Before you make anything, show me your plan in 5 steps or fewer. Tell me what you're assuming and where I need to decide. Wait for my OK.`],
  ['Get a second opinion', 'Start a new chat for this. A fresh chat hasn\'t spent an hour building the thing, so it reviews with clear eyes.', `Someone sent me this and I need an honest review: [paste it].\n\nWhat are the 3 weakest points? What would a skeptical customer say? Be direct, and tell me what you'd fix first.`],
  ['Save a job as a skill', 'When a chat goes really well, save how you got there. A skill is a set of instructions Claude can follow again, so you don\'t have to explain it twice.', `This worked well. Turn what we did into a skill I can reuse: the steps, my preferences and the mistakes to avoid. Ask me about anything that's unclear first.`],
  ['Say why, too', 'Give the reason behind what you ask for. When Claude knows why, it makes better choices about everything you forgot to mention.', `I need [what you want]. It's for [who], and it matters because [the reason].\n\nA good result would [what success looks like].`],
  ['Paste first, ask last', 'With a long document, put the document at the top and your question at the bottom. Ask for the exact lines behind the answer, so you can check them.', `[paste or attach the document]\n\nFirst, quote the lines that matter for my question. Then answer using only those lines. If the answer isn't in there, say so.\n\nMy question: [your question]`],
  ['Tell Claude about you once', 'Tired of repeating yourself? Put the basics in your personal instructions and every new chat starts with them. In Claude, open Settings, then Your Claude.', `Help me write my personal instructions for Claude. Interview me, one question at a time, about my work, how I like things explained, and what bugs me in AI answers.\n\nThen write it in under 120 words that I can paste into my settings.`],
  ['Fix it or start fresh', 'If an answer is close, say exactly what to change. If the chat has gone sideways, a new chat with a better first message is usually faster than arguing.', `Before I start over in a new chat, write the message I should have sent you at the beginning. Include what we decided, what to keep, and what went wrong.`]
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
  ['Background', 'Who is it for, what is going on, and why does it matter?'],
  ['Limits', 'What must it include? What should it do instead of the usual?'],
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
        prompt: `I want to build one small, useful web app. My ideas are: [list your ideas].\n\nThe people I know best are small business owners who are new to bookkeeping. For each idea, tell me who would use it, the one job it does, and how hard it is to build and keep running. Then recommend one, and tell me honestly if any idea is weak.` },
      { t: 'Plan it on one page before you build', p: '<p>Ten minutes of planning saves hours of redoing. Keep this plan and paste it in whenever you start a new chat about the app.</p>',
        prompt: `Help me plan this app before we build anything: [describe the app in a sentence or two].\n\nAsk me up to 6 questions first. Then write a one-page plan with: who it's for, the one job it does, each screen and what's on it, what happens when someone makes a mistake, and what we are leaving out of version one.` },
      { t: 'Build version one', p: '<p>Have Claude build it as an artifact, so you can click around in it beside the chat.</p><p>Change one thing at a time. "Make the button bigger" works better than a list of twelve changes.</p>',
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
      { t: 'Draft programs, then check every line', tag: 'Paying clients: once certified', p: '<p>Claude can give you a first draft fast. You are the trainer, so you decide what stays. Do this for paying clients only once you are certified and insured. Until then, use made-up clients for practice.</p>',
        prompt: `I'm practicing program design for my certification. Create a 4-week beginner plan for this made-up client: [age range, goal, days per week, equipment].\n\nFor each exercise include sets, reps, one form cue, an easier version, and why you chose it. Then list anything in this plan a certified trainer should question.`,
        end: '<p>Describe clients without their names: "mid-50s, new to exercise, wants to get up the stairs easily".</p>' },
      { t: 'Find your first five clients', tag: 'Once you are certified', p: '<p>They will probably come from people you already know. Make the list before you spend anything on ads.</p>',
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

const WHO_DOES_WHAT = [['Hand it to Claude', 'First drafts, lists of options, explaining, summarizing, building a rough version, practice conversations.'], ['Do it together', 'Pricing, planning, lessons and programs. Claude drafts, you decide.'], ['Keep it yourself', 'Final decisions, anything about someone\'s health or taxes, and the relationship with your customer.']];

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
  ['Build a mini course', 'sonya', `Plan a 3-part mini course that teaches [type of business] owners [skill, like sending invoices]. Each part is 20 minutes. For each one, give me the goal, one demo with made-up numbers, one thing they practice, and how I'll know they got it.`],
  ['Explain a report in plain words', 'sonya', `Explain a [report name, like profit and loss] to someone who has never seen one. Make up a small bakery with simple numbers, show the report, and walk through it line by line. Then give me 3 questions an owner should ask when they read theirs.`],
  ['Turn my notes into flashcards', 'arnold', `Here are my notes on [topic]: [paste or attach them].\n\nMake 15 flashcards from these notes only. Mix definitions with real training situations. If something in my notes looks wrong, point it out so I can check my textbook.`],
  ['Give me a mock exam', 'arnold', `Give me a 20-question multiple-choice practice exam on [topics] for my [certification]. Wait until I've answered them all before you mark it. Then show my score, explain each miss, and tell me which topic to study next.`],
  ['Get my computer to behave', 'everyday', `I'm on a [Mac or Windows] computer and [what's happening]. Give me one step at a time and wait for me to say it worked before the next one.`]
];

const FIX = [
  ['The answer is too general', 'Claude didn\'t have enough background.', `That's too general. Ask me 3 questions about my situation, then try again.`],
  ['It is too long or too complicated', 'Ask for the size you want.', `Give me the short version in 5 sentences, with no jargon.`],
  ['I think that fact is wrong', 'It might be. Ask for a source, then open it yourself.', `I'm not sure that's right. Search for it, show me the official source, and tell me what you got wrong if it was wrong.`],
  ['It misunderstood what I want', 'Correct it once. If it keeps going the wrong way, start a new chat with a better first message.', `That's not what I meant. I want [what you want], not [what it did]. Tell me what you think I'm asking before you start.`],
  ['It has started mixing things up', 'Very long chats get muddled. Move to a new one and take a summary with you.', `Summarize what we've decided and what's left to do, so I can paste it into a new chat.`],
  ['It changed something in my app I liked', 'Tell it exactly what to put back.', `Put [the part] back the way it was. From now on, change only what I ask for and tell me what you changed.`],
  ['It says it can\'t reach a website', 'It can only download from sites you allow. The first workshop shows you the setting. Or download the file yourself and attach it.', `Which exact website addresses do you need me to allow for this? If it's only one or two files, tell me what to download and I'll attach them.`],
  ['It doesn\'t sound like me', 'Give it something you wrote.', `This doesn't sound like me. Here is something I wrote: [paste a message or email]. Rewrite it to match.`],
  ['It says I\'ve hit a limit', 'Every plan has a usage limit, and it resets. The message tells you when. Wait, or do another step on this site in the meantime.', '']
];
