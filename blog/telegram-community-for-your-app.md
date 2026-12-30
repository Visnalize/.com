---
createdAt: 1798621377494
description: Set up a Telegram channel and group for your app, find the first members, get past the quiet weeks and turn chat into product feedback.
tags:
  - business
  - tips
---

# How to Build a Telegram Community Around Your App or SaaS

![Bugs topic in an app's Telegram group: a user reports a login loop and the founder ships a fix](/assets/covers/telegram-community-for-your-app.jpg)

_A bug report and its fix in the same thread_

A lot of indie products have a Discord server that nobody opens. The founder set it up on launch day, made nine channels, and the last message in most of them is still "welcome!" from March.

Discord isn't a bad tool. But if your users aren't gamers or developers, you're asking them to install one more app and learn how it works before they can report a broken button. Plenty of people already have Telegram on their phone, sitting next to the family chat, and a post from you shows up there like any other message.

It won't suit every product. If your customers live in Slack all day, go to Slack. For mobile apps, small SaaS tools and anything with users spread over several countries, though, Telegram is worth a try, and you can have it running this afternoon.

## Channel, Group or Group With Topics?

This is where people get stuck, mostly because Telegram uses three words for things that look alike.

|  | Channel | Group | Group with topics |
| --- | --- | --- | --- |
| Who posts | You | Everyone | Everyone, in separate threads |
| Good for | Releases, news | Small, chatty user base | Support, bugs and feedback side by side |
| Size limit | None | 200,000 members | 200,000 members |
| Gets messy when | It doesn't, but it can feel one-way | Two conversations run at once | You create more topics than people |

My pick for most products is a channel plus a group. You link the group in the channel's Discussion setting, and from then on every post gets a comment button and also lands in the group. People who only want release notes follow the channel. The talkative ones end up in the group without you having to send them there.

![How a Telegram channel and a linked discussion group work together](./img/telegram-community-for-your-app/channel-and-group.jpg)

_Channel posts also show up in the linked group_

If you're not sure you can keep both going, start with the group. An early product needs answers more than it needs an audience.

## Set It Up Before You Invite Anyone

Write the description for a stranger. One line on what the app does, one on what the chat is for, and a link to your site. Then pin a message with the basics, like how to report a bug, how fast you usually reply and what gets removed.

Topics come next. The group owner can turn them on in a group of any size, and four is plenty to start with:

- Announcements, where only you post
- Feedback
- Bugs, with a pinned example of a useful report (device, version, what you tapped)
- Off-topic

Spam will find you sooner than users do. Slow Mode limits how often each person can post, and Telegram has its own aggressive anti-spam filter, but that one only becomes available at around 200 members. Until then, a moderation bot that asks newcomers to tap a button takes care of most of it. If you'd rather write your own, know that a bot [doesn't see ordinary group messages by default](https://core.telegram.org/bots/features). You have to make it an admin or switch off privacy mode, or you'll spend an evening wondering why it ignores everyone.

Do one more thing on day one, because you can't do it retroactively. Telegram lets you create several invite links, name them, and see who joined through each. Make one for the app, one for the website, one for email and one for every launch post. In a month you'll know which of them was worth the effort.

![Named Telegram invite links for the app, website, email and launch post](./img/telegram-community-for-your-app/invite-links.jpg)

_One named link per source shows where people come from_

## Where the First Members Come From

Start with people who already use the thing. They have opinions, and they don't need convincing.

Put the link inside the app, but not on the first onboarding screen, where everyone skips it. Better spots are the settings page, the "something went wrong" screen and the moment right after a user finishes something for the first time. If your product has a Telegram bot, you can go further with a deep link such as `t.me/your_bot?start=settings`. The part after `start=` can hold up to 64 characters, enough to tell you which screen the person came from.

Then email your existing users. Keep it short, sign it with your own name and give one concrete reason to join, like voting on what gets built in January. Add the link to your changelog page too, since anyone reading a changelog is exactly who you want.

Product Hunt, Reddit and Indie Hackers come after that. Read each community's rules first, because some subreddits remove anything with an invite link in it. A post about a problem you solved, with the group mentioned at the end, usually goes down better than an invitation. You can also swap posts with another maker whose app sits next to yours. A habit tracker and a journaling app share users without competing for them.

## The Quiet Weeks

Now you have 30 members and nobody says anything. You post an update and it sits there with no reactions, and everyone who opens the chat sees that and decides not to be first.

Every new chat goes through this, so don't read too much into it. Ask questions people can answer in two seconds. "Any thoughts on the new release?" gets silence, while a poll with "dark mode or offline mode first?" gets taps, even from people who'd never write a sentence. Reply to every message yourself, by name, for as long as you can stand it. And before you open the doors, bring in five or ten beta testers and tell them honestly that you need them to talk.

Check that reactions are switched on in the channel settings as well, since you choose which emoji are allowed. Some founders want to see how a post looks with a bit of activity under it, so they try the free Telegram reactions from a service like [Nakrutochka](https://nakrutochka.com/en/free/free-telegram-promotion/free-telegram-reactions/) on an early post, and then get on with the polls and replies. That only changes how one post looks. Whether people start talking still depends on what you ask them and how quickly you answer.

## What to Post When There's No Release

Release notes are the easy part. Write them like a person ("the export button finally works on Safari, sorry") and link to the full changelog for anyone who wants the details.

Between releases, show what you're working on. Half-finished screens are fine, and so is a decision you're stuck on. Give the group early access to a feature a week before everyone else, which costs you nothing and gives people a reason to stay. Once a month, go through the feedback in public and say what you'll build, what you won't, and why. The "won't" list tends to start the better conversations.

One or two posts a week is enough. If something isn't urgent, send it silently so nobody's phone buzzes at midnight in another time zone. You can schedule posts too.

## Turning Chat Into Product Work

A lively group that never touches your backlog is a hobby. So give it jobs.

When you need testers for a build, ask there first. When somebody writes that the app saved them an hour, thank them and ask if they'd say the same in a store review. Ask for an honest one, and don't offer anything in return, because app stores don't allow paid reviews. When a bug comes in, reply with the ticket number, then come back to the same thread once it's fixed. People notice that second message more than the fix.

If you'd like members to bring friends, give each of your regulars a named invite link. You'll see who actually brings people, and you can send them a free month.

## Numbers to Look At

Telegram opens [channel statistics](https://telegram.org/blog/folders) once you have more than 50 subscribers. Before that, count by hand; it won't take long.

I'd look at four things once a week:

- Views per post compared with the number of subscribers.
- Replies and reactions per post, and which posts got none.
- New members by invite link.
- How many different people wrote something in the last seven days.

The last one matters most to me. A group of 80 where 15 people talk is in better shape than a group of 2,000 where you're the only one posting. Also check how many subscribers have notifications on. If that share keeps dropping, you're probably posting too often.

## Your First Week

On Monday, create the channel and the group, link them, and write the description and the pinned message. Set up topics and named invite links on Tuesday. Invite your beta testers on Wednesday and let them make some noise for a day or two before the link goes into the app and the email goes out on Friday.

Then stay around over the weekend and answer people. That part doesn't scale, and for now it doesn't have to.
