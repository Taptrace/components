# Taptrace Components

Free components for Next.js and React, with Expo versions for many of them and Vue versions of the agent components.

[Try them all in the browser](https://taptrace.dev/components#all) · [Introduction](https://taptrace.dev/components#introduction)

| Framework | What you get |
| --- | --- |
| **Next.js** | All 264 web components. Each file starts with `"use client"`, so you can import it into an App Router page. |
| **React** | The same 264 components, for any React project set up for shadcn/ui. |
| **Expo and React Native** | 120 native versions in [`expo/`](expo). |
| **Vue 3** | Eight agent components in [`agents/vue/`](agents/vue). |

## Agent components

[Try them live](https://taptrace.dev/components/agents). Each one is a single file with no extra packages, and stays still for people who ask for less motion.

| Component | What it does | React and Next.js | Vue 3 |
| --- | --- | --- | --- |
| [Agent orb](https://taptrace.dev/components/agents#agent-orb) | Six states, each with its own movement. It turns warm when it needs an answer. | [React](agents/react/AgentOrb.tsx) | [Vue](agents/vue/AgentOrb.vue) |
| [Voice ribbon](https://taptrace.dev/components/agents#voice-ribbon) | Silk threads that follow a voice. | [React](agents/react/VoiceRibbon.tsx) | [Vue](agents/vue/VoiceRibbon.vue) |
| [Thinking dots](https://taptrace.dev/components/agents#thinking-dots) | Dots that show what the agent is doing. | [React](agents/react/ThinkingDots.tsx) | [Vue](agents/vue/ThinkingDots.vue) |
| [Reasoning trace](https://taptrace.dev/components/agents#reasoning-trace) | Thoughts arrive, then fold into one line. | [React](agents/react/ReasoningTrace.tsx) | [Vue](agents/vue/ReasoningTrace.vue) |
| [Hold to approve](https://taptrace.dev/components/agents#hold-to-approve) | A deliberate yes before anything happens. | [React](agents/react/HoldToApprove.tsx) | [Vue](agents/vue/HoldToApprove.vue) |
| [Image reveal](https://taptrace.dev/components/agents#image-reveal) | Colour clouds settle into the finished picture. | [React](agents/react/ImageReveal.tsx) | [Vue](agents/vue/ImageReveal.vue) |
| [Sub-agents](https://taptrace.dev/components/agents#sub-agents) | The orb splits for each task, then takes the results back. | [React](agents/react/SubAgents.tsx) | [Vue](agents/vue/SubAgents.vue) |
| [Prompt glow](https://taptrace.dev/components/agents#prompt-glow) | Light travels around the box while the agent works. | [React](agents/react/PromptGlow.tsx) | [Vue](agents/vue/PromptGlow.vue) |

```sh
npx shadcn@latest add https://taptrace.dev/r/tt-agent-orb.json
```

For Vue, copy the `.vue` file into your app and import it.

## Add one to Next.js or React

Run this in a project configured for [shadcn/ui](https://ui.shadcn.com/docs/installation).

```sh
npx shadcn@latest add https://taptrace.dev/r/tt-signature-grade.json
```

This adds [Compare colour grades](https://taptrace.dev/components#signature-grade), a photo comparison with a draggable divider. For another component, open it in the library and copy its command, or copy the file from [`web/`](web).

## Add one to Expo

Copy the [Expo source](expo/expo-signature-grade.tsx) into your app and install the packages it imports. The browser preview shows the web version.

## Before you ship

The examples use sample data. Connect your own APIs and check the final state in your app.

## Library

| Interactive example | React and Next.js | Expo |
| --- | --- | --- |
| [AI chat](https://taptrace.dev/components#chat) | [React](web/tt-chat.tsx) | — |
| [Action fan](https://taptrace.dev/components#quick-fan) | [React](web/tt-quick-fan.tsx) | [Expo](expo/expo-quick-fan.tsx) |
| [Activity feed](https://taptrace.dev/components#activity-feed) | [React](web/tt-activity-feed.tsx) | — |
| [Activity terrain](https://taptrace.dev/components#activity-terrain) | [React](web/tt-activity-terrain.tsx) | [Expo](expo/expo-activity-terrain.tsx) |
| [Add a set to the cart](https://taptrace.dev/components#lift-basket) | [React](web/tt-lift-basket.tsx) | — |
| [Agent approval](https://taptrace.dev/components#agent) | [React](web/tt-agent.tsx) | — |
| [Air quality history](https://taptrace.dev/components#air) | [React](web/tt-air.tsx) | — |
| [Alert channels](https://taptrace.dev/components#channels) | [React](web/tt-channels.tsx) | — |
| [Apply gift credit](https://taptrace.dev/components#tender-balance) | [React](web/tt-tender-balance.tsx) | [Expo](expo/expo-tender-balance.tsx) |
| [Appoint a backup](https://taptrace.dev/components#routing-delegate) | [React](web/tt-routing-delegate.tsx) | [Expo](expo/expo-routing-delegate.tsx) |
| [Approve a substitute](https://taptrace.dev/components#supply-approval) | [React](web/tt-supply-approval.tsx) | [Expo](expo/expo-supply-approval.tsx) |
| [Archive return](https://taptrace.dev/components#archive-spring) | [React](web/tt-archive-spring.tsx) | [Expo](expo/expo-archive-spring.tsx) |
| [Arrange a meeting](https://taptrace.dev/components#agenda) | [React](web/tt-agenda.tsx) | — |
| [Arrange product photos](https://taptrace.dev/components#carousel) | [React](web/tt-carousel.tsx) | — |
| [Backup code](https://taptrace.dev/components#reclaim-backup) | [React](web/tt-reclaim-backup.tsx) | — |
| [Balance privacy](https://taptrace.dev/components#balance-veil) | [React](web/tt-balance-veil.tsx) | [Expo](expo/expo-balance-veil.tsx) |
| [Bank transfer](https://taptrace.dev/components#transfer) | [React](web/tt-transfer.tsx) | — |
| [Billing switch](https://taptrace.dev/components#price-roll) | [React](web/tt-price-roll.tsx) | [Expo](expo/expo-price-roll.tsx) |
| [Bookmark a recording](https://taptrace.dev/components#signature-bookmark) | [React](web/tt-signature-bookmark.tsx) | [Expo](expo/expo-signature-bookmark.tsx) |
| [Bookmark burst](https://taptrace.dev/components#motion-save) | [React](web/tt-motion-save.tsx) | — |
| [Break-even point](https://taptrace.dev/components#break-even) | [React](web/tt-break-even.tsx) | [Expo](expo/expo-break-even.tsx) |
| [Build a camera kit](https://taptrace.dev/components#kit) | [React](web/tt-kit.tsx) | — |
| [Build a listening queue](https://taptrace.dev/components#queue) | [React](web/tt-queue.tsx) | — |
| [Build a shared list](https://taptrace.dev/components#house-list) | [React](web/tt-house-list.tsx) | [Expo](expo/expo-house-list.tsx) |
| [Business email](https://taptrace.dev/components#domain) | [React](web/tt-domain.tsx) | — |
| [Calculate the fare change](https://taptrace.dev/components#fares-cost) | [React](web/tt-fares-cost.tsx) | [Expo](expo/expo-fares-cost.tsx) |
| [Cancellation](https://taptrace.dev/components#cancel) | [React](web/tt-cancel.tsx) | — |
| [Card controls](https://taptrace.dev/components#card) | [React](web/tt-card.tsx) | — |
| [Card replacement](https://taptrace.dev/components#recovery-method) | [React](web/tt-recovery-method.tsx) | — |
| [Carry-on checklist](https://taptrace.dev/components#packing) | [React](web/tt-packing.tsx) | — |
| [Check authorisation](https://taptrace.dev/components#tender-hold) | [React](web/tt-tender-hold.tsx) | [Expo](expo/expo-tender-hold.tsx) |
| [Check cancellation credit](https://taptrace.dev/components#standby-cancel) | [React](web/tt-standby-cancel.tsx) | [Expo](expo/expo-standby-cancel.tsx) |
| [Check colour and size](https://taptrace.dev/components#supply-matrix) | [React](web/tt-supply-matrix.tsx) | [Expo](expo/expo-supply-matrix.tsx) |
| [Check in at the store](https://taptrace.dev/components#collect-arrival) | [React](web/tt-collect-arrival.tsx) | [Expo](expo/expo-collect-arrival.tsx) |
| [Check overlapping shifts](https://taptrace.dev/components#rota-coverage) | [React](web/tt-rota-coverage.tsx) | [Expo](expo/expo-rota-coverage.tsx) |
| [Check quote validity](https://taptrace.dev/components#quote-expiry) | [React](web/tt-quote-expiry.tsx) | [Expo](expo/expo-quote-expiry.tsx) |
| [Check the new itinerary](https://taptrace.dev/components#fares-itinerary) | [React](web/tt-fares-itinerary.tsx) | [Expo](expo/expo-fares-itinerary.tsx) |
| [Check the pickup pass](https://taptrace.dev/components#collect-pass) | [React](web/tt-collect-pass.tsx) | [Expo](expo/expo-collect-pass.tsx) |
| [Checkout](https://taptrace.dev/components#checkout) | [React](web/tt-checkout.tsx) | — |
| [Checkout funnel](https://taptrace.dev/components#funnel-lab) | [React](web/tt-funnel-lab.tsx) | — |
| [Choose a parcel](https://taptrace.dev/components#parcels-split) | [React](web/tt-parcels-split.tsx) | [Expo](expo/expo-parcels-split.tsx) |
| [Choose a pickup point](https://taptrace.dev/components#pickup) | [React](web/tt-pickup.tsx) | — |
| [Choose a shift](https://taptrace.dev/components#rota-availability) | [React](web/tt-rota-availability.tsx) | [Expo](expo/expo-rota-availability.tsx) |
| [Choose a tip](https://taptrace.dev/components#tip) | [React](web/tt-tip.tsx) | — |
| [Choose a typeface](https://taptrace.dev/components#typeface) | [React](web/tt-typeface.tsx) | — |
| [Choose an alarm window](https://taptrace.dev/components#night-alarm) | [React](web/tt-night-alarm.tsx) | [Expo](expo/expo-night-alarm.tsx) |
| [Choose download quality](https://taptrace.dev/components#offline-download) | [React](web/tt-offline-download.tsx) | [Expo](expo/expo-offline-download.tsx) |
| [Choose roaming data](https://taptrace.dev/components#data-pack) | [React](web/tt-data-pack.tsx) | — |
| [Choose team access](https://taptrace.dev/components#team-access) | [React](web/tt-team-access.tsx) | — |
| [Claim a handle](https://taptrace.dev/components#handle) | [React](web/tt-handle.tsx) | — |
| [Claim a released spot](https://taptrace.dev/components#standby-offer) | [React](web/tt-standby-offer.tsx) | [Expo](expo/expo-standby-offer.tsx) |
| [Coffee bag](https://taptrace.dev/components#coffee-bag) | [React](web/tt-coffee-bag.tsx) | — |
| [Coffee receipt](https://taptrace.dev/components#coffee-receipt) | [React](web/tt-coffee-receipt.tsx) | — |
| [Collapsing header](https://taptrace.dev/components#compact-header) | [React](web/tt-compact-header.tsx) | [Expo](expo/expo-compact-header.tsx) |
| [Compare colour grades](https://taptrace.dev/components#signature-grade) | [React](web/tt-signature-grade.tsx) | [Expo](expo/expo-signature-grade.tsx) |
| [Compare delivery](https://taptrace.dev/components#shipping) | [React](web/tt-shipping.tsx) | — |
| [Compare weekly fares](https://taptrace.dev/components#commute) | [React](web/tt-commute.tsx) | — |
| [Connect a warehouse](https://taptrace.dev/components#connector-setup) | [React](web/tt-connector-setup.tsx) | [Expo](expo/expo-connector-setup.tsx) |
| [Context meter](https://taptrace.dev/components#context-budget) | [React](web/tt-context-budget.tsx) | [Expo](expo/expo-context-budget.tsx) |
| [Contrast switch](https://taptrace.dev/components#contrast-pair) | [React](web/tt-contrast-pair.tsx) | [Expo](expo/expo-contrast-pair.tsx) |
| [Control a record player](https://taptrace.dev/components#vinyl-cue) | [React](web/tt-vinyl-cue.tsx) | — |
| [Conversation fork](https://taptrace.dev/components#branch-reply) | [React](web/tt-branch-reply.tsx) | [Expo](expo/expo-branch-reply.tsx) |
| [Corner radius](https://taptrace.dev/components#rounding) | [React](web/tt-rounding.tsx) | — |
| [Correct the address](https://taptrace.dev/components#parcels-address) | [React](web/tt-parcels-address.tsx) | [Expo](expo/expo-parcels-address.tsx) |
| [Cover finish](https://taptrace.dev/components#texture) | [React](web/tt-texture.tsx) | — |
| [Create an avatar](https://taptrace.dev/components#monogram) | [React](web/tt-monogram.tsx) | — |
| [Credit history](https://taptrace.dev/components#correction-credit) | [React](web/tt-correction-credit.tsx) | — |
| [Crop guide](https://taptrace.dev/components#crop-guide) | [React](web/tt-crop-guide.tsx) | [Expo](expo/expo-crop-guide.tsx) |
| [Daily ad spend](https://taptrace.dev/components#spend) | [React](web/tt-spend.tsx) | — |
| [Daily revenue](https://taptrace.dev/components#revenue) | [React](web/tt-revenue.tsx) | — |
| [Date span](https://taptrace.dev/components#calendar-range) | [React](web/tt-calendar-range.tsx) | [Expo](expo/expo-calendar-range.tsx) |
| [Default payment card](https://taptrace.dev/components#wallet-deck) | [React](web/tt-wallet-deck.tsx) | — |
| [Dietary preferences](https://taptrace.dev/components#allergies) | [React](web/tt-allergies.tsx) | — |
| [Divide the list](https://taptrace.dev/components#house-assign) | [React](web/tt-house-assign.tsx) | [Expo](expo/expo-house-assign.tsx) |
| [Edit a short bio](https://taptrace.dev/components#bio) | [React](web/tt-bio.tsx) | — |
| [Edit a sleep routine](https://taptrace.dev/components#night-bed) | [React](web/tt-night-bed.tsx) | [Expo](expo/expo-night-bed.tsx) |
| [Edit navigation](https://taptrace.dev/components#navigation) | [React](web/tt-navigation.tsx) | — |
| [Editing cursor](https://taptrace.dev/components#agent-cursor) | [React](web/tt-agent-cursor.tsx) | [Expo](expo/expo-agent-cursor.tsx) |
| [Elastic navigation](https://taptrace.dev/components#nav-island) | [React](web/tt-nav-island.tsx) | [Expo](expo/expo-nav-island.tsx) |
| [Email sign-in](https://taptrace.dev/components#auth) | [React](web/tt-auth.tsx) | — |
| [Energy generated](https://taptrace.dev/components#output) | [React](web/tt-output.tsx) | — |
| [Estimate backup space](https://taptrace.dev/components#storage) | [React](web/tt-storage.tsx) | — |
| [Estimate print costs](https://taptrace.dev/components#print-run) | [React](web/tt-print-run.tsx) | — |
| [Estimate speaking time](https://taptrace.dev/components#word-count) | [React](web/tt-word-count.tsx) | — |
| [Exchange balance](https://taptrace.dev/components#swap-difference) | [React](web/tt-swap-difference.tsx) | — |
| [Exchange reason](https://taptrace.dev/components#swap-reason) | [React](web/tt-swap-reason.tsx) | — |
| [Expanding receipt](https://taptrace.dev/components#motion-expand) | [React](web/tt-motion-expand.tsx) | — |
| [Explore weekly sales](https://taptrace.dev/components#mix-ledger) | [React](web/tt-mix-ledger.tsx) | — |
| [Export columns](https://taptrace.dev/components#export) | [React](web/tt-export.tsx) | — |
| [Failed renewal](https://taptrace.dev/components#recovery-decline) | [React](web/tt-recovery-decline.tsx) | — |
| [Favourite rating](https://taptrace.dev/components#rating-heart) | [React](web/tt-rating-heart.tsx) | [Expo](expo/expo-rating-heart.tsx) |
| [Feature paywall](https://taptrace.dev/components#paywall) | [React](web/tt-paywall.tsx) | — |
| [Feedback board](https://taptrace.dev/components#vote) | [React](web/tt-vote.tsx) | — |
| [Festival lineup](https://taptrace.dev/components#lineup) | [React](web/tt-lineup.tsx) | — |
| [File bundle](https://taptrace.dev/components#zip-pack) | [React](web/tt-zip-pack.tsx) | [Expo](expo/expo-zip-pack.tsx) |
| [Filter by amenities](https://taptrace.dev/components#amenities) | [React](web/tt-amenities.tsx) | — |
| [Find a price break](https://taptrace.dev/components#quote-breaks) | [React](web/tt-quote-breaks.tsx) | [Expo](expo/expo-quote-breaks.tsx) |
| [Find another train](https://taptrace.dev/components#fares-trains) | [React](web/tt-fares-trains.tsx) | [Expo](expo/expo-fares-trains.tsx) |
| [Focus lens](https://taptrace.dev/components#focus-lens) | [React](web/tt-focus-lens.tsx) | [Expo](expo/expo-focus-lens.tsx) |
| [Focused work](https://taptrace.dev/components#focus-time) | [React](web/tt-focus-time.tsx) | — |
| [Free local storage](https://taptrace.dev/components#offline-cleanup) | [React](web/tt-offline-cleanup.tsx) | [Expo](expo/expo-offline-cleanup.tsx) |
| [Freeze a debit card](https://taptrace.dev/components#signature-freeze) | [React](web/tt-signature-freeze.tsx) | [Expo](expo/expo-signature-freeze.tsx) |
| [Funnel counts](https://taptrace.dev/components#funnel-steps) | [React](web/tt-funnel-steps.tsx) | [Expo](expo/expo-funnel-steps.tsx) |
| [Gallery dates](https://taptrace.dev/components#visit-date) | [React](web/tt-visit-date.tsx) | — |
| [Generation progress](https://taptrace.dev/components#generate) | [React](web/tt-generate.tsx) | — |
| [Goal crossing](https://taptrace.dev/components#target-cross) | [React](web/tt-target-cross.tsx) | [Expo](expo/expo-target-cross.tsx) |
| [Hand over the shopping](https://taptrace.dev/components#house-handover) | [React](web/tt-house-handover.tsx) | [Expo](expo/expo-house-handover.tsx) |
| [Heading weight](https://taptrace.dev/components#weight) | [React](web/tt-weight.tsx) | — |
| [Help center](https://taptrace.dev/components#help) | [React](web/tt-help.tsx) | — |
| [If nobody answers](https://taptrace.dev/components#parcels-exception) | [React](web/tt-parcels-exception.tsx) | [Expo](expo/expo-parcels-exception.tsx) |
| [Inactive seats](https://taptrace.dev/components#license-audit) | [React](web/tt-license-audit.tsx) | — |
| [Inbox triage](https://taptrace.dev/components#inbox) | [React](web/tt-inbox.tsx) | — |
| [Inspect invalid rows](https://taptrace.dev/components#imports-validate) | [React](web/tt-imports-validate.tsx) | [Expo](expo/expo-imports-validate.tsx) |
| [Invite a teammate](https://taptrace.dev/components#team-details) | [React](web/tt-team-details.tsx) | — |
| [Invite stack](https://taptrace.dev/components#invite-stack) | [React](web/tt-invite-stack.tsx) | [Expo](expo/expo-invite-stack.tsx) |
| [Invoice comparison](https://taptrace.dev/components#correction-compare) | [React](web/tt-correction-compare.tsx) | — |
| [Invoice finder](https://taptrace.dev/components#correction-finder) | [React](web/tt-correction-finder.tsx) | — |
| [Issue a partial refund](https://taptrace.dev/components#refund) | [React](web/tt-refund.tsx) | — |
| [Join a waitlist](https://taptrace.dev/components#standby-queue) | [React](web/tt-standby-queue.tsx) | [Expo](expo/expo-standby-queue.tsx) |
| [Label casing](https://taptrace.dev/components#case-style) | [React](web/tt-case-style.tsx) | — |
| [Letter spacing](https://taptrace.dev/components#tracking) | [React](web/tt-tracking.tsx) | — |
| [Limit permissions](https://taptrace.dev/components#connector-access) | [React](web/tt-connector-access.tsx) | [Expo](expo/expo-connector-access.tsx) |
| [Line spacing](https://taptrace.dev/components#leading) | [React](web/tt-leading.tsx) | — |
| [Lost device](https://taptrace.dev/components#reclaim-lost) | [React](web/tt-reclaim-lost.tsx) | — |
| [Make a counteroffer](https://taptrace.dev/components#quote-counter) | [React](web/tt-quote-counter.tsx) | [Expo](expo/expo-quote-counter.tsx) |
| [Map CSV columns](https://taptrace.dev/components#imports-map) | [React](web/tt-imports-map.tsx) | [Expo](expo/expo-imports-map.tsx) |
| [Map sheet](https://taptrace.dev/components#sheet-snap) | [React](web/tt-sheet-snap.tsx) | [Expo](expo/expo-sheet-snap.tsx) |
| [Message delivery](https://taptrace.dev/components#send-trail) | [React](web/tt-send-trail.tsx) | [Expo](expo/expo-send-trail.tsx) |
| [Month calendar](https://taptrace.dev/components#month) | [React](web/tt-month.tsx) | — |
| [Morning routine](https://taptrace.dev/components#routine) | [React](web/tt-routine.tsx) | — |
| [Music home](https://taptrace.dev/components#discover) | [React](web/tt-discover.tsx) | — |
| [Noise gate](https://taptrace.dev/components#noise-gate) | [React](web/tt-noise-gate.tsx) | [Expo](expo/expo-noise-gate.tsx) |
| [Nominate a collector](https://taptrace.dev/components#collect-delegate) | [React](web/tt-collect-delegate.tsx) | [Expo](expo/expo-collect-delegate.tsx) |
| [Onboarding](https://taptrace.dev/components#welcome) | [React](web/tt-welcome.tsx) | — |
| [Order report sections](https://taptrace.dev/components#sections) | [React](web/tt-sections.tsx) | — |
| [Order tracking](https://taptrace.dev/components#orders) | [React](web/tt-orders.tsx) | — |
| [Order your stops](https://taptrace.dev/components#route) | [React](web/tt-route.tsx) | — |
| [Organise tags](https://taptrace.dev/components#tags) | [React](web/tt-tags.tsx) | — |
| [Page address](https://taptrace.dev/components#slug) | [React](web/tt-slug.tsx) | — |
| [Page turn](https://taptrace.dev/components#page-peek) | [React](web/tt-page-peek.tsx) | [Expo](expo/expo-page-peek.tsx) |
| [Pass validation](https://taptrace.dev/components#ticket-stamp) | [React](web/tt-ticket-stamp.tsx) | [Expo](expo/expo-ticket-stamp.tsx) |
| [Path expansion](https://taptrace.dev/components#crumb-trail) | [React](web/tt-crumb-trail.tsx) | [Expo](expo/expo-crumb-trail.tsx) |
| [Peak hour](https://taptrace.dev/components#volume-ridge) | [React](web/tt-volume-ridge.tsx) | [Expo](expo/expo-volume-ridge.tsx) |
| [Pending payment](https://taptrace.dev/components#recovery-retry) | [React](web/tt-recovery-retry.tsx) | — |
| [Permission request](https://taptrace.dev/components#agent-approvals) | [React](web/tt-agent-approvals.tsx) | [Expo](expo/expo-agent-approvals.tsx) |
| [Personalise your feed](https://taptrace.dev/components#interests) | [React](web/tt-interests.tsx) | — |
| [Pin to top](https://taptrace.dev/components#pin-priority) | [React](web/tt-pin-priority.tsx) | [Expo](expo/expo-pin-priority.tsx) |
| [Plan a savings goal](https://taptrace.dev/components#savings) | [React](web/tt-savings.tsx) | — |
| [Plan a sprint](https://taptrace.dev/components#capacity) | [React](web/tt-capacity.tsx) | — |
| [Plan comparison](https://taptrace.dev/components#plans) | [React](web/tt-plans.tsx) | — |
| [Poster colour](https://taptrace.dev/components#poster) | [React](web/tt-poster.tsx) | — |
| [Preferences](https://taptrace.dev/components#preferences) | [React](web/tt-preferences.tsx) | — |
| [Price a scope change](https://taptrace.dev/components#studio-change) | [React](web/tt-studio-change.tsx) | [Expo](expo/expo-studio-change.tsx) |
| [Project board](https://taptrace.dev/components#board) | [React](web/tt-board.tsx) | — |
| [Project handover](https://taptrace.dev/components#license-handover) | [React](web/tt-license-handover.tsx) | — |
| [Prompt redaction](https://taptrace.dev/components#privacy-mask) | [React](web/tt-privacy-mask.tsx) | [Expo](expo/expo-privacy-mask.tsx) |
| [Proration preview](https://taptrace.dev/components#license-proration) | [React](web/tt-license-proration.tsx) | — |
| [Publish an album](https://taptrace.dev/components#visibility) | [React](web/tt-visibility.tsx) | — |
| [Quiet hours](https://taptrace.dev/components#quiet-bell) | [React](web/tt-quiet-bell.tsx) | [Expo](expo/expo-quiet-bell.tsx) |
| [Quote alignment](https://taptrace.dev/components#alignment) | [React](web/tt-alignment.tsx) | — |
| [Rank a backlog](https://taptrace.dev/components#priorities) | [React](web/tt-priorities.tsx) | — |
| [Ranking shift](https://taptrace.dev/components#region-rank) | [React](web/tt-region-rank.tsx) | [Expo](expo/expo-region-rank.tsx) |
| [Read fare restrictions](https://taptrace.dev/components#fares-rules) | [React](web/tt-fares-rules.tsx) | [Expo](expo/expo-fares-rules.tsx) |
| [Read the sync history](https://taptrace.dev/components#connector-log) | [React](web/tt-connector-log.tsx) | [Expo](expo/expo-connector-log.tsx) |
| [Reading size](https://taptrace.dev/components#font-size) | [React](web/tt-font-size.tsx) | — |
| [Rebalance inventory](https://taptrace.dev/components#stock) | [React](web/tt-stock.tsx) | — |
| [Receipt reveal](https://taptrace.dev/components#receipt-peel) | [React](web/tt-receipt-peel.tsx) | [Expo](expo/expo-receipt-peel.tsx) |
| [Reconcile the receipt](https://taptrace.dev/components#tender-receipt) | [React](web/tt-tender-receipt.tsx) | [Expo](expo/expo-tender-receipt.tsx) |
| [Record sign-off](https://taptrace.dev/components#studio-milestone) | [React](web/tt-studio-milestone.tsx) | [Expo](expo/expo-studio-milestone.tsx) |
| [Recover a deployment](https://taptrace.dev/components#release-gate) | [React](web/tt-release-gate.tsx) | — |
| [Recover a split payment](https://taptrace.dev/components#signature-split) | [React](web/tt-signature-split.tsx) | [Expo](expo/expo-signature-split.tsx) |
| [Recovery status](https://taptrace.dev/components#reclaim-summary) | [React](web/tt-reclaim-summary.tsx) | — |
| [Redact a transcript](https://taptrace.dev/components#privacy-lens) | [React](web/tt-privacy-lens.tsx) | — |
| [Redact an identifier](https://taptrace.dev/components#mask) | [React](web/tt-mask.tsx) | — |
| [Redeem a voucher](https://taptrace.dev/components#coupon) | [React](web/tt-coupon.tsx) | — |
| [Redirect a parcel](https://taptrace.dev/components#signature-parcel) | [React](web/tt-signature-parcel.tsx) | [Expo](expo/expo-signature-parcel.tsx) |
| [Redirect a parcel to a locker](https://taptrace.dev/components#parcel-trail) | [React](web/tt-parcel-trail.tsx) | — |
| [Release checklist](https://taptrace.dev/components#launch) | [React](web/tt-launch.tsx) | — |
| [Release the order](https://taptrace.dev/components#supply-release) | [React](web/tt-supply-release.tsx) | [Expo](expo/expo-supply-release.tsx) |
| [Rename a photo](https://taptrace.dev/components#filename) | [React](web/tt-filename.tsx) | — |
| [Replace expired pass](https://taptrace.dev/components#collect-rebook) | [React](web/tt-collect-rebook.tsx) | [Expo](expo/expo-collect-rebook.tsx) |
| [Replacement stock](https://taptrace.dev/components#swap-stock) | [React](web/tt-swap-stock.tsx) | — |
| [Request a quote](https://taptrace.dev/components#quote-request) | [React](web/tt-quote-request.tsx) | [Expo](expo/expo-quote-request.tsx) |
| [Request a swap](https://taptrace.dev/components#rota-request) | [React](web/tt-rota-request.tsx) | [Expo](expo/expo-rota-request.tsx) |
| [Reschedule a meeting](https://taptrace.dev/components#signature-planner) | [React](web/tt-signature-planner.tsx) | [Expo](expo/expo-signature-planner.tsx) |
| [Reschedule the lamp](https://taptrace.dev/components#parcels-slot) | [React](web/tt-parcels-slot.tsx) | [Expo](expo/expo-parcels-slot.tsx) |
| [Reserve a gallery visit](https://taptrace.dev/components#ticket) | [React](web/tt-ticket.tsx) | — |
| [Reserve a theatre seat](https://taptrace.dev/components#signature-theatre) | [React](web/tt-signature-theatre.tsx) | [Expo](expo/expo-signature-theatre.tsx) |
| [Reserve a train ticket](https://taptrace.dev/components#signature-rail) | [React](web/tt-signature-rail.tsx) | [Expo](expo/expo-signature-rail.tsx) |
| [Resolve duplicate email](https://taptrace.dev/components#imports-merge) | [React](web/tt-imports-merge.tsx) | [Expo](expo/expo-imports-merge.tsx) |
| [Resolve missing paperwork](https://taptrace.dev/components#routing-inbox) | [React](web/tt-routing-inbox.tsx) | [Expo](expo/expo-routing-inbox.tsx) |
| [Resolve two playheads](https://taptrace.dev/components#offline-conflict) | [React](web/tt-offline-conflict.tsx) | [Expo](expo/expo-offline-conflict.tsx) |
| [Response time](https://taptrace.dev/components#latency) | [React](web/tt-latency.tsx) | — |
| [Restored service](https://taptrace.dev/components#recovery-receipt) | [React](web/tt-recovery-receipt.tsx) | — |
| [Resume across devices](https://taptrace.dev/components#offline-resume) | [React](web/tt-offline-resume.tsx) | [Expo](expo/expo-offline-resume.tsx) |
| [Resume from checkpoint](https://taptrace.dev/components#connector-resume) | [React](web/tt-connector-resume.tsx) | [Expo](expo/expo-connector-resume.tsx) |
| [Return an item](https://taptrace.dev/components#returns) | [React](web/tt-returns.tsx) | — |
| [Return reference](https://taptrace.dev/components#swap-desk) | [React](web/tt-swap-desk.tsx) | — |
| [Return visits](https://taptrace.dev/components#retention-tiles) | [React](web/tt-retention-tiles.tsx) | [Expo](expo/expo-retention-tiles.tsx) |
| [Reveal a venue pass](https://taptrace.dev/components#ticket-fold) | [React](web/tt-ticket-fold.tsx) | — |
| [Reverse an import](https://taptrace.dev/components#imports-undo) | [React](web/tt-imports-undo.tsx) | [Expo](expo/expo-imports-undo.tsx) |
| [Review an invitation](https://taptrace.dev/components#team-review) | [React](web/tt-team-review.tsx) | — |
| [Review privacy settings](https://taptrace.dev/components#privacy-check) | [React](web/tt-privacy-check.tsx) | — |
| [Review revised rota](https://taptrace.dev/components#rota-revision) | [React](web/tt-rota-revision.tsx) | [Expo](expo/expo-rota-revision.tsx) |
| [Review the audit trail](https://taptrace.dev/components#routing-audit) | [React](web/tt-routing-audit.tsx) | [Expo](expo/expo-routing-audit.tsx) |
| [Route a purchase](https://taptrace.dev/components#routing-path) | [React](web/tt-routing-path.tsx) | [Expo](expo/expo-routing-path.tsx) |
| [Route marker](https://taptrace.dev/components#route-progress) | [React](web/tt-route-progress.tsx) | [Expo](expo/expo-route-progress.tsx) |
| [Run an interval timer](https://taptrace.dev/components#training) | [React](web/tt-training.tsx) | — |
| [Run timeline](https://taptrace.dev/components#agent-timeline) | [React](web/tt-agent-timeline.tsx) | [Expo](expo/expo-agent-timeline.tsx) |
| [Running log](https://taptrace.dev/components#distance) | [React](web/tt-distance.tsx) | — |
| [Scale a recipe](https://taptrace.dev/components#portion) | [React](web/tt-portion.tsx) | — |
| [Schedule EV charging](https://taptrace.dev/components#signature-charge) | [React](web/tt-signature-charge.tsx) | [Expo](expo/expo-signature-charge.tsx) |
| [Schedule wind-down](https://taptrace.dev/components#night-wind) | [React](web/tt-night-wind.tsx) | [Expo](expo/expo-night-wind.tsx) |
| [Search focus](https://taptrace.dev/components#finder) | [React](web/tt-finder.tsx) | [Expo](expo/expo-finder.tsx) |
| [Seat calculator](https://taptrace.dev/components#seats) | [React](web/tt-seats.tsx) | — |
| [Seat map](https://taptrace.dev/components#seat) | [React](web/tt-seat.tsx) | — |
| [Seat summary](https://taptrace.dev/components#license-confirmed) | [React](web/tt-license-confirmed.tsx) | — |
| [Seat swap](https://taptrace.dev/components#seat-picker) | [React](web/tt-seat-picker.tsx) | [Expo](expo/expo-seat-picker.tsx) |
| [Session audit](https://taptrace.dev/components#reclaim-devices) | [React](web/tt-reclaim-devices.tsx) | — |
| [Set a focus interval](https://taptrace.dev/components#focus-dial) | [React](web/tt-focus-dial.tsx) | — |
| [Set a reading target](https://taptrace.dev/components#reading) | [React](web/tt-reading.tsx) | — |
| [Set a sleep routine](https://taptrace.dev/components#signature-sleep) | [React](web/tt-signature-sleep.tsx) | [Expo](expo/expo-signature-sleep.tsx) |
| [Set a stock alert](https://taptrace.dev/components#supply-alert) | [React](web/tt-supply-alert.tsx) | [Expo](expo/expo-supply-alert.tsx) |
| [Set escalation order](https://taptrace.dev/components#fallback) | [React](web/tt-fallback.tsx) | — |
| [Settle the receipts](https://taptrace.dev/components#house-settle) | [React](web/tt-house-settle.tsx) | [Expo](expo/expo-house-settle.tsx) |
| [Share a folder](https://taptrace.dev/components#permissions) | [React](web/tt-permissions.tsx) | — |
| [Shopping bag](https://taptrace.dev/components#cart) | [React](web/tt-cart.tsx) | — |
| [Sidebar fold](https://taptrace.dev/components#rail-fold) | [React](web/tt-rail-fold.tsx) | [Expo](expo/expo-rail-fold.tsx) |
| [Size the first release](https://taptrace.dev/components#studio-scope) | [React](web/tt-studio-scope.tsx) | [Expo](expo/expo-studio-scope.tsx) |
| [Sleep history](https://taptrace.dev/components#sleep) | [React](web/tt-sleep.tsx) | — |
| [Sliding tabs](https://taptrace.dev/components#motion-tabs) | [React](web/tt-motion-tabs.tsx) | — |
| [Source peek](https://taptrace.dev/components#citation-peek) | [React](web/tt-citation-peek.tsx) | [Expo](expo/expo-citation-peek.tsx) |
| [Spending limit](https://taptrace.dev/components#limit) | [React](web/tt-limit.tsx) | — |
| [Split pane](https://taptrace.dev/components#split-view) | [React](web/tt-split-view.tsx) | [Expo](expo/expo-split-view.tsx) |
| [Split the bill](https://taptrace.dev/components#bill-split) | [React](web/tt-bill-split.tsx) | — |
| [Split the total](https://taptrace.dev/components#tender-split) | [React](web/tt-tender-split.tsx) | [Expo](expo/expo-tender-split.tsx) |
| [Start a client brief](https://taptrace.dev/components#studio-intake) | [React](web/tt-studio-intake.tsx) | [Expo](expo/expo-studio-intake.tsx) |
| [Storage cleanup](https://taptrace.dev/components#clean-sweep) | [React](web/tt-clean-sweep.tsx) | [Expo](expo/expo-clean-sweep.tsx) |
| [Store dashboard](https://taptrace.dev/components#dashboard) | [React](web/tt-dashboard.tsx) | — |
| [Store operations](https://taptrace.dev/components#shop-pulse) | [React](web/tt-shop-pulse.tsx) | — |
| [Streaming quality](https://taptrace.dev/components#quality) | [React](web/tt-quality.tsx) | — |
| [Subscription box](https://taptrace.dev/components#subscribe) | [React](web/tt-subscribe.tsx) | — |
| [Switch workspace](https://taptrace.dev/components#workspace) | [React](web/tt-workspace.tsx) | — |
| [Sync orbit](https://taptrace.dev/components#orbit-sync) | [React](web/tt-orbit-sync.tsx) | [Expo](expo/expo-orbit-sync.tsx) |
| [Task list](https://taptrace.dev/components#tasks) | [React](web/tt-tasks.tsx) | — |
| [Tax correction](https://taptrace.dev/components#correction-tax) | [React](web/tt-correction-tax.tsx) | — |
| [Team roles](https://taptrace.dev/components#roles) | [React](web/tt-roles.tsx) | — |
| [Tempo doubling](https://taptrace.dev/components#tempo-grid) | [React](web/tt-tempo-grid.tsx) | [Expo](expo/expo-tempo-grid.tsx) |
| [Tool routing](https://taptrace.dev/components#tool-route) | [React](web/tt-tool-route.tsx) | [Expo](expo/expo-tool-route.tsx) |
| [Traffic mix](https://taptrace.dev/components#traffic-mix) | [React](web/tt-traffic-mix.tsx) | [Expo](expo/expo-traffic-mix.tsx) |
| [Trend window](https://taptrace.dev/components#trend-window) | [React](web/tt-trend-window.tsx) | [Expo](expo/expo-trend-window.tsx) |
| [Trim a voice note](https://taptrace.dev/components#audio-trim) | [React](web/tt-audio-trim.tsx) | — |
| [Trip timeline](https://taptrace.dev/components#trip) | [React](web/tt-trip.tsx) | — |
| [Type scale](https://taptrace.dev/components#size-fit) | [React](web/tt-size-fit.tsx) | [Expo](expo/expo-size-fit.tsx) |
| [Unique visitors](https://taptrace.dev/components#traffic) | [React](web/tt-traffic.tsx) | — |
| [Unlock a city bike](https://taptrace.dev/components#bike) | [React](web/tt-bike.tsx) | — |
| [Uptime calendar](https://taptrace.dev/components#service-grid) | [React](web/tt-service-grid.tsx) | — |
| [Use an attendance pass](https://taptrace.dev/components#standby-entry) | [React](web/tt-standby-entry.tsx) | [Expo](expo/expo-standby-entry.tsx) |
| [Version restore](https://taptrace.dev/components#version-restore) | [React](web/tt-version-restore.tsx) | [Expo](expo/expo-version-restore.tsx) |
| [Virtual card](https://taptrace.dev/components#virtual) | [React](web/tt-virtual.tsx) | — |
| [Voice input](https://taptrace.dev/components#voice-focus) | [React](web/tt-voice-focus.tsx) | [Expo](expo/expo-voice-focus.tsx) |
| [Week calendar](https://taptrace.dev/components#calendar) | [React](web/tt-calendar.tsx) | — |
| [Workspace sidebar](https://taptrace.dev/components#sidebar) | [React](web/tt-sidebar.tsx) | — |
| [Write a morning note](https://taptrace.dev/components#night-log) | [React](web/tt-night-log.tsx) | [Expo](expo/expo-night-log.tsx) |
