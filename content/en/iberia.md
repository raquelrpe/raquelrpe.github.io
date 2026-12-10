# Rethinking multi-city booking for Iberia

A research-led concept to help flexible travellers compare fares without starting over.

_Project_

Academic concept, MMU · Not affiliated with Iberia

_Role_

Solo UX researcher and designer

_Tools_

Tobii Pro, Figma, Miro

_Timeline_

Jan–May 2025

Try the prototype

## Challenge

To check whether flying a day later is cheaper, travellers have to change their dates. “Change search” then sends them back to the homepage and wipes their itinerary. And the total price only appears after both flights are picked, so people find out the cost too late and start again.

## Solution

I moved trip type to the top so multi-city is seen first, and added prices to the calendar with a flexible-dates option. People can now edit dates on the results page without starting over, and a grid compares flight combinations side by side.

## Key findings

5 of 5

restarted their search to change a date

3 of 5

missed the trip-type option on the homepage

## Starting point

Multi-city trips are common: 94% of long-haul travellers planning to visit Europe in early 2025 intended to see more than one country (European Travel Commission). Yet comparing multi-city fares on Iberia is slow, which gives flexible travellers a reason to book elsewhere. So the question was:

**How might we let flexible travellers compare dates and prices without losing their itinerary?**

#### Return trip

Prices for nearby dates, and the search can be edited on the same page.

#### Multi-city trip

No prices by date, and “Change search” sends people back to the homepage.

## Research approach

I combined an audit and benchmark with eye-tracking sessions and interviews, to see both what was missing and where real travellers struggled. I covered research, definition, ideation and prototyping, but stopped before testing the redesign.

5

participants who fly at least once a year

45–60

minutes per moderated session, on desktop

#### Research goals

_1_

Find where people hesitate, get lost or restart

_2_

Understand how flexible travellers build itineraries and compare prices

_3_

Find which features hurt efficiency or confidence

#### Methods, and the limit of each

| Method | What it showed | Limit |

|---|---|---|

| Customer analysis | Who I was designing for: leisure travellers booking independently on desktop | Kairos Future data, not Iberia’s own users |

| UX audit | Multi-city has no price comparison across dates; return trips do | My own expert review, not yet tested with users |

| Benchmark | Search engines compare prices across dates; Iberia doesn’t | Can’t see Iberia’s technical constraints |

| Eye tracking | Where attention went and where people stalled | Shows where, not why, and only five people |

| Interviews | Why people behaved as they did, in their own words | Self-reported, and I interpreted it |

## Audit

I mapped both Iberia flows step by step. Return trips let people compare prices across nearby dates and edit their search on the same page. Multi-city does neither: there are no prices by date, and “Change search” sends people back to the homepage.

## Benchmark

I compared Iberia with three other airlines and three flight search engines. The search engines show prices across nearby dates for both trip types; most airlines only do it for return trips. In the table, green means a feature is there, yellow means partly, and salmon means it’s missing.

_Airlines_

_Iberia_

_British Airways_

_Finnair_

_Lufthansa_

_Flight search engines_

_Skyscanner_

_Google Flights_

_Momondo_

_Return trip_

_Prices on calendar_

_Colour-coded on homepage, exact prices on ‘Monthly prices’_

_Colour-coded_

_Day-price comparison_

_Each way separately_

_Each way separately_

_Each way separately_

_Each way separately_

_Comparison table_

_Comparison table and graph with outbound and return prices_

_Graph with outbound and return prices_

_Modify search option_

_Modify search in same page_

_Multi-city trip_

_Prices on calendar_

_Colour-coded on homepage, exact prices on ‘Monthly prices’_

_Colour-coded_

_Day-price comparison_

_Each way separately_

_Each way separately_

_Comparison table_

_Comparison table and graph with outbound and return prices_

_Graph with outbound and return prices_

_Modify search option_

_Modify search in same page_

## What the sessions showed

Five people who fly at least once a year each tried to book the same multi-city trip for two: Manchester to Madrid, then Barcelona back to Manchester. Midway, they compared prices across a ±3 day range and changed a date. I recorded their gaze with Tobii Pro and interviewed them straight after.

_Eye tracking_

**3 of 5 missed multi-city at first**

They began searching as if it were a return trip and overlooked the trip-type dropdown. Some noticed after a pause, and others only on the results page, having already searched.

_Gaze followed an F-shaped scan and skipped the dropdown._

_Interviews_

**Restarting became the strategy**

Participants expected to edit their search inside the results. Without that, they started over each time, repeating the whole search. They asked for a calendar so they could compare days without searching again.

_Participant 2_

> Trial and error of trying to find the cheapest price.

_Eye tracking_

_Interviews_

**The real price arrived too late**

The total only appeared once both flights were chosen. All five revised their dates after seeing it, and several assumed earlier prices were for the whole group.

_Participant 3_

> I kind of forgot that it was per person.

_Eye tracking_

**Hesitation at the fare step**

All participants paused to compare extras between flights, and the Flexible Fare prompt caused longer pauses. This suggests they wanted confirmation before continuing. Nobody mentioned it in interviews, so I treated it as a hypothesis, not a finding.

_Gaze plot (left) and heatmap (right) of the fare step._

## Who I designed for

Based on this research and public travel-segmentation data, not on Iberia’s own users.

## Design process

### What the design had to do

I turned the findings into six requirements, each tied to evidence from the research, and ranked them with MoSCoW. The four must-haves became the core of the final design.

| ID | Requirement | Screen | Evidence | Priority (MoSCoW) |

|---|---|---|---|---|

| R1 | Make trip type visible | Homepage | 3 of 5 missed it | Must-have |

| R2 | Prices on the calendar | Homepage, search | No date prices in multi-city | Must-have |

| R3 | Edit without restarting | Search results | 5 of 5 restarted | Must-have |

| R4 | Compare dates in results | Search results | Participants asked for a date calendar | Must-have |

| R5 | Label per person vs total | Search results, summary | Several assumed group prices | Should-have |

| R6 | Clarify fare differences | Search results | Hesitation at the fare step | Should-have |

### Redesigned flow

I redesigned the multi-city flow around the six requirements. The changes focus on three things: making trip type visible, editing a search without restarting, and comparing prices across dates.

### Patterns I borrowed

Skyscanner, Google Flights and Momondo all show prices across nearby dates, using calendars, grids and colour coding. I borrowed those patterns so people can compare dates at a glance instead of searching one day at a time.

#### Colour-coded calendars

Booking sites colour each date by price, so cheaper days stand out

#### Prices by month

Skyscanner’s “Flexible dates” shows the cheapest fare each month

#### Outbound and return grid

A date grid shows the best-value pair at a glance

### Sketches and wireframes

I sketched and wireframed a flexible-date calendar, a two-flight price grid and an editable results view, then built the high-fidelity screens from there.

#### Main journey

_Sketch_

_Wireframe_

#### Price comparison tools

_Sketch_

_Wireframe_

## Final design

**Search starts with trip type in view**

_Meets R1_

Multi-city now sits where people look first, so nobody sets up the wrong trip. I moved the trip type dropdown to the top of the page and let people start a multi-city search straight from the homepage, which removes a context switch. The return-trip layout follows the same pattern, so both flows feel consistent.

**Prices on the calendar**

_Meets R2_

Each date shows its price, colour-coded, so travellers can see cheaper days at a glance. The calendar borrows this pattern from Skyscanner and Google Flights, and a new “Flexible dates” option searches a whole month, which suits price-driven users like Sophie.

**Edit without restarting**

_Meets R3_

People can now change travel dates directly on the results page, as they already can on return trips, so they no longer restart and lose their progress.

**Compare flight combinations side by side**

_Meets R4_

A date grid shows outbound and return prices side by side, as Google Flights does. With three or more flights the grid doesn’t appear, so the calendar stays.

**See the real price before choosing**

_Meets R5 and R6_

Each fare shows the price per person with the total underneath and what’s included, and the final price for every traveller appears before checkout.

## Next steps

This was an academic concept, so the redesign was never tested. If I took it further, I’d test it against the current flow, measuring search restarts, task success and time to a suitable fare. With access to Iberia’s analytics, I’d also track conversion, abandonment and NPS.

## What I learned

The research was solid; the validation was where I ran short. Gaze data shows where people struggle, not why: the fare-label confusion only showed up in the heatmaps, so I treated it as a hypothesis. And five convenience participants showed the problems clearly, but not how common they are.

## What I’d do differently

I went from findings to high fidelity without validating wireframes. Next time, I’d show rough wireframes to five people before polishing anything. I’d pair gaze data with a follow-up question and widen the sample. On a live project, I’d also talk to Iberia’s product team about pricing rules and API limits before designing the fare grid.

## Want to talk about this project?

I’m happy to walk you through the prototype and the research. My contact details are below.

_Previous project_

Redesigning Tote’s sign-up form

_Next project_

Letting players deposit without leaving the game
