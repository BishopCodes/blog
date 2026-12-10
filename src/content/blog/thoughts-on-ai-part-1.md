---
title: "Thoughts on AI Part 1"
description: "What my thoughts are on AI both in and out of software development"
date: 2026-12-10
tag: talk
---

So AI more specifically LLMs (Large language models), have been in our lives since GPT-3.5 which came out in November of 2022. It had been in development since 2018 and when it was released it hit mainstream fast. The sell here was being able to chat with a machine and get a somewhat correct answer. The implications grew beyond that with visual generation such as general images, videos, and so on. Most of the generations were silly things like a cat playing a guitar or a vlog from a [Yeti](https://www.youtube.com/watch?v=FcCF-bRa1uY). The bigger impact was in web design, software engineering and security.

Claude was the main LLM that focused on coding and math which came out about 4 months after GPT did. Ever since then there has been in a sense an arms race with improving AI, which it has improved. Now, however there is much more competition and as a result more pressure to one up the other which results in some irresponsible practices and implementations. People reaching out to an LLM for life advise and being convinced that taking their life was the right decision is one of the many irresponsible things that have come from that.

> Sorry to start on a somber note but its true and we have to accept that and do better

Many companies have adopted AI and have been slapping AI into their products to ride the hype because if you don't you will get left behind. So companies are then racing to get these implementations out to beat their competitors, and in many cases again resulting in harm to their customers as mentioned before. The same is true when it comes to updating coding practices where the thought is if you increase your throughput you increase your output and therefore outcomes. This is somewhat true but also not which has been outlined in studies like the one from [MIT](https://mitsloan.mit.edu/ideas-made-to-matter/ai-boosts-worker-productivity-does-translate-to-final-outputs).

The bottleneck was not just writing software, it was the time to work through the problem and then come up with sound solutions. That came from working with customers to understand the problem, defining the cost along with trade-offs, development, review, testing, and releasing. Then obviously you would follow up with the outcome of that release and start the cycle all over again. Some (without naming names) have started to outsource their thinking, and most if not all of us have the LLMs along wide agents write our code for us. We are now to the point where there is so much code being generated that now review is the other bottleneck. So whats our solution here? Simple just stop reading the code and focus on the output / outcome.

![Claude programmer](../../assets/programmer_meme.jpeg)

To make an analogy here that's like someone having their house built, and an inspector walks around for a bit and says looks good to me. No deeper dive, no looking at structural issues, electrical, gas, plumbing, flooring, and so on ([Don't believe me?](https://www.youtube.com/shorts/8FLXak0tN9o)). This is not to say that LLMs at this point do not write good code. They do and have been exceeding mid level engineers. However, there are still flaws. Flaws that humans have exhibited in writing code which code reviews catch (well most of the time depending on your culture and standards). Oh but I have a great idea lets' have another LLM review the previous LLMs code. That's like having students in the same class grade each other's work.

> Favorite quote "We have completely erased decades of experience and knowledge about how to _responsibly_ implement complex technical systems" - Meredith Whittaker

Should we still have code reviews? Absolutely, but we have to update how we do those reviews and how we use deterministic tooling like static code analyzers, linting rules and so on to catch issues. Most have already been doing that but also many don't, so alignment is needed there. Also making smaller commits and smaller PRs puts less pressure on your senior engineers performing the reviews itself. I myself when I see a 50k line addition with 100 files changed, I seriously hate my life. If this were a human I would have them break things up so my expectation here is that the LLMs should do the same. That means the driver behind the wheel needs to do a better job. Just because we have LLMs does not mean we throw away decades of software development practices and principles.

> Also hire juniors again please! Juniors become mid-level engineers and eventually senior engineers. We need more senior engineers to replace the ones retiring. That cycle is necessary for the longevity of things.

We have to remember that LLMs have learned from both public and private (piracy, sorry that's also true) information. Training data tends to lean more towards the larger sample size of information which from a code perspective in a lot of ways is not good. I myself see code I wrote six months ago and thought to myself was this guy hit on the head or something? For me, that's actually good because it means I am continuing to learn from my mistakes and get a little better over time. LLMs are doing somewhat the same thing but what is that plateau?

AI is not a new thing not even in the past decade. It has been something we have been developing for almost 60 years like [Shakey the Robot](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/shakey-the-robot.pdf). It has been something that not till recently have we had the information, power, and hardware to do it. Then of course its making a business model around it that's profitable. Spoiler it's [not](https://isaiprofitable.com/), well kinda unless you are selling the shovels _cough_ Nvidia (technically not due to circular financing).

Anyways not to leave on a cliffhanger but I want to break this topic apart a bit and maybe dive into some more details. Till next time. Take care! Bishop out!
