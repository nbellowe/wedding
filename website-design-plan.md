# Tanya & Nathan’s wedding website design plan

Design review · December 8, 2026 · Local working document

## The first impression

Keep Tanya’s chairlift picture. Two people carrying two cats and a dog on one ski chair tell guests more about the couple than a stock mountain panorama ever could. On the 390 × 844 phone preview the whole illustration, date, place and RSVP fit comfortably. Keep the evergreen ink, cream paper, legible date and simple HTML. The existing three WebP files total about 656 KB, with the lower two lazy-loaded. That is a good starting point for guests on the road.

The header, artwork and headline all spell out the couple’s names, in two different orders. Two RSVP links appear before a guest has heard a word from the couple. The ceremony section then repeats the date and ends with a placeholder. Give that space to a welcome in Tanya and Nathan’s voices. The snowy cartoon sets the mood, but a guest deciding what to wear for a June wedding needs a summer photograph and practical guidance.

The current draft presents June 19, 2027 at Aerie as settled, including in the page description. The planning record describes a hold. Confirm the booking before announcing it. The lodging section tells every guest to stay at Copper without giving them a way to book. Establish whether that is a venue condition or the couple’s request, which nights are involved, and what to do if the arrangements do not work for a guest. Friday dinner and Sunday brunch are proposals and their invitees are undecided. [Venue inquiry](https://mail.google.com/mail/u/?authuser=nbellowe%40gmail.com#all/1a209f8c05b1ba1e) · [Weekend events](https://app.notion.com/p/430b38548e738114b285d13ab40cc36b)

## Three references worth borrowing from

- Sarah & Matt use a dimensional invitation at the top, then give guests exceptionally specific help, down to separate arrival and ceremony times and the name of the parking garage. Borrow the sense of opening a piece of mail and the precision of the arrival instructions. A small CSS animation can do the job here. [Live site](https://www.sarahandmatt.wedding/) · [One Page Love design review](https://onepagelove.com/sarah-matt-wedding)
- Sarah & Stephen pair a strong opening photograph with an optional quiz about their relationship farther down the page. That placement is worth borrowing. A playful surprise can reward a curious guest while a returning guest goes straight to directions. [Garden Party, example 15 in Riley & Grey’s showcase](https://www.rileygrey.com/wedding-website-examples)
- James & Anne-Lise carry their illustrations into the language of the site and keep RSVP easy to reach. Reuse one detail from Tanya’s drawing, such as the waving paw, on the reply card or sign-off. Give every other section its own purpose before commissioning more art. [Example 14 in Riley & Grey’s showcase](https://www.rileygrey.com/wedding-website-examples)

## Proposed design

**Postcards from Copper.** Open with an illustrated postcard lying on warm ivory paper. On a phone the full picture sits above one name line and a short handwritten-style sign-off. On desktop the picture and message sit side by side like a card opened flat. Borrow the pale blue of the illustrated sky for the stamp and the deep pine of the existing button for type. Use a human handwriting sample for the sign-off if the couple likes that idea. Keep the body type large and simple.

1. **Save the date.** Show the chosen illustration, confirmed date and place, and a personal note ending “Invitation to follow.” The signature interaction is a little postage stamp marked “A note from us.” Tap it and the postcard turns to reveal two or three sentences from the couple. Date and place stay visible. Use a real button with a clear return action, support keyboard use, and show the note inline with motion disabled or JavaScript unavailable.
2. **The invitation.** Put an engagement photograph next to the couple’s note. Add a compact weekend schedule, Plan your stay, Getting to the ceremony, and one clearly labeled household RSVP destination. On phones, put Schedule and Directions near the top. A small printable arrival card with the meeting point and return instructions will be more valuable at Copper than a large embedded map.
3. **A personal extra.** Let a guest tap “Meet the lift crew” to see the real pets side by side with their illustrated counterparts, each with its name and a caption supplied by the couple. An alternative for a more photographic version is a strip of three real snapshots with one sentence each about the trip, the van or the proposal. Prototype one extra after the postcard works.
4. **Weekend mode.** Once plans are final, lead with today’s meeting time, a verified directions link, the way back down and a contact for last-minute questions. Keep a direct link to the full schedule. Put optional restaurant or walk suggestions below it, each with a sentence about why the couple chose it.

## What to gather

| From | Request | Where it goes |
| --- | --- | --- |
| Tanya and Nathan | Choose one illustration from Tanya’s email. Decide on name order, and obtain a clean copy without baked-in lettering if available. Each person finishes “We wanted to bring everyone to Copper because…” | Postcard face and reverse. A phone-friendly crop must keep all five faces. |
| Existing camera rolls | One candid of the two of you, a real photo of each pet, one van or trip picture, names and one-line memories. Pick only photos both people want guests to see. | Personal note and optional lift crew. These can carry the site before an engagement shoot. |
| Engagement photographer | One wide environmental portrait with breathing room, one vertical close portrait, one unposed moment. Request original-resolution files and permission for website use. | Wide and mobile crops, plus the invitation. Check that both faces survive the narrow crop. |
| Copper | Written date and space confirmation, summer exterior or arrival-point photo with reuse permission, exact map pin, parking or drop-off, boarding window, step-free route, seating, weather alternative and return transport. | Ceremony and arrival card. Distinguish when guests arrive from when vows begin. |
| Lodging contact | Required nights if applicable, approved booking URL or phone number, group code, cutoff, rate terms, accessible rooms and contact for exceptions. | A lodging section a guest can act on immediately. |
| Couple and hosts | Confirmed events, invited audience, attire and footwear, guest contact, RSVP deadline and how to correct a reply. Choose two favorite Copper stops if you have them. | Schedule, FAQ, local picks and private household reply flow. Send limited-invitation details directly to the relevant guests. |

Keep source emails, high-resolution originals, guest lists and private responses outside the guest-facing folder. Record decisions and source dates in Notion. [Guest website decisions](https://app.notion.com/p/430b38548e73816cb25ee26484d809f6) · [Original artwork conversation](https://mail.google.com/mail/u/?authuser=nbellowe%40gmail.com#all/1a256ef4263434c5)

## Build and review order

1. Produce two local phone-first covers with identical wording. One leads with the chairlift, the other with a candid portrait and a small illustrated stamp. Compare which feels like a piece of mail the couple would actually send. Use the winner for the save-the-date and coordinate the printed or emailed version.
2. Prototype the postcard interaction and test it with touch, keyboard, reduced motion and JavaScript off. Ask one guest to find the date and place before showing them the interaction. If either detail is hard to find, simplify the front.
3. When travel decisions settle, build the guest guide from verified facts. Ask an out-of-town guest to find where to book, where to park, when to arrive and how to get back, using just their phone.
4. Rehearse the chosen Notion Form signed out, using a test household. Check attending, declining, per-guest dietary needs, confirmation and receipt in the private response database. Verify that a guest sees only the form. Keep all previews local until the couple chooses a design and requests publication.
