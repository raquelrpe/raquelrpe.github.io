# Making Stayers Club progress visible

Helping racing customers see whether their bets count towards Tote’s weekly loyalty scheme

_Role_

UX/UI Designer

_Team_

UX, Product, Engineering, Marketing, Compliance

_Tools_

Figma, Google Analytics, Miro, UserTesting, FullStory

_Timeline_

Mar–Dec 2024

_Try the prototype_

## Challenge

Stayers Club was Tote’s weekly loyalty scheme for horse racing. Customers opted in, placed six qualifying bets in a week and earned free bet credit the following week. But once they’d opted in, nothing in the journey showed their progress. They couldn’t tell if their bets were counting, so some bet extra or contacted Customer Care to check.

## Solution

I put progress where customers bet. A tracker at the top of the betslip shows how many qualifying bets they’ve placed and how many days they have left that week, and a Stayers Club tick next to Place Bet shows whether the bet will count. The bet receipt tells them the moment they qualify. I also cut the promotion page to about a third of its length on mobile web.

## Impact

83%

Fewer “did my bet count?” contacts, per opted-in customer

≈1/3

The length of the promotion page on mobile web, compared with the original

## Starting point

For the business, Stayers Club worked. Tote’s internal data showed that customers who joined and qualified brought in the most revenue per active customer. But once they’d joined, customers couldn’t easily tell where they stood.

8%

Of opted-in customers contacted Customer Care to check their bets

Average, January–March 2024

Stakeholders asked us to improve the journey, with a goal of 10% more customers opted in and qualifying. That gave us two questions:

**1.**

**How might we get eligible customers to join?**

**2.**

**How might we make sure those who join know their bets count?**

Only the work for the second question shipped, so that’s what this case study follows.

## Journey audit

I audited the original journey and found that once a customer had opted in, nothing changed. There was no progress and no sign that a bet had counted towards the scheme.

The promotion page that explained the scheme was long and text‑heavy, so even the rules were hard to check.

Not knowing whether a bet had counted meant some customers bet extra just to be sure, contacted Customer Care, or went back through their bet history counting which bets had qualified. For the business, that meant avoidable queries, and extra bets that helped short-term revenue in a way that wasn’t good for customers.

_The original journey on mobile web, from the homepage banner, through opting in, to placing a qualifying bet._

## Other loyalty schemes

I started by looking at how other loyalty schemes show progress, inside and outside betting. Three things stood out. Sky Bet Club spells out the target and shows progress right in the betslip, Asda tells you how close you are and how long is left, and Costa’s stamp card fills towards a reward you can see.

#### Sky Bet Club

Target, progress and days left, right in the betslip

#### Asda

A segmented bar and “3 days left” show progress and urgency together

#### Costa

A numbered stamp card filling towards a reward you can see

## Design process

I sketched ideas for mobile web and desktop together, then worked out what progress should look like and where it should live.

_Marketing’s banner, where each reward was already a ring_

_Sketch_

_Wireframe_

_Tested design_

**Rings, not a progress bar**

A progress bar was the obvious choice, but Marketing’s banners already showed each reward as a ring. Turning those into live trackers kept the scheme recognisable and on brand.

**Progress inside the betslip**

Customers see their progress at the moment they place a bet, and it updates straight away. It works on mobile web as well as desktop, similar to Sky Bet’s Club.

**Stake validation**

A green validation tick shows whether a bet will count before it’s placed, so customers never have to guess.

## Testing with customers

Before development, I ran an unmoderated usability test with seven customers who already used other loyalty schemes. Across four think-aloud tasks, they opted in, placed qualifying bets and explained what they expected to earn.

_The tracker as tested, with chevrons on the ring. Testers misread them, so the reward number became the main element._

| Where they got stuck | What I changed |

|---|---|

| The receipt banner was noticed late | Added a clear message when a customer qualifies: “🎉 You have qualified to receive £x Stayers Credit!” |

| The chevrons on the ring were misread | Made the reward number the main element and shrank the chevrons |

| Several expected £2 and £5 credit, not just the highest reward | The same message names the exact amount, so it should be clear which reward they’ll get |

| What Stayers Credit is, and where to use it, wasn’t clear | Not changed. It was deprioritised, and FullStory later showed the same confusion |

The changes shipped, but there wasn’t time to re-test them before handover.

## What shipped

**Progress that’s always visible**

Progress sits where customers place their bets. A tracker at the top of the betslip shows how many qualifying bets they’ve placed and how many days are left, and a Stayers Club tick next to Place Bet shows whether the bet will count. The same tick appears on the bet receipt and in Open bets.

I wanted customers to feel confident about their bets, not pressured into placing extra ones.

_Try the prototype_

**One place for the detail**

The redesigned promotion page opens with the three rewards and the steps to earn them, with the terms folded into accordions at the bottom. On mobile web it’s about a third of its original length, so customers get the essentials without scrolling through legal text.

_Try the prototype_

**Always the right reward**

Each reward has its own ring that fills with every qualifying bet. When a customer reaches a higher reward, it replaces the lower one, so the tracker always shows what they’ll actually get. After testing, I added a message on the bet receipt that confirms it straight away.

_Try the prototype_

**The full journey**

From opting in to the receipt that confirms the reward.

_Try the prototype_

## Results

The redesign went live on desktop and mobile web in July 2024. Customers could now see for themselves whether their bets counted, and far fewer needed to contact Customer Care. That’s how I measured success, as the opt-in goal belonged to the part that didn’t ship.

83%

Fewer “did my bet count?” contacts, per opted-in customer

_Aug–Oct 2024 vs Jan–Mar 2024_

## After launch

From October to December 2024, I watched FullStory session replays to see how customers used the new journey. Three issues stood out.

_The live site, November 2024: the opt-in banner (1) and the squeezed tracker (2)._

1

2

|  | What I saw | What I recommended |

|---|---|---|

| 1 | The opt-in banner still invited customers to opt in after they had, which confused them | Replace the banner for opted-in customers with something relevant to them |

| 2 | At higher zoom levels, the betslip tracker didn’t adapt, so its text wrapped onto several lines and squeezed the rings | Work closely with developers to check the tracker at every breakpoint |

| – | Information about the scheme itself was hard to find, such as where Stayers Credit could be used | Make the explanation on the promotion page clearer about how the scheme and Stayers Credit work |

I also recommended making Stayers Club easier to find and join. I shared all of this with the team, but Tote turned off Stayers Club before any of it was made.

## What I learned

Evidence settles debates that opinions can’t. Tote’s data, testing and session replays turned what the team “just knew” into proof, and made the case for progress that’s always visible.

It also showed me that business goals and customer needs don’t have to compete. What was clearer for customers was better for the business too.

## What I’d do differently

I spent too long designing from internal assumptions before looking at the evidence, and some early concepts, like listing every qualifying bet or nudging customers on low stakes, needed back-end work that wasn’t feasible for an MVP. Next time I’d validate the problem with real customer evidence first, check feasibility with engineers before high-fidelity design, and push for issues found in testing, like the confusion about Stayers Credit, to be fixed before launch.

## Want to talk about this project?

I’m happy to walk you through the research, the designs and the results. My contact details are below.

_Previous project_

Letting players deposit without leaving the game

_Next project_

Redesigning Tote’s sign-up form
