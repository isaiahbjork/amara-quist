// Monday Notes, issues 147–142. Mini-markup is documented in scripts/gen-posts.mjs.
// Fields: dropcap (default true), sign (sign-off line), ps (optional P.S.), related (issue numbers).
export default [
{
  no: 147, slug: 'the-1-1-thats-secretly-a-status-meeting', tag: 'Conversations', date: '2026-11-30',
  title: 'The 1:1 that’s secretly *a status meeting*',
  plain: 'The 1:1 that’s secretly a status meeting',
  dek: 'A reader’s 1:1s were “fine” right up until someone resigned. Four questions that would have caught it.',
  dropcap: false, sign: 'See you next Monday,', related: [141, 146, 145],
  ps: 'Questions like this one are how most issues start. Reply to any Monday Notes email with yours. A few each month end up in the mailbag.',
  body: `
::letter An engineering manager at a logistics company, seven reports, five months in
My 1:1s are fine. Nobody complains and nothing runs over. But I walk out of every one knowing nothing I couldn't have read on the board, and last week one of my engineers resigned. I found out in the same Slack thread as everyone else. What am I doing wrong in those thirty minutes?
::

I'm sorry about the resignation. It stings more when you had a standing half hour with that person every week and it still came as a surprise.

You're not doing anything unusual. What you're describing is the most common thing I see in the first six months of managing: the 1:1 has drifted into a status meeting with one attendee. Status is safe. You both know how to do it, it fills the slot, and you leave with something to pass up the chain. It feels like work.

The trouble is that a 1:1 is the worst place to collect status. The board, the standup and a two-line message on Thursday all carry it better. The 1:1 is the only room where someone can tell you the thing they would never put in a ticket. Your engineer was probably interviewing for a month or two. Somewhere in those weeks there was a 1:1 where it could have come up, and the meeting had no space for it.

## How it drifts

Two habits do most of the damage.

**You ask the first question.** Whoever opens sets the topic. Open with "how's the migration going?" and you've told them what the meeting is for.

**Nothing from last time comes back.** If someone mentions they'd like more design work and you never raise it again, they learn that saying it was pointless. After a few of those, they stop telling you anything they'd need you to remember.

## Four questions

Here is what I give every new manager I work with. You won't need all four every week. You do need to stop defaulting to none of them.

::script Four questions, roughly in this order
"What's on your mind?"
"What's taking more energy than it should?"
"What would you like more of, and less of?"
"Was there a moment in the last two weeks when you wanted something from me and didn't get it?"
::

Ask the first one and then stop talking. Count to seven if you have to. The first answer will be status, because that's the habit. The second answer, after the silence, is usually the real one.

The second question finds the senior who keeps rewriting someone's code, or the product manager who changes the spec every Wednesday. People don't call these problems because each one is small. Added up, they are why someone starts taking recruiter calls.

~ write the answers down. all of them.

Ask the third one monthly and keep the answers. After a quarter you'll have a map of what this person wants from the job, and it will rarely match your guess. The fourth replaces "anything I could be doing better?", which gets "nope, all good" from almost everyone.

## Move status somewhere cheaper

You still need to know where the migration is. Ask for a short written update the day before: what moved, and what they need from you. It takes five minutes to write and saves twenty in the room.

Then keep a shared doc for each person, newest notes on top. They add topics during the week. You add the follow-ups you owe them, and the first item every time is whatever you promised last time.

Halima, a platform lead with seven reports, made those two changes in September. A month later two of her engineers had raised things they'd been sitting on since spring. One wanted to move toward infrastructure work, which she could arrange. The other had a running conflict with a teammate that, left alone, would probably have cost her a senior hire.

## What to do this week

Have an honest exit conversation with the person who's leaving, and ask what they wish they had been able to tell you earlier. Most people will say it on the way out. Then tell the remaining six that you're changing the format, and why. "I want these to be about you, and I'll get the project updates in writing" is enough. They noticed the resignation too.

If one of them answers every question with "all good," last week's mailbag, No. 146, has a suggestion.

::try
Before your next round of 1:1s, send each person one line: "Add anything you want to talk about to our doc. I'll get status in writing this week." Then open with "What's on your mind?" and wait.
::
`},
{
  no: 146, slug: 'mailbag-on-call-coaches-and-quiet-engineers', tag: 'Mailbag', date: '2026-11-23',
  title: 'Mailbag: *your October questions*',
  plain: 'Mailbag: your October questions',
  dek: 'Staying on call, telling your team you have a coach, the engineer who says “all good,” and Slack after dark.',
  dropcap: false, sign: 'Keep them coming,', related: [142, 141, 147],
  body: `
A few times a year I answer reader questions here instead of writing an essay. These arrived in October and early November. Details are blurred, and the roles are as the senders described themselves.

## Should I still be on call?

::letter An engineering manager on an infrastructure team, six reports, first year
I'm still in the on-call rotation. My team says they like that I share the pain. My manager says I should drop out. Who's right?
::

Your manager, mostly. On call, you're the person most likely to be pulled into the incident at the moment your team needs someone to coordinate it, and you can't do both well. Move yourself to escalation, take one shift a quarter so you remember what 3am feels like, and spend the time you save making the rotation fairer than it was when you were on it. Your team will feel that more than they ever felt you sharing the pager.

## Do I tell my team I have a coach?

::letter An engineering manager at a health-care startup, four reports
My company pays for coaching. Would it be weird to tell my team?
::

Tell them once, lightly: "I'm working with a coach this quarter on how I run 1:1s." Most people read it as a sign you're taking the job seriously. What you discuss with your coach stays private, the same way their 1:1s with you do.

## The engineer who says "all good"

::letter An engineering manager in e-commerce, nine reports
One of my engineers answers every 1:1 question with "all good." I've tried waiting out the silence, the way Theo did in No. 141. Still "all good."
::

Some people won't talk about themselves in a meeting that exists for that purpose. Change the format before you change the questions. Ask them to bring the hardest technical decision they made that week and walk you through it. You'll learn how they think, and whatever is bothering them tends to come out sideways, halfway through the walkthrough. Give it a month before you decide it isn't working.

## Slack after dark

::letter A senior engineering manager at a fintech, two teams
I answer Slack late at night because it's the only quiet time I get. Is that a problem if I tell people not to reply?
::

Yes, a little. People see the timestamp, whatever you tell them. Schedule the messages to send at nine the next morning. No. 142 is about what late-night work teaches a team, and it was written by someone who did a great deal of it.
`},
{
  no: 145, slug: 'how-to-say-this-isnt-ready-to-someone-senior', tag: 'Conversations', date: '2026-11-16',
  title: 'How to say “this isn’t ready” to someone *more senior than you*',
  plain: 'How to say “this isn’t ready” to someone more senior than you',
  dek: 'Three sentences a new manager sent his director, and what happened on the customer call anyway.',
  dropcap: false, sign: 'Until next week,', related: [141, 138, 147],
  ps: 'The same shape works for feedback, which is more or less what No. 141 is about.',
  body: `
Tomás had been managing the billing team for ten months when his director, Corinne, told him she'd be walking a customer through the new invoicing flow on Friday. The customer was a big one, and Corinne had been talking about the call for a month.

The flow wasn't ready. Retries weren't safe to repeat yet, there was a race in the webhook handler, and half the error states still showed placeholder text. Tomás reported to someone who reported to Corinne, and he had four days.

New managers in that spot usually do one of two things. They say nothing and hope, or they send a long message listing every defect. The first goes badly on Friday. The second goes badly within the hour, because a list of defects reads as an argument, and senior people have had a lot of practice winning arguments.

## Lead with the day she cares about

Senior people think in commitments. Corinne had promised something to someone, and what she needed from Tomás was a decision she could make in ten minutes. So he gave her the decision first.

::script The message Tomás sent
"Friday's walkthrough will work on the happy path, but a retry or a declined card will show the customer an error we haven't designed yet.
I'd suggest we keep the call on the happy path with the test account, or move it to the 14th, when retries are safe.
Which works better for you?"
::

The first sentence says what will be true on Friday, in the customer's terms. The second offers two options he could stand behind. The third hands her a decision that was hers to make anyway.

Two options is the right number. A third one usually exists to make the other two look reasonable, and senior people can tell.

He kept the defect list in a doc and linked it at the bottom: "Details here if useful." She didn't open it.

## Why not just send the list

Because it asks her to judge engineering she can't judge. She doesn't know whether a webhook race is serious, so she'll either decide it's fine, which is how bad Fridays happen, or decide you're being overcautious, which is how you get a reputation. Translating risk into what the customer will see is the manager's job.

## Tell your own manager first

When the person is two levels up, your manager hears it before they do. One line is enough: "Heads up, I'm telling Corinne the Friday call should stay on the happy path. Here's what I'm sending. Anything you'd change?" Tomás's manager wrote back "send it." Some managers will offer to send it themselves. Let them, the first time, and watch how they do it.

> The pause after a clear recommendation is where senior people decide. Fill it with caveats and you take the decision back.

## What happened on Friday

Corinne replied in four minutes: "Can't move it, their CFO is joining. Happy path is fine."

On the call, the CFO asked to see what happens when a card fails. Corinne clicked it, and the customer's finance team saw ERROR_TEMPLATE_TBD in large type.

They signed three weeks later anyway. Corinne was short with Tomás for most of the following week, as if the warning had caused the error, and he let it go. At their next skip-level she said, mostly to herself, that she should have told the CFO no. She has asked him "what's true on Friday?" before every customer call since, and his last two estimates went up the chain without anyone rechecking them.

Saying it early and clearly didn't save the call. It bought Tomás a director who now asks him first, which is worth more to his team than one tidy Friday.

## If it comes up in a meeting

Use the same shape, shorter: "For Friday: the happy path works, failures don't yet. I'd keep it on the happy path. Okay with you?" Then stop talking.
`},
{
  no: 144, slug: 'i-got-the-reorg-advice-wrong', tag: 'Teams', date: '2026-11-09',
  title: 'I got the reorg advice *wrong*',
  plain: 'I got the reorg advice wrong',
  dek: 'In No. 121 I told you to announce a reorg the same day. A reader followed it to the letter. What happened, and what I’d say now.',
  dropcap: false, sign: 'With apologies to Bea,', related: [138, 137, 141],
  ps: 'If you followed No. 121 and it went fine, I’d still like to hear about it. Corrections should go both ways.',
  body: `
::was What I wrote in No. 121, in June
Tell the people whose roles change first thing in the morning, one by one, then announce to the whole team the same day. Every hour between the first private conversation and the group announcement is an hour for rumors.
::

I believed that when I wrote it, and half of it holds up. The other half cost a reader a good engineer, so this week is a correction.

## What happened

Bea runs engineering at a health-tech company, about thirty people across four teams. In July she split her largest team in two and moved its lead, Kofi, from the team he'd built to a new group working on claims data. She followed No. 121 closely. Kofi heard at 9:15, the team heard at 11, and the written note went out at 11:20.

Kofi was calm in the 9:15 conversation. He was calm again at 11, when he was expected to field his team's questions about a decision he'd known about for under two hours. He did it well. That evening he wrote to Bea that he had felt like a prop.

~ she read me that line twice.

## Where I was wrong

Same-day is right for most of the team. Rumors are real, and a gap of several days between the first private conversation and the announcement is where they grow. For the one or two people whose own job changes the most, same-day is wrong. They need time to have a reaction in private before they're asked to perform one in public.

Here is the order I'd give you now.

1. **Your manager and HR, a week out.** They'll know about the leave that's about to start, or the visa that depends on a title.
2. **The people whose role changes most, the afternoon before.** In person or on video, never in a group, and late enough in the day that they can go home afterward.
3. **The leads on affected teams, first thing the next morning.** Give them the answers before the questions arrive.
4. **The whole team, together, as soon as step 3 is done.** Partners and stakeholders get a short note straight after, with what changes for them and who to talk to now.

Step 2 is the change. One evening is enough. Ask the person to keep it to themselves for now, explain why, and tell them exactly when everyone else will hear. Most people hold that confidence when they know it ends at ten the next morning.

## The conversation itself

::script The first two minutes, revised
"I want you to hear this from me before anyone else, and with a night to think about it. From the 1st, the reconciliation work moves to a new group, and I'd like you to lead it.
I know that's not the team you built, and I know that matters.
I'll tell the team tomorrow at ten. Can we talk again at nine, once you've slept on it?"
::

Then let them react. Don't argue, and don't reopen the decision. You can say "I hear that" as many times as you need to.

## How it ended

Bea apologized to Kofi the next morning, and they spent an hour on what he wanted from the new role. He took it seriously. He hired two people and shipped the first version of the claims pipeline in September. In October he resigned to join a former colleague's startup. He told Bea the reorg wasn't the reason, though it was part of the timing.

I don't know what one evening would have changed. Probably not the resignation. Possibly the three months before it, which he described to her as "fine, but I never quite trusted the next surprise." That's the part I'd like back, on his behalf.

::try
If you have a change coming, list everyone affected and when they'll hear. Find the one or two whose job changes most, and give them a night.
::
`},
{
  no: 143, slug: 'your-calendar-is-a-strategy-document', tag: 'Delegation', date: '2026-11-02',
  title: 'Your calendar is a strategy document. *Read it like one.*',
  plain: 'Your calendar is a strategy document. Read it like one.',
  dek: 'Color-code last week by who benefited. Most new managers find their own name on 40% of it.',
  sign: 'See you next Monday,', related: [142, 139, 140],
  body: `
If someone handed you your team's strategy and it said "we spend 40% of our time on things only we care about, and 9% on the people we're responsible for," you'd want it rewritten. That document exists. It's your calendar from last week.

I ask every manager I coach to do the exercise below in their first month. It takes about twenty minutes and it's mildly embarrassing. It also changes how they plan more than anything else we do together.

## The exercise

Open last week, the one that actually happened. This week is still full of good intentions. Go through every block, including the ones you booked yourself to "focus," and color each one by a single question: **who benefited from this hour?**

- **Your team.** 1:1s, unblocking someone, reviewing a design doc with the person who wrote it, hiring for them.
- **Peers and partners.** Product syncs and planning with other teams.
- **Up.** Your manager's staff meeting, and the deck for the quarterly review.
- **You.** Tickets you took, code you wrote, "focus time" that went to your own work.

Total each color, and write the four numbers on a sticky note.

## What people find

The first-month numbers look remarkably alike from one manager to the next. Somewhere between 35 and 45% lands on "you," most of it individual contributor work they haven't let go of. Peers and partners take about a quarter. "Up" is small. And "your team" is often the smallest real bucket once you subtract the 1:1s that were really status meetings.

None of this means you're bad at the job. You were promoted for being good at the "you" column, and nobody mentioned that the columns had changed. The calendar is just where the old job is still visible.

> A plan says what you meant to do. The calendar is the only document that remembers what you chose.

## Read it like a strategy

Ask it the questions you'd ask of any strategy. Start with what it says you care about. If 40% of your hours go to your own tickets, your team learns that the manager's code is the most important code, and they start routing hard problems to you. That is exactly the trap.

Then look for what's missing: time to think about next quarter, or time with the quiet engineer who never books anything.

Finally, imagine a new hire who could see only your calendar. Whatever they'd conclude your job is, your team has probably concluded the same.

## Two small moves

You won't fix this by blocking four hours of "strategy" every Friday. Those blocks die first. Make two small moves and repeat the exercise in two weeks.

**Hand off one recurring "you" item.** The weekly dependency upgrade, or the service you're the only reviewer for. Give it to someone who'd grow from it. No. 142 is about doing that without hovering.

**Add one standing team block that isn't a 1:1.** A thirty-minute design review or an architecture office hour, where the team does the work and you mostly listen.

## The second read

Two weeks later, color the calendar again. Wren, a client who runs a payments team of six, went from 41% "you" to 22% in one cycle with nothing more than these moves. Her team's lead time improved, because the tickets she'd been holding no longer waited for the one evening a week she had free.

She also noticed the "up" column had grown. With fewer tickets she finally had time to write the weekly update her director kept asking for, and the director stopped pinging her for ad hoc status, which gave her back another hour. Calendars compound in both directions.

## About focus time

Plenty of new managers protect focus time and then feel guilty that it goes to code. Keep the block and change what it's for. A manager's focus time is for writing, like the promotion case or the feedback you need to think through. Those need an unbroken hour, and nobody else on the team can do them.

::try
Color last week's calendar by who benefited. Put the four percentages on a sticky note on your monitor, and pick one "you" item to hand off by Friday.
::
`},
{
  no: 142, slug: 'what-your-11pm-code-reviews-teach-your-team', tag: 'Delegation', date: '2026-10-26',
  title: 'What your 11pm code reviews *teach your team*',
  plain: 'What your 11pm code reviews teach your team',
  dek: 'I reviewed nearly every pull request on my first team, mostly at night. What that taught them, and the two-sprint handoff that fixed it.',
  sign: 'Go to bed,', related: [139, 143, 141],
  ps: 'Mateo is a staff engineer now and reviews more carefully than I ever did. He says the sticky note was a joke. It wasn’t.',
  body: `
It's 11pm. The house is quiet, and you finally have time for the thing you're good at. You open the review queue, find eight pull requests, leave careful comments on six and approve two. You go to bed feeling, for the first time all day, like you did real work.

I had that feeling most nights of my first year as a manager. I know what it was teaching my team because one of them eventually told me. Mateo, a mid-level engineer who rarely said much in meetings, wrote it on a sticky note at a retro: "we wait for Amara."

## What they learned

**That my review was the one that counted.** Other reviewers started approving with "LGTM, waiting on Amara." They stopped looking closely because I would. Review quality on the team went down while I thought I was raising it.

**That work waits for the manager.** A pull request opened at 2pm sat until 11pm. The engineer who opened it either switched to something else or waited, and cycle time went up in a way that never showed on my calendar.

The seniors were watching too. If the job looked like managing by day and engineering by night, several of them quietly decided they didn't want it. Two told me so a year later.

> My late reviews felt like extra help. To the team they were a queue with my name on it.

## Why it's hard to stop

Reviewing was the last place I still felt competent. I could see a problem, name it and fix it in ten minutes, and almost nothing else in the manager job gave me that. It's worth admitting you're partly doing it for yourself.

Your reviews are probably good, too, and that is what makes this hard. Deciding they don't matter won't work. You stop by making someone else's reviews matter more.

## The two-sprint handoff

**Sprint one: review in pairs.** Pick one or two people to own review for the area you've been covering. They review first. You review second and comment only on what they missed. Once a week, sit with them for twenty minutes and talk through your comments: what you look for, and why.

**Sprint two: they review, you read.** They approve. You read approved pull requests the next morning, during working hours, and raise only what's genuinely risky. Anything that's merely different from how you'd have done it goes to the weekly twenty minutes, or nowhere. (The different-or-wrong test from No. 139 does most of the sorting.)

~ say "different" or "wrong" out loud. it helps.

After that you're one reviewer among several, during the day, and your approval counts the same as anyone else's.

## Write down what you look for

Those weekly twenty minutes produce something worth keeping: a short list of what good review means on your team. Leave style to the linter and write down the judgment calls. "We check that retries are safe before we check naming." "Anything touching money gets a second reviewer." "If a migration can't be rolled back, the PR says so in the first line."

Sunniva, a client who leads a data platform team, turned her list into a one-page review guide pinned in the repo. Six months later a new hire told her it was the most useful document in onboarding. It was also what let her take two weeks off in August without the queue piling up.

## The evenings

When you stop reviewing at 11pm you'll have a few hours back, and you'll feel slightly lost. Some of that time should just be rest. If you do work in the evening, work on the manager job, like the feedback you need to think through or the plan for next quarter.

::try
Look at the last ten pull requests you reviewed. Count how many you reviewed outside working hours, and how many had no other real reviewer. Pick one area and one person, and start sprint one on Monday.
::
`},
];
