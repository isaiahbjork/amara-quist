// Renders the lead magnet, "Your First Quarter", to public/your-first-quarter.pdf (US Letter).
// The thanks page and the newsletter forms point at this file.   node tools/guide.mjs
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const font = (p) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(ROOT, 'node_modules', p)).toString('base64');
const F = {
  serif: font('@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2'),
  serifI: font('@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2'),
  sans: font('@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2'),
};
const CUPS = `<svg viewBox="20 26 200 154" class="art"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M38 112h58v32c0 13-10 22-22 22H60c-12 0-22-9-22-22z"/><path d="M96 120c15-1 16 23 0 23"/><path d="M26 172h82"/><path d="M144 112h58v32c0 13-10 22-22 22h-14c-12 0-22-9-22-22z"/><path d="M144 120c-15-1-16 23 0 23"/><path d="M132 172h82"/><path stroke="#B65A3A" d="M64 102c-9-14 9-20 0-34-7-11 6-24 34-30M176 102c9-14-9-20 0-34 7-11-6-24-34-30"/></g></svg>`;

const css = `
@font-face{font-family:F;src:url(${F.serif});font-weight:100 900}
@font-face{font-family:F;font-style:italic;src:url(${F.serifI});font-weight:100 900}
@font-face{font-family:M;src:url(${F.sans});font-weight:200 800}
@page{size:Letter;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:400 10.5pt/1.55 M,sans-serif;color:#1C2B24;background:#F4EFE6}
.page{width:8.5in;height:11in;padding:.8in .85in .7in;position:relative;page-break-after:always;overflow:hidden;background:#F4EFE6}
.page:last-child{page-break-after:auto}
.folio{position:absolute;left:.85in;right:.85in;bottom:.42in;display:flex;justify-content:space-between;font:600 7.5pt M;letter-spacing:.12em;text-transform:uppercase;color:#7A7468}
.kicker{font:700 7.5pt M;letter-spacing:.16em;text-transform:uppercase;color:#9E4A2C;margin-bottom:.16in}
h1{font:300 46pt/1 F;letter-spacing:-.02em}
h1 em,h2 em{font-style:italic;color:#9E4A2C}
h2{font:300 27pt/1.08 F;letter-spacing:-.015em;margin-bottom:.18in}
h3{font:600 12.5pt/1.3 F;margin:.2in 0 .06in}
p{margin-bottom:.1in;max-width:5.9in}
.lede{font:350 13pt/1.45 F;max-width:5.6in;margin-bottom:.22in}
ul,ol{margin:.04in 0 .14in .2in;max-width:5.9in}
li{margin-bottom:.05in}
.rule{border-top:1.2px solid #1C2B24;margin:.22in 0 .14in}
.script{background:#FBF8F2;border:1px solid #D9D1C3;border-radius:6px;padding:.16in .2in;margin:.1in 0 .16in;max-width:6in}
.script b{display:block;font:700 7.5pt M;letter-spacing:.14em;text-transform:uppercase;color:#7A7468;margin-bottom:.06in}
.script p{font:350 11.5pt/1.45 F;margin-bottom:.06in}
.note{font:italic 350 11pt/1.4 F;color:#9E4A2C;margin:.08in 0 .14in}
.two{display:grid;grid-template-columns:1fr 1fr;gap:.3in}
.box{border-top:1.2px solid #1C2B24;padding-top:.1in}
.lines{height:1.05in;background:repeating-linear-gradient(180deg,transparent 0 .27in,#CFC6B6 .27in calc(.27in + 1px))}
table{width:100%;border-collapse:collapse;font-size:9.5pt;margin:.1in 0 .16in}
th{text-align:left;font:700 7.5pt M;letter-spacing:.12em;text-transform:uppercase;color:#7A7468;padding:.06in .06in .06in 0;border-bottom:1.2px solid #1C2B24}
td{padding:.09in .06in .09in 0;border-bottom:1px solid #D9D1C3;vertical-align:top}
td.blank{height:.32in}
.cover{background:#1C2B24;color:#F4EFE6;display:flex;flex-direction:column;justify-content:space-between}
.cover .kicker{color:#E0A487}
.cover h1{font-size:64pt;margin:.2in 0 .25in}
.cover h1 em{color:#E0A487}
.cover .art{width:3.2in;color:#F4EFE6;margin:.2in 0}
.cover .sub{font:350 14pt/1.4 F;max-width:4.6in;color:#DCD5C8}
.cover .by{display:flex;justify-content:space-between;font:600 8pt M;letter-spacing:.14em;text-transform:uppercase;color:#A9B5A6;border-top:1px solid #3B4A42;padding-top:.14in}
.toc{list-style:none;margin:.1in 0 0;max-width:none}
.toc li{display:grid;grid-template-columns:.5in 1fr auto;gap:.1in;padding:.1in 0;border-bottom:1px solid #D9D1C3;font:350 12.5pt F}
.toc li span:first-child{font:italic 350 12.5pt F;color:#9E4A2C}
.toc li span:last-child{font:600 9pt M;color:#7A7468}
.wk{display:inline-block;font:700 7.5pt M;letter-spacing:.12em;text-transform:uppercase;color:#7A7468;margin-right:.06in}
`;

const pages = [];
const folio = (n, t) => `<div class="folio"><span>Your First Quarter · Amara Quist</span><span>${t} · ${n}</span></div>`;

pages.push(`<section class="page cover">
<div><p class="kicker">A field guide</p><h1>Your First<br><em>Quarter</em></h1><p class="sub">Thirteen weeks for engineers who now manage engineers. What to stop doing, what to say, and how to tell whether it's working.</p></div>
${CUPS}
<div class="by"><span>Amara Quist</span><span>Monday Notes · 2026 edition</span></div>
</section>`);

pages.push(`<section class="page">
<p class="kicker">Before you start</p>
<h2>How to use this</h2>
<p class="lede">Nobody hands you a syllabus when you become a manager. This is the closest thing I have: the first thirteen weeks, in roughly the order they tend to go.</p>
<p>Read it once, all the way through, in one sitting. Then keep it open on Fridays. Each month ends with one thing to try the following week. You don't need to do everything on these pages. You do need to do something from them every week, and write down what happened.</p>
<p>The scripts are starting points. Say them out loud before you use them, to a friend, a pet or an empty room. A sentence that sounds fine in your head often doesn't survive being said, and you want to find that out before the meeting, not during it.</p>
<div class="rule"></div>
<ol class="toc">
<li><span>1</span><span>Weeks 1–4: Stop being the best engineer in the room</span><span>3</span></li>
<li><span>2</span><span>Weeks 5–8: The conversations you've been putting off</span><span>4</span></li>
<li><span>3</span><span>Weeks 9–13: A system that holds without you</span><span>5</span></li>
<li><span>4</span><span>The 1:1, in four questions</span><span>6</span></li>
<li><span>5</span><span>Scripts for the hard moments</span><span>7</span></li>
<li><span>6</span><span>Read your calendar like a strategy document</span><span>8</span></li>
<li><span>7</span><span>The Friday page</span><span>9</span></li>
</ol>
${folio(2, 'Contents')}
</section>`);

pages.push(`<section class="page">
<p class="kicker">Weeks 1–4</p>
<h2>Stop being the <em>best engineer</em> in the room</h2>
<p class="lede">For years your value was the code you shipped. Now it's the code other people ship, and the fastest way to slow them down is to keep rescuing them.</p>
<h3><span class="wk">Week 1</span>Make three lists</h3>
<p>Go through last week's calendar and commits. Sort everything you did into three lists: <b>keep</b> (only you can do it), <b>hand off</b> (someone on the team should own it), and <b>stop</b> (nobody needs it done). Most new managers find their hand-off list is the longest, and that it's full of the work they enjoy most.</p>
<h3><span class="wk">Week 2</span>Hand off one thing properly</h3>
<p>Pick the item from the hand-off list you'd be most tempted to take back. Hand it over with the context, the decision rights and a date you'll check in. Then don't check in early.</p>
<div class="script"><b>The hand-off</b><p>"I'd like you to own the deploy pipeline from here. You decide how it changes; I'd like to hear about anything that touches on-call. Let's look at it together on the 14th, and until then it's yours."</p></div>
<h3><span class="wk">Week 3</span>Review without rewriting</h3>
<p>When a pull request isn't how you'd have done it, ask yourself whether it's wrong or just different. Comment on wrong. Let different go. If you catch yourself rewriting at 11pm, stop and write the reason as a comment instead.</p>
<h3><span class="wk">Week 4</span>Change what you measure</h3>
<p>At the end of the week, write down what the team shipped, not what you did. If the list is the same length as it was when you wrote half of it, that's the job working.</p>
<p class="note">Try next week: say "what do you think?" before you give your answer, every time someone brings you a problem.</p>
${folio(3, 'Month one')}
</section>`);

pages.push(`<section class="page">
<p class="kicker">Weeks 5–8</p>
<h2>The conversations you've been <em>putting off</em></h2>
<p class="lede">Almost every new manager is sitting on one piece of feedback that's six weeks old. It doesn't get easier with age. It gets harder, because now you also have to explain the wait.</p>
<h3><span class="wk">Week 5</span>Write the first two minutes</h3>
<p>Only the first two minutes. What you saw, what it affected, and a question. Not your theory of why they did it, and not three examples when one will do.</p>
<div class="script"><b>The opening</b><p>"I want to talk about Tuesday's design review. When the payment retries came up, you said the edge cases were 'someone else's problem', and two people stopped contributing after that. I don't think that's what you meant to happen. How did it look from where you were sitting?"</p></div>
<h3><span class="wk">Week 6</span>Say it out loud, then say it for real</h3>
<p>Rehearse the opening twice, out loud, then have the conversation within 48 hours. Afterwards, send a three-line note: what you talked about, what each of you agreed to, and when you'll look at it again.</p>
<h3><span class="wk">Week 7</span>Early, kind, specific</h3>
<p>Underperformance caught in week two of a slump is a conversation. Caught in month four, it's a process. Name what you see the first time you see it twice.</p>
<h3><span class="wk">Week 8</span>Practise "no" upward</h3>
<p>Your team's capacity is now your problem to protect. Saying yes to everything from above is how good teams burn out quietly.</p>
<div class="script"><b>The trade, not the refusal</b><p>"We can take the audit work this sprint. If we do, the search migration slips to February. Which would you rather have first?"</p></div>
${folio(4, 'Month two')}
</section>`);

pages.push(`<section class="page">
<p class="kicker">Weeks 9–13</p>
<h2>A system that holds <em>without you</em></h2>
<p class="lede">By the end of the quarter the test is simple: if you took a week off without warning, what would stop? Whatever's on that list is the system you still need to build.</p>
<h3><span class="wk">Week 9</span>Write down how decisions get made</h3>
<p>One page: which decisions the team makes, which they make and tell you about, and which come to you. Share it, then hold yourself to it, especially on the days you'd decide faster alone.</p>
<h3><span class="wk">Week 10</span>Fix one meeting</h3>
<p>Pick the recurring meeting people dread most. Give it a written purpose, a decision it exists to make, and a shorter slot. If you can't name the decision, cancel it for a month and see who notices.</p>
<h3><span class="wk">Week 11</span>Make status cheap</h3>
<p>Ask for a short written update the day before each 1:1: what moved, and what they need from you. Five minutes to write, twenty minutes back in the room for the things that matter.</p>
<h3><span class="wk">Week 12</span>Start the promotion paper trail</h3>
<p>For each person, keep a running note of work that would belong in a promotion case. Writing it in March is easy. Reconstructing it in October is not.</p>
<h3><span class="wk">Week 13</span>Send your manager a quarter letter</h3>
<p>Half a page: what the team shipped, what you changed about how it works, the one risk you're watching, and what you need. Managers who write this get asked for their opinion more often. That's not an accident.</p>
${folio(5, 'Month three')}
</section>`);

pages.push(`<section class="page">
<p class="kicker">The 1:1</p>
<h2>Four questions, <em>roughly in this order</em></h2>
<p class="lede">Whoever opens a 1:1 sets the topic. Open with "how's the migration going?" and you've told them the meeting is for status. These four are what I give every new manager I work with.</p>
<div class="script"><b>The four</b>
<p>1. "What's on your mind?"</p>
<p>2. "What's taking more energy than it should?"</p>
<p>3. "What would you like more of, and less of?"</p>
<p>4. "Was there a moment in the last two weeks when you wanted something from me and didn't get it?"</p></div>
<p>Ask the first one and then stop talking. Count to seven if you have to. The first answer will be status, because that's the habit. The second answer, after the silence, is usually the real one.</p>
<p>The second question finds the small problems people don't raise because each one is small: the senior who keeps rewriting someone's code, the spec that changes every Wednesday. Added up, they're why someone starts taking recruiter calls.</p>
<p>Ask the third one monthly and keep the answers. After a quarter you'll have a map of what each person wants from the job, and it will rarely match your guess. The fourth replaces "anything I could be doing better?", which gets "nope, all good" from almost everyone.</p>
<h3>Keep one shared doc per person</h3>
<p>Newest notes on top. They add topics during the week; you add the follow-ups you owe them. The first item every time is whatever you promised last time. If nothing from last time ever comes back, people learn that telling you things is pointless.</p>
${folio(6, 'The 1:1')}
</section>`);

pages.push(`<section class="page">
<p class="kicker">Scripts</p>
<h2>For the <em>hard moments</em></h2>
<p class="lede">Say each one out loud before you use it. Change the words until they sound like you; keep the shape.</p>
<div class="script"><b>"This isn't ready", to someone more senior</b><p>"I'm not comfortable shipping this on Thursday. The rollback path hasn't been tested, and if it fails we're restoring by hand at peak. Can we take two days to test it, or is there a reason Thursday can't move that I'm missing?"</p></div>
<div class="script"><b>A peer who keeps "just checking in" on your team</b><p>"I've noticed you've been asking my engineers for updates directly. I'd rather you came to me, so they're not getting priorities from two places. If my updates aren't giving you what you need, tell me what's missing and I'll fix it."</p></div>
<div class="script"><b>Someone who's been coasting</b><p>"Over the last month, the work you've picked up has been smaller than what I know you can do, and the team's noticed. I'd like to understand what's going on before I assume anything. What's changed for you?"</p></div>
<div class="script"><b>Your best engineer wants your old job</b><p>"I think you'd be good at it, and I want to help you get there properly. Let's pick one piece of what I do and hand it to you this quarter, so you find out if you like it before anyone makes it official."</p></div>
<div class="script"><b>Telling the team about a reorg</b><p>"Here's what's changing, here's what isn't, and here's what I don't know yet. I'll tell you the rest as soon as I do, and you'll hear it from me, not from a calendar invite."</p></div>
${folio(7, 'Scripts')}
</section>`);

const rows = ['Meetings you run', 'Meetings you attend', '1:1s', 'Code review', 'Writing code yourself', 'Hiring and interviews', 'Unplanned / interrupted'];
pages.push(`<section class="page">
<p class="kicker">Worksheet</p>
<h2>Read your calendar like a <em>strategy document</em></h2>
<p class="lede">Your calendar is the most honest record of what you think your job is. Take last week's and fill this in, in hours. Then decide what next week's should look like.</p>
<table><thead><tr><th style="width:38%">Where the time went</th><th>Last week</th><th>Next week</th><th>What changes</th></tr></thead><tbody>
${rows.map((r) => `<tr><td>${r}</td><td class="blank"></td><td class="blank"></td><td class="blank"></td></tr>`).join('')}
</tbody></table>
<div class="two"><div class="box"><h3 style="margin-top:0">Questions to ask of it</h3><ul><li>Which hours could someone on the team have used better than you?</li><li>Which meeting did you leave without a decision?</li><li>Where's the two-hour block for thinking? If there isn't one, book it.</li></ul></div>
<div class="box"><h3 style="margin-top:0">A healthy first quarter, roughly</h3><ul><li>1:1s and the team: about a third of the week</li><li>Your own code: less than a fifth, and never on the critical path</li><li>One protected block a week for planning and writing</li></ul></div></div>
${folio(8, 'Worksheet')}
</section>`);

pages.push(`<section class="page">
<p class="kicker">Every Friday</p>
<h2>What did you <em>decide</em> this week?</h2>
<p class="lede">A director asked me this in my first year as a manager, and I couldn't name a thing. Ten minutes on Friday afternoon, every week of the quarter.</p>
${['Something I decided, and who I told', 'Something I handed off, and how it went', 'A conversation I had that I\'d been putting off', 'Something I did myself that someone else should have done', 'The one thing I\'ll try next week'].map((q) => `<div class="box" style="margin-bottom:.14in"><p style="font:600 10.5pt M;margin-bottom:.02in">${q}</p><div class="lines" style="height:.56in"></div></div>`).join('')}
<p class="note">Keep them. In week thirteen, read all of them in one sitting. It's the best evidence you'll have that you're getting better at this.</p>
${folio(9, 'The Friday page')}
</section>`);

pages.push(`<section class="page" style="display:flex;flex-direction:column;justify-content:space-between">
<div><p class="kicker">After the quarter</p>
<h2>If you'd like a <em>second brain</em> for this</h2>
<p class="lede">Most people get through their first quarter with this guide, a good manager of their own and a few honest peers. If you're missing one of those, I can help.</p>
<div class="two" style="margin-top:.2in">
<div class="box"><h3 style="margin-top:.04in">Monday Notes</h3><p>A four-minute letter every Monday, read by 8,400 managers. Reply to any issue with your question.</p></div>
<div class="box"><h3 style="margin-top:.04in">A free 20-minute call</h3><p>Bring one real situation. I'll tell you how I'd approach it, and whether coaching, the cohort or just a good book is the right next step.</p></div>
<div class="box"><h3 style="margin-top:.04in">The Cohort</h3><p>Six Wednesdays with fifteen other first-time managers. Most companies pay from the learning budget.</p></div>
<div class="box"><h3 style="margin-top:.04in">1:1 coaching</h3><p>Two sessions a month and questions in between, for the year everything changes at once.</p></div>
</div></div>
<div><p style="font:italic 300 22pt/1.2 F;max-width:5in">You were promoted for your code. You'll be remembered for your team.</p><p style="font:600 8pt M;letter-spacing:.14em;text-transform:uppercase;color:#7A7468;margin-top:.16in">Amara Quist · isaiahbjork.github.io/amara-quist</p></div>
${folio(10, 'Next')}
</section>`);

const html = `<!doctype html><html><head><meta charset="utf-8"><title>Your First Quarter</title><style>${css}</style></head><body>${pages.join('')}</body></html>`;
const b = await chromium.launch();
const p = await b.newPage();
await p.setContent(html, { waitUntil: 'load' });
// typographic quotes and apostrophes in the text, to match the site
await p.evaluate(() => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    n.nodeValue = n.nodeValue
      .replace(/(^|[\s(\[{\u2014])"/g, '$1\u201C').replace(/"/g, '\u201D')
      .replace(/(^|[\s(\[{\u2014])'/g, '$1\u2018').replace(/'/g, '\u2019');
  }
});
await p.evaluate(() => document.fonts.ready);
const out = path.join(ROOT, 'public/your-first-quarter.pdf');
await p.pdf({ path: out, format: 'Letter', printBackground: true, preferCSSPageSize: true });
if (process.argv.includes('--png')) await p.screenshot({ path: path.join(process.argv.at(-1)), fullPage: true });
await b.close();
console.log(out, fs.statSync(out).size, 'bytes,', pages.length, 'pages');
