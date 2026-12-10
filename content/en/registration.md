# Redesigning Tote’s sign-up form

Taking sign-up conversion from 52% to 61%, past the 60% target.

_Role_

Junior UX Designer

_Team_

UX, Product, Development, BI, Acquisition

_Tools_

Figma, UserZoom, FullStory, Mixpanel

_Timeline_

2022

Try the prototype (mobile)

## Challenge

Two sign-up forms were live, each shown to half of new visitors: a multi-page form, which asked one question per screen, and a single-page version. The single page converted slightly better, but both were well below the 60% target. Working with the lead UX designer, I wrote the test scripts, analysed the results and designed the new forms.

## Solution

I redesigned both forms with account details first, so returning customers find out straight away that they already have an account. Password rules now show before people start typing. We then A/B tested a single page against three short steps, and the three-step form went live.

## Impact

61.49%

Sign-up conversion with the three-step form, up from 52.27% and past the 60% target

40s → 3s

Average time before returning customers find out they already have an account

## Starting point

When the project started, a multi-page form and a single-page version had been running as an A/B test on mobile web and desktop for two weeks. Whichever one people got, only about half of those who started signing up finished, well short of the acquisition team’s 60% target.

A. Multi-page

50.88%

B. Single page

52.27%

_60% target_

**A. Multi-page**

One question per screen, across 10 screens.

**B. Single page**

Every question on one page, in sections.

Internal company data showed a second problem: many people signing up already had an account, and only found out part-way through.

4/10

People starting sign-up who already had an account

40s

On average, before returning customers found out they already had an account

#### Goals

From the brief

_1_

Reach the 60% conversion target

_2_

Decide which layout works best: single page or multi-page

Agreed with the product manager

_3_

Make sign-up easy for everyone, on mobile and desktop

_4_

Keep only the questions the account really needs

## Testing with users

I ran two unmoderated remote tests on UserZoom: 12 people in the first and 10 in the second, split equally between desktop and mobile and aged 18 to 59. Signing up isn’t specific to betting, but everyone we recruited already bet online, mostly on football and horse racing.

### Round 1: what people said vs what they did

Half the participants used the single page and half the old multi-page form. Every one of them rated it 7 out of 7 for ease, but the recordings told a different story.

| What we saw | What I recommended |

|---|---|

| Password rules didn’t show which ones had been met | Show the rules clearly before people type |

| 10 of 12 picked a marketing option, not realising it was optional | Say that preferences can be changed later in settings |

| Only 3 of 12 noticed the progress bar | Make it stand out |

| 3 of 6 people on the multi-page form were frustrated that autofill didn’t work | Lean towards a single page, where autofill can fill every field at once |

### Round 2: three competitors

This time, participants signed up on the live sites of three UK competitors, each built in a different way.

#### 888 Sport

Three steps, personal details first

#### Ladbrokes

Three steps, account details first

#### BetUK

Every question on one page

| What we saw | What I recommended |

|---|---|

| 888 Sport’s occupation question felt irrelevant | Remove it from Tote’s flow |

| 888 Sport and Ladbrokes didn’t say what steps 2 and 3 were | Name each step |

| Ladbrokes told people on step 1 that they already had an account | Put account details first |

| BetUK’s single page felt quicker | Keep a single page as an option and test it |

People were split down the middle: 5 preferred a single page and 5 preferred steps. So I designed both layouts, and we A/B tested them to find out which worked better.

## Design process

I started on paper, sketching three things: how to show progress, what goes in the header, and how people move between steps.

**Progress bars**

Work for both layouts

_Percentage bar on the single page, fixed to the top_

_Percentage bar on the multi-page form_

_Subtle bar with no percentage, for either layout_

**Step indicators**

Only for the multi-page form

_Step bars with arrows_

_Numbered circles_

_Side step tracker_

**Showing progress**

The three-step form uses numbered circles, so people can see how many steps there are. The single page has no steps, so it uses a percentage bar fixed to the top that fills as people scroll.

**The header**

Early sketches kept the Join and Log in buttons in the header. A Join button makes no sense while you’re already joining, so I replaced them with a close button to keep people focused. Returning customers can still log in from step 1.

**Moving between steps**

I introduced labelled Back and Continue buttons rather than arrows. Arrows on their own are easy to misread, while a label says exactly what will happen.

## Testing the redesigns

The new three-step form and the new single page then went head to head in an A/B test on mobile web and desktop, with real traffic for four weeks. Both beat the 60% target, but the gap was too small to call. The product team, backed by the acquisition team, chose the three-step form and monitored it after launch.

A. New three-step

61.49%

B. New single page

60.94%

_60% target_

**A. New three-step**

Three named steps: account, personal details and marketing.

**B. New single page**

The same questions in the same order, on one page.

## What shipped

The three-step form went live on mobile web and desktop. These are the three changes that came from the research.

**Three named steps**

Account, personal details and marketing, each on its own screen. Numbered, labelled steps replace the progress bar that most people missed.

**Account details first**

Email and password come first, so returning customers find out on step 1 that they already have an account, not step 6 as on the old form, and can log in from the same screen.

**Rules shown up front**

Password requirements sit under the field before people start typing, and each one ticks off as it’s met.

## Results

61.49%

Sign-up conversion with the three-step form in its four-week A/B test, past the 60% target. The new single page reached 60.94%, and the old forms 50.88% and 52.27%.

40s → 3s

Average time before returning customers find out they already have an account. With the old forms it was 40 seconds; after launch, Mixpanel showed 3.

## Next steps

After launch, FullStory flagged rage clicks on the step circles: people tapped them to go back, and nothing happened. Making them clickable would be a low-effort quick win, so it’s the first thing to look at.

The bigger opportunity is the 4 in 10 people who start signing up when they already have an account. The redesign tells them sooner, but it doesn’t stop them starting. The next step is to find out why they end up on the sign-up form instead of logging in.

## What I learned

Ratings don’t show you where people struggle. Everyone rated the old forms 7 out of 7, but the recordings showed exactly where they fell short. Since then, I always watch the recordings rather than relying on ratings.

It was also my first time reviewing a build against my designs, and I learned to talk to developers in their terms.

## What I’d do differently

In the competitor test, participants signed up on live sites, so I asked them to use made-up details and stop before the final button. Some went ahead anyway. Next time I’d make that rule its own step and check it was understood before they started.

## Want to talk about this project?

I’m happy to walk you through the research and the final design. My contact details are below.

_Previous project_

Making Stayers Club progress visible

_Next project_

Rethinking multi-city booking for Iberia
