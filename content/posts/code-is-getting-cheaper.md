+++
title = "Code Is Getting Cheaper. Engineering Is Getting More Valuable."
date = 2026-12-25T02:29:00+01:00
summary = "As AI agents write more code, how do engineers keep a temporary shortcut from becoming a permanent part of the architecture?"
keywords = ["AI coding agents", "software engineering", "software architecture", "code review"]
+++

We’ll never go back to writing code the way we used to.

For me, 2026 was a year of transition. The way we work with agents has changed so quickly that I’d have a hard time telling you how we’ll build software three years from now. I’m confident, though, that agents will write more and more of our code.

I think a lot of us felt we were doing more valuable work when we wrote the code ourselves. I know I did. There was a certain satisfaction in finally tracking down and fixing a bug you’d spent hours on. These days, an agent often finds the bug and fixes it. Even when we’re the ones directing the work, it doesn’t quite feel the same.

And yet I can’t think of a time in my career when my technical knowledge and experience have been worth more.

Much as I miss that feeling, I don’t see us going back to spending weeks on a refactor we can now finish in a few hours. When your competitors are running, you can’t afford to walk.

The temptation is to adopt every new tool just to keep up. I’d rather understand what makes a tool useful, take the parts that solve a problem we actually have and work them into our own development process.

Take that refactor. The question I’d ask first is what problem we expect it to solve. The answer might save us the trouble of doing most of it. For a long time, the bottleneck was how much code we could write. These days, writing the code often takes less time than deciding what to build.

With several agents working in parallel, we have to make some of those decisions much earlier. You can give each agent a well-defined task and still end up with changes that don’t fit together. Someone has to decide how to split up the work and which interfaces to agree on up front.

I think software engineers are going to spend more of their time doing work we’ve traditionally associated with architects and engineering managers. You can be the only engineer on a project and still have quite a bit of work to delegate and coordinate.

I often wonder how well we can stay on top of a codebase that’s changing this quickly. On large projects, none of us knew every line of code to begin with. Reading unfamiliar code in a pull request doesn’t particularly worry me, even if an agent wrote all of it.

What worries me is opening the project a month from now and realizing that, one PR at a time, the architecture has changed without my noticing.

That can happen even when the agent writes perfectly good code. Say we have two modules we’ve deliberately kept independent. Halfway through a refactor, we decide to let one depend on the other temporarily. The next time an agent looks through the codebase to see how we’ve solved a similar problem, it finds that code and follows the pattern. A few PRs later, our one exception has become the standard way of doing things in that part of the codebase. All our tests are still passing.

You can see the dependency in the code. Where does it say we agreed to remove it as soon as we finished the refactor?

I’d expect an experienced engineer to catch the problem while reviewing the second PR. Where their experience really shows, though, is in the first one.

In that first PR, we can document why we need the exception and when we’ll remove it. We can also add a build check that allows that one import and flags any new ones across the same boundary. When the refactor is done, we delete the import and tighten the check.

This has changed how I think about documentation. We can usually describe a project’s architecture in a few sentences. Explaining how we got there, which trade-offs we made and where we’re willing to make exceptions takes considerably more work.

If we keep leaving the same comment on one PR after another, it’s worth looking at what we’ve told the agent about the project. Of course, if we turn every review comment into a rule, pretty soon the rules themselves become a problem. Part of the job now is knowing when to fix the code in front of us and when to fix the system that produced it.

I think it’s very likely we’ll eventually automate code review entirely. Some companies may already have done so for certain kinds of changes.

Today, though, I still want at least one person to review every PR thoroughly before we merge it. AI already catches mistakes in review, but we make the call on whether the code is ready. We’re responsible for the PRs we open.

That’s one reason we still need to keep up with the platforms we build for. Say the latest release of a framework includes a new API that solves the very problem I’ve handed off to an agent. If the model doesn’t know about that API, it might write a perfectly good implementation of something the framework now gives me for free. If I’ve missed that release too, I might approve the whole thing.

I don’t buy the argument that AI makes technical knowledge less valuable. With AI, a less experienced developer can tackle a major refactor or design a system they’d have struggled to build on their own a few years ago. I think that’s a big deal. We’re also giving the same tools to an engineer who’s spent years working on systems like that and has seen how those decisions play out.

At this rate, a few months from now we won’t even be using the same model. When I switch models, I don’t want to have to explain years of architectural decisions all over again. The system we use to pass those decisions on to agents needs maintenance just as much as the codebase does.

Going into 2027, one of the things I’m most interested in as a software engineer is building the system that writes the code. A few years ago, I never thought I’d say that.

Once we build an architectural decision into that system, every agent working on the project can act on it. If we make the wrong call, they’ll act on it just as quickly and at the same scale.

The cheaper it gets to write code, the more weight each engineering decision carries. That’s why engineering is getting more valuable.
