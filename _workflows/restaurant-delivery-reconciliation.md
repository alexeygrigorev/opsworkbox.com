---
worksheet_file: /assets/worksheets/restaurant-delivery-reconciliation.xlsx
layout: workflow
title: "Restaurant delivery payout reconciliation checklist"
description: "Use your delivery statements to explain the deposits in the bank."
permalink: /workflows/restaurant-delivery-reconciliation/
niche: restaurant-delivery-reconciliation
course_title: "Automate Delivery Payout Reconciliation"
audience: "Restaurant group controllers and revenue accountants"
---

Match the delivery statement to the restaurant's POS orders by location and order ID. Then check which statement settlements make up the bank deposit. Put unexplained refunds and charges in a queue with the order and statement records.

Say an order arrived on the last day of the month and a refund shows up on the next statement. Keep the sale on the original order record. Use the platform, location and order ID to link the later adjustment back to it.

## Build a payout workbook

Enter order and payout comparisons in the Worksheet tab using the sample rows in Worked example. If you need separate records for the order and bank checks, add the following tabs to your own copy.

- Orders. Keep one row per platform, location and order ID, with its order date and POS total.
- Statement. Record the settlement ID, entry ID and order reference where available. Keep the signed amount, entry type and adjustment date. A later refund gets its own row for that payout period.
- Deposits. Store the bank reference and deposit date with the amount. Record which settlement or settlements match.
- Exceptions. Record the location, unexplained amount, and evidence. Keep the review decision with any credit that actually posts.

## Compare the two orders in BATCH-57

<table class="workflow-reference" role="table">
  <caption>Two orders in BATCH-57</caption>
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Order</th><th scope="col" role="columnheader">Status and next action</th></tr></thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader">ORD-208 · $18.75 expected, $13.75 paid</th><td role="cell">Refund mismatch. The POS net was $26.30 and a $5 refund is recorded. Look for a second refund or another adjustment. Keep any dispute and later credit with the order.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">ORD-209 · $15.10 expected and paid</th><td role="cell">Record the matching settlement. Leave ORD-208 open until the separate difference is explained.</td></tr>
  </tbody>
</table>

To agree when a difference is cleared, [write down the payout handoff](/guides/document-a-workflow-before-automating/) with a late refund and a credit that has actually posted.

## Explain the deposit separately

After the order checks, match the settlement total to the bank deposit. Compare the bank reference and deposit date with the statement before looking for differences. If a deposit covers several locations, keep the order checks at location level and reconcile the deposit to the combined settlement records.

Keep commissions, refunds and promotions in separate statement entries where the platform lists them that way. A dispute for a charge stays open until the platform decides it or finance finds a related credit. Otter describes a service that can identify and dispute some delivery charges. If you use a service like that, keep the marketplace's final decision and the payout showing the credit with the original order. [Otter's description of revenue recovery](https://www.tryotter.com/products/revenue-recapture)
