// Monday Notes, issues 141–137. Mini-markup is documented in scripts/gen-posts.mjs.
export default [
{
  no: 141, slug: 'feedback-youve-sat-on-for-six-weeks', tag: 'Conversations', date: '2026-10-19',
  title: 'Feedback you’ve sat on *for six weeks*',
  plain: 'Feedback you’ve sat on for six weeks',
  dek: 'One real conversation, line by line: what Theo said, what Lena said back, and why it only half worked.',
  sign: 'Talk soon,', related: [145, 147, 139],
  body: `
There's a piece of feedback you've been meaning to give. You almost said it in a 1:1 three weeks ago and talked about the roadmap instead. You're waiting for the right moment, or one more example, or for the person to have a better week.

It's getting harder the longer you wait. Every week, the question in the other person's head moves from "why are you doing this?" toward "why didn't you tell me?", and the second one is much harder to answer.

So instead of advice, here is one real conversation, with names and details changed.

## The situation

Theo manages a team of eight. His senior engineer, Lena, had a design review problem. She was usually right on the substance, but she'd started rewriting other people's designs in the comments, sometimes overnight. Two mid-level engineers, Ada and Sam, had stopped putting their names on design docs. They'd ask Lena to "take a first pass" instead.

Theo noticed in March. We talked about it in May.

## Cutting it down

We spent twenty minutes preparing, and most of it was cutting. His first draft had five points, a theory about why Lena was doing it and a paragraph about team culture. We got it down to what he had seen and what it had caused.

- **What he saw:** "In the last three design reviews, you rewrote large sections of the doc in the comments, including the storage section of Ada's proposal."
- **What it caused:** "Ada and Sam have both stopped writing first drafts. They're asking you to start them."

The theory went. Theo didn't know why she was doing it, and guessing would have turned the conversation into an argument about her motives.

## The conversation

Theo asked for fifteen minutes at the start of their regular 1:1, so it wouldn't feel like an ambush or hang over the whole meeting.

::script How Theo opened
"Before the rest, there's something I should have raised a while ago, and I'm sorry I didn't.
In the last three design reviews you've rewritten big sections in the comments, including the storage section of Ada's doc.
Since then Ada and Sam have stopped writing first drafts. They're asking you to start them instead."
::

Then he stopped. He didn't soften it or reach for a second example. He waited.

Lena was quiet for a while, then said: "I thought I was helping. The storage section was wrong." Theo said: "It probably was. You're usually right about that stuff, which is sort of the problem. They've decided it's faster to let you write it."

This is where most feedback conversations go sideways. The person defends the substance and the manager argues the substance back. Theo agreed with what was true and went back to what it had caused.

~ agree with what's true. stay on the impact.

Then he made his request as a question: "I'd like you to review for risks and leave the rewriting to the author. What would make that hard?"

Her answer was useful. When she only left questions, she said, people took days to respond and designs stalled, so she'd started rewriting to save time. They agreed she'd leave questions, and if something was blocking, she'd pair with the author for thirty minutes instead of rewriting it alone.

## Afterward

Theo sent her a short note that afternoon: "Thanks for hearing that, and for the point about stalls. Let's try pairing for the next two reviews and compare notes." Two weeks later Ada wrote the next design doc herself, and Theo mentioned it to Lena, unprompted. Feedback that comes up again feels like a shared project. Feedback that never comes up again feels like a complaint.

## The part that didn't work

In July the team hit a deadline, and Lena rewrote Sam's migration plan overnight. Theo had to have a second, shorter conversation. It was harder than the first, because now it was a pattern. She agreed again, and then asked whether she could move to the platform team, where design review is the actual job.

She moved in September. Ada and Sam both write first drafts now. Theo still isn't sure whether he lost a senior engineer or put one in the right seat.

I'm telling you the ending because it's the usual one. One conversation rarely fixes a habit. What it does is start a record, and the second conversation is easier to have because the first one happened.

::try
Write down the feedback you've been sitting on as two sentences, what you saw and what it caused, then add one request. Book fifteen minutes at the start of your next 1:1 and open with "There's something I should have raised a while ago."
::
`},
{
  no: 140, slug: 'writing-a-promotion-case-that-survives-calibration', tag: 'Careers', date: '2026-10-12',
  title: 'Writing a promotion case that *survives calibration*',
  plain: 'Writing a promotion case that survives calibration',
  dek: 'A reader’s case came back “not yet” twice. Her first paragraph, and the rewrite that passed.',
  dropcap: false, sign: 'Good luck in calibration,', related: [139, 138, 143],
  ps: 'Before you submit, give the case to a manager who doesn’t know your engineer. Ask them to read it in two minutes and guess the level. Wherever they hesitate, the committee will too.',
  body: `
::letter An engineering manager at a fintech, five reports, eighteen months in
My strongest engineer has been doing senior work for two quarters. Her case has come back "not yet, needs more evidence of scope" twice. Everyone on the team agrees she's there. What is the committee seeing that we aren't?
::

Probably nothing about your engineer. A calibration committee reads the document in front of it, quickly, alongside thirty others, and most of the people in the room have never met the person it describes. When a case everyone believes in comes back "not yet," the problem is usually on the page.

I asked this reader for the first paragraph of her draft. Here it is, with her permission and with the engineer renamed Yusuf.

::was Her first paragraph
Yusuf is a strong technical leader and a great communicator who consistently goes above and beyond. He has been proactive in driving the ledger migration and is a valued mentor to newer team members. He is ready for Senior.
::

Every phrase in that paragraph is an opinion. A committee has no reason to trust your opinion over anyone else's, and "goes above and beyond" turns up in about a third of the cases they read that day.

## Who reads it

Picture the reader honestly: a director from another org, on case nineteen of thirty-two, with the level guide open in another tab. They read the first paragraph closely and skim the rest for evidence that matches the guide.

~ write for case nineteen

## Make the first paragraph do the work

The opening should let someone approve the case without reading further. It needs a claim, the strongest evidence in one line, the scope stated plainly, and a comparison with people already at the level. Managers leave out the comparison most often, and committees care about it most, because calibration exists to keep levels consistent.

::script The rewrite
"Yusuf has been operating at Senior for two quarters.
He led the ledger migration end to end, across three teams, with no customer-facing incidents.
His work now shapes the payments platform as a whole, beyond our team's services.
His scope and independence match the Senior engineers on the platform team today."
::

## Swap adjectives for what made you think them

Go through the rest of the draft and highlight every adjective. Replace each one with the thing you saw.

- "Strong technical leader" becomes "wrote the migration design, ran the review with three teams, and settled the disagreement over dual writes."
- "Proactive" becomes "noticed reconciliation drift in August, before anyone asked, and built the alert that now catches it daily."

## Borrow their headings

Use the headings from your company's level guide, in the same order and with the same words. If the guide says "Scope," "Technical judgment" and "Collaboration," those are your headings. It feels mechanical. A reader who doesn't have to do the mapping is a reader inclined to agree.

## Name the gap first

Every case has a weak spot. If you don't mention it, someone in the room will, and then it becomes the conversation. Address it in one line, with what's true and what's next: "His cross-team work is one project so far. He's leading the second, the refunds rewrite, from November." Committees are comfortable approving a trajectory.

## What happened

The reader rewrote the first paragraph, swapped eleven adjectives for eleven examples and added the comparison line. Same engineer, same work. The case passed this month without discussion.

If the person you're promoting is also the one now doing your old job, No. 139 is about that relationship.
`},
{
  no: 139, slug: 'your-best-engineer-wants-your-old-job', tag: 'Delegation', date: '2026-10-05',
  title: 'Your best engineer *wants your old job*',
  plain: 'Your best engineer wants your old job',
  dek: 'Growing someone into the work you were best at, without turning it into a contest.',
  sign: 'See you next Monday,', related: [142, 143, 140],
  body: `
When you became a manager, someone had to take over the work you used to do. Often it was the strongest engineer on the team, and often they wanted it. Now they're doing your old job and you have opinions about how. Strong ones.

This is one of the stranger parts of the first year. You're responsible for growing someone into exactly the role you were best at, and every instinct tells you to correct them toward doing it your way. Do that too much and you'll either flatten them or start a competition.

## Two ways it goes wrong

**The shadow lead.** You hand over the work but keep the decisions. They run the design review and you have the final word. They plan the sprint and you quietly reorder it. On paper they're the tech lead. In practice they're your deputy, and they know it.

**The vanishing act.** Worried about being the shadow lead, you step all the way back with "it's yours now" and no opinions at all. They make a call you'd have made differently, it goes badly, and they learn that you watched it happen without a word.

## Write down what you're handing over

Most of the friction comes from being vague about what "your old job" includes. Write it down. A split that works for most teams:

- **Theirs now.** Technical design inside the team, code review standards, sprint-level sequencing. You give input. They decide.
- **Theirs, with you as a sounding board.** Cross-team technical agreements, anything affecting on-call, choosing between two big approaches. They decide, after talking to you.
- **Still yours.** Staffing, priorities between projects, any commitment to someone outside the team.

Agree it with them. It will feel overly formal, and it removes most of the "should I have checked with you?" moments.

## Different or wrong

You will watch them make decisions you wouldn't. Before you say anything, sort each one into one of two boxes: **different** or **wrong**.

Different means you'd have done it another way, but theirs works. Leave it, or bring it up later as "here's how I used to think about this; curious how you see it." Wrong means real harm, like data loss, an outage or a promise the team can't keep. Raise it quickly and privately, as a question first: "What happens to the in-flight writes during the cutover?"

Most new managers find that nine in ten of the things bothering them belong in the first box.

> Give them the history and let them make the call. Most of the time they land where you would have, for reasons of their own.

## Hand over context

What you had that they don't is context: why the payments service is shaped the way it is, and which team will push back on schema changes. Hand that over generously, without waiting to be asked. When they're about to make a significant call, offer twenty minutes of history with no recommendation at the end, then let them decide. When they land somewhere different, they often have a reason you missed.

## Say the awkward part

At some point, say it out loud: "You're doing a job I used to do, and I care about it a lot. If I ever start acting like it's still mine, tell me."

Carla, a client who manages a search team, said this to her tech lead, Owen, and got an immediate, slightly embarrassed reply: "You re-ran my load test last week. I saw it in the logs." They laughed, and she stopped. Six months later Owen was running architecture review for the whole org.

## When it's working

People stop bringing technical decisions to you and take them to your tech lead. Many new managers feel a small loss at that point. Notice it, and then notice what it means: you built someone who can do the thing you were best at, which leaves you free for the job you actually have.
`},
{
  no: 138, slug: 'the-managers-manager-week-one', tag: 'Careers', date: '2026-09-28',
  title: 'The manager’s manager: *week one*',
  plain: 'The manager’s manager: week one',
  dek: 'Inheriting two leads at once. What to change in month one (almost nothing) and what to learn (almost everything).',
  sign: 'Until next week,', related: [137, 140, 139],
  body: `
You've been promoted again. Instead of a team you have two, and between you and the engineers there's now a layer of managers. Maybe one of them is new. Maybe one of them wanted your job. Either way, the instincts that made you a good first-line manager are about to get you into trouble.

The biggest is the urge to fix things in week one. You'll see problems immediately, like a standup that runs long or an on-call rotation that's clearly unfair, and you'll know how to fix all of them. Wait.

## Why almost nothing should change

When you manage managers, every change you make directly is made over someone's head. Rearrange their standup and you've told their team that the real decisions come from you. Their authority drops a notch, and it takes months to rebuild.

You also don't know yet why things are the way they are. The long standup might be the only hour two time zones overlap. The backlog might be a mess because the product manager just left. Things that look broken from outside often have a history that makes them sensible.

~ every odd thing has a reason. find it first.

## What to learn instead

Use the first month to build two pictures, and write both down.

**How each manager works.** What do they spend their week on? What do they think their team's biggest problem is, and what do they think yours is? Where do they want help, and where do they very much not?

**How each team sees itself.** Hold short skip-level conversations with everyone, asking the same two questions each time: "What's harder than it should be?" and "What do you wish your manager's manager knew?" Tell each manager you're doing this, and why, before you start.

Separately, ask your own manager what good looks like for these teams in six months, and what would worry them.

## The first 1:1 with each manager

Keep it about them, not the teams.

::script Questions for the first 1:1
"What about your team are you proudest of right now?
What would you change with more time or headcount?
How do you like to get feedback, and how do you like to be checked in on?
What did your last manager do that helped? What didn't?"
::

The last question is the most useful. The answer will tell you more about what they need from you than weeks of watching.

## If one of them wanted your job

It happens often, and pretending otherwise makes it worse. Raise it once, early and privately: "I know you were in the running for this role. I'd rather talk about that openly than have it sit between us. How are you feeling about it?"

Then listen. Don't defend the decision or promise a future you can't deliver. What helps most is showing, over the following months, that you'll invest in their growth and credit them for visible work. People can work very well for someone who got the job they wanted, as long as that person clearly isn't threatened by them.

## When something can't wait

Some problems can't wait a month, like someone being treated badly or a reliability risk nobody owns. Act on those, through the manager whenever you can. "I'm worried about the on-call load on Raj. What's your read, and what would you like to do?" The fix stays in their hands and still happens.

## At the end of month one

Write a short note to each manager covering what you've learned and what you'd like to work on together next quarter. Let them correct it before anyone else sees it, then share a version with your own manager. That way the first changes you make are ones you agreed on together. If either of them has a hiring push coming, No. 137 is a good place to start.
`},
{
  no: 137, slug: 'hiring-loops-that-dont-waste-anyones-afternoon', tag: 'Teams', date: '2026-09-21',
  title: 'Hiring loops that don’t waste *anyone’s afternoon*',
  plain: 'Hiring loops that don’t waste anyone’s afternoon',
  dek: 'Cutting a six-hour interview loop to four without losing signal, and the one thing that went wrong when a client did it.',
  dropcap: false, sign: 'See you next Monday,', related: [138, 144, 140],
  ps: 'If you run a loop like this, I’d like to see your rubric. Reply with it and I’ll share the best ones, anonymized, in a future issue.',
  body: `
Most first-time managers inherit an interview loop. Someone who has since left designed it with six interviews because six felt thorough, and two of them ask roughly the same questions. Candidates spend an afternoon on it, your engineers spend a combined twelve hours per candidate, and at the debrief everyone's opinion rests mostly on one interview anyway.

You can usually cut a six-hour loop to four without losing real signal. Sometimes you gain some, because a shorter loop forces you to decide what each interview is for.

## Start with what you need to know

Before touching the loop, write down what you need to learn to make a decision. For most engineering roles the list is short:

- Can they write working code in reasonable time?
- Can they reason about a system bigger than one function?
- Can they work with people when it's hard?
- Do they want this job, on this team?

~ four questions. not eleven.

Now map each current interview to one of those. The usual pattern: two interviews test the first question, one tests nothing in particular ("culture," "general"), and nothing tests the last.

## A four-hour loop

Here's the shape I suggest as a starting point.

1. **Coding, 60 minutes.** A realistic problem in their language with a working environment, like extending a small existing codebase. How someone reads unfamiliar code tells you more than how they write fresh code on a whiteboard.
2. **System design, 60 minutes.** Pitched at the level you're hiring for. Mid-level candidates design a feature inside an existing system. Senior candidates design the system.
3. **Working together, 45 minutes.** Behavioral and specific: "Tell me about a time a design you proposed was rejected. What happened next?" Two interviewers, one asking and one taking notes.
4. **The hiring manager, 45 minutes.** That's you. Spend half of it answering their questions honestly and the other half understanding what they want from their next role.

> If two interviews would produce the same note, you only need one of them.

## Rubrics before candidates

The biggest improvement to most loops is writing down, before you meet anyone, what a strong, mixed and weak answer looks like for each interview. Short descriptions work better than a score from one to five.

"Strong: asks about the existing tests before changing anything, makes a small working change, then extends it. Mixed: gets it working but rewrites more than needed. Weak: doesn't run the code before submitting."

Interviewers become more consistent with each other, and debriefs get shorter, because people argue about evidence instead of impressions.

## The debrief

Ask every interviewer to submit written feedback before the debrief, without reading anyone else's first. In the room, start with the interview that produced the weakest signal and ask what would have changed their mind. Keep it to thirty minutes. If you can't decide in thirty, you probably don't have enough signal, and the honest next step is a follow-up conversation.

## The candidate's afternoon

Send the schedule two days ahead, with the format of each interview and the names of the people they'll meet. Leave ten minutes between interviews, and give an answer within three working days either way.

Nadia, a client hiring for a mobile team, cut her loop from six interviews to four and committed to a decision within three days. Her offer acceptance rate went from about half to most, and two candidates mentioned the process in their acceptance notes. Her engineers got back eight hours a week during the hiring push.

One thing went wrong. Without the second coding round, she hired a senior engineer who interviewed well and then struggled with the team's codebase for his first two months. In the spring she added a short, paid take-home for senior roles only. She still thinks four interviews is right for her team. She's less sure it's right for every team.
`},
];
