# Letting players deposit without leaving the game

Casino players can now deposit mid-game, so more of them get back to their game: up from 41% to 58%.

_Role_

Junior UX Designer

_Team_

Product, Front-end, Marketing, Compliance

_Tools_

Figma, Miro, Google Analytics

_Timeline_

Jul–Nov 2024

Try the prototype

## Challenge

For regular slots players, depositing mid-game meant leaving the game, and only 41% made it back to it. Many of them also played on other sites, so a player who left the game to deposit could easily finish their session elsewhere. The challenge was to let them deposit inside the game itself, without disrupting how they already played. The games came from other providers, so nothing inside them could change: every fix had to sit around the game.

## Solution

I designed a persistent top bar that keeps the balance, win and loss and the session timer in view, and an in-game menu with Deposit and Withdraw that opens full-screen on mobile and as a side drawer on desktop. Players deposit through the existing deposit screen and carry on playing, without going back to the lobby.

## Impact

58%

Players back in their game after depositing, up from 41%

11s

Time to deposit, down from 28s

## Starting point

The project started when the Head of Gaming shared internal data and pointed out that competitors let players deposit without leaving the game. On our site, depositing meant leaving it, and most players who did never got back, so they stopped playing and spending.

What we set out to improve

Players back in their game after depositing

41%

Time to deposit

28s

What the solution had to do

Work inside any game, on desktop and mobile

Offer the same payment methods as the rest of the site

Bring the game and any bonus round back exactly where the player left off

Apply responsible gambling controls to every deposit (limits, cooling-off, a confirmation step)

_The original game: there was no way to deposit without leaving it._

## Player survey

With Marketing, I ran a monthly survey of players active in the last 12 months. It was a general survey about the website, with no questions about depositing, yet depositing during play kept coming up in players’ comments.

88%

Of negative comments were about depositing during play

## Who I designed for

Loyal regulars who deposited during play were the focus.

### The regular player

Plays most days, makes small deposits to keep a bonus round going, and also plays on other sites.

_Adapted from a confidential internal persona and one month of the player survey_

### 57%

played daily or several times a week

### 65%

deposited less than £50 a month

Frustrations

- Lack of deposit options in the game

- Leaving the game loses their progress

- Running out of funds means quitting the game

## Journey audit

To see where the session broke, I followed the regular player through every step, from deciding to deposit to getting back into the game. Their mood dropped at each step, and by the end the game had reset.

Stage

Playing a slot game

Exiting the game

Finding the deposit page

Adding funds

Returning to the game

Goals

- Keep playing without interruption

- Add money to keep playing

_Deposit money into their account_

_Find where to deposit quickly_

_Add funds and get back to the game_

_Pick up where they left off_

Actions

_Plays a slot game on web_

_Exits the game to deposit_

_Looks for the deposit screen or button_

- Selects amount to deposit

- Confirms the transaction

- Goes to the Games homepage

- Finds and reopens the game

Pain points

_Deposit is not available inside the game_

_No clear way out. Players must use the browser back button on desktop, or the back button in the mobile footer._

_Deposit sits outside the game_

_–_

- Has to find the game again

- Session resets. Context and net position are lost

Touchpoints

- Slot game

- Browser back button

- Mobile footer

- Games homepage

- Top navigation bar

- ‘My Account’ drawer

- Deposit flow

- Games homepage

- Slot game

Emotion

_Engaged_

_Interrupted_

_Searching_

_Relieved, but wary_

_Frustrated_

## Competitor analysis

I compared how UK operators handle deposits during play, on mobile web and desktop: can a player deposit without leaving the game, and how many taps does it take?

#### Paddy Power

Deposit in the in-game menu

#### William Hill

Deposit button in the bottom bar

#### Bet365

Deposit in the site header

| Operator | Taps | What stood out |

|---|---|---|

| Paddy Power | 2 | A menu button that opens Deposit and Withdraw, the balance and recently played games |

| William Hill | 1 (2 via menu) | A Deposit button in the bottom bar, and again inside the menu, next to game suggestions |

| Bet365 | 1 | Game suggestions inside the game |

| Tote | – | No deposit inside the game: players had to leave it to deposit |

## Design process

I started on paper with three must-haves: deposit, exit and suggestions for other games. The games came from other providers, so nothing inside them could change. Everything had to sit around the game, on mobile web and desktop.

_Sketch_

_Wireframe: the Deposit button in the top bar was later removed_

**Deposit in the menu**

My wireframe had Deposit in the top bar as well as the menu, one tap away, as on William Hill and Bet365. The Head of Gaming also wanted players to discover other games, so Deposit stayed only in the menu, next to game suggestions. A bottom sheet wouldn’t have worked on desktop.

**Balance always in view**

Some games showed the player’s credit and some didn’t, so the balance sits in the top bar, always visible.

**Menu on the right on desktop**

The menu opens on the right, where the deposit screen and My account already open, so it feels familiar.

## What shipped

The top bar and in-game menu went live on mobile web and desktop. With limited developer time, we kept the existing deposit screen so we could ship sooner.

**The full journey**

Open the menu, deposit and carry straight on playing, without leaving the game.

Try the prototype

**A persistent top bar**

Balance, win and loss and the session timer stay in view above the game, so players always see where they stand.

**An in-game menu**

One tap opens a full-screen menu on mobile, or a drawer on the right on desktop. It shows the balance with Deposit and Withdraw, plus recently played and top games, so players never go back to the lobby.

## Testing the redesign

We tested the old deposit journey against the redesign: a 50/50 split over eight weeks, on mobile web and desktop. We measured how many players got back to their game after depositing, and how long a deposit took.

**A. Old journey**

Players leave the game to deposit and lose their session.

_Game_

_→_

_Exit game_

_→_

_Find deposit_

_→_

_Deposit_

_→_

_Find game_

_Most of the journey happens outside the game._

**B. Redesign**

Players deposit without leaving the game.

_Game_

_→_

_In-game menu_

_→_

_Deposit_

_→_

_Back in game_

_Every step happens inside the game._

## Results

58%

Players back in their game after depositing, up from 41% before the test.

11s

Time to deposit, down from 28s before the test.

Both figures come from Google Analytics, compared with the baseline before the test.

## Next steps

Interview players about the changes we shipped, with compliance sign-off agreed up front, and track retention to see whether the gains hold.

When developer time allows, redesign the deposit screen so it feels part of the same flow as the new top bar and menu.

## What I learned

I had only designed for horse racing before, so I had to learn a new audience quickly. Gaming moves at a completely different pace: a race bet can take minutes to settle, while a game round is over in seconds and the next one starts straight away. It taught me not to assume one product’s customers behave like another’s, even within the same company.

## What I’d do differently

Talking to real-money players needs compliance approval, so to move quickly we worked from survey data instead. Next time I’d get that sign-off at kick-off, so interviews can shape the design from day one.

## Want to talk about this project?

I’m happy to walk you through the prototype, the research and the A/B test. My contact details are below.

_Previous project_

Rethinking multi-city booking for Iberia

_Next project_

Making Stayers Club progress visible
