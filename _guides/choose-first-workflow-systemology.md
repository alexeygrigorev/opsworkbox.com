---
author: OpsWorkbox
date: 2026-12-04
layout: editorial
title: "Choose your first workflow with SYSTEMology"
description: "Pick one service you sell and trace it from the first customer request to delivery and payment."
permalink: /guides/choose-first-workflow-systemology/
category: guides
---

Pick a service you already sell and follow one customer's order from the first request to delivery and payment. Put the steps on one sheet. Look for a handoff where people repeatedly wait for the same answer and where someone on the team could own a fix.

David Jenyns calls the broader map a Critical Client Flow in [SYSTEMology](/systemology/). His [explanation of the flow](https://www.systemology.com/critical-client-flow/) starts with the work involved in attracting, converting and serving customers. For a first automation, use that map to choose one piece of work small enough to test on a recent order.

## Follow an order through a CNC shop

A request arrives by email, and the office checks the files before an estimator prices the job. Once the customer sends a purchase order, the shop makes and ships the parts. Billing then sends the invoice.

Ask the office and the lead estimator to show you requests that got stuck. Suppose jobs spent a day in the estimator's queue even though the drawings were incomplete. Try checking the drawing revision when the request arrives. Keep the RFQ on hold with the intake owner, who can ask the buyer for the missing revision. If supplier lead time is where the jobs sit, that intake check might make little difference. [CNC request checklist](/workflows/cnc-rfq/)

## Pick the queue you can observe

For each candidate handoff, note the record that shows when the job began and when it moved on. Write down who can read both. In the shop, the RFQ email gives the arrival time. The estimator's queue can show when a request was ready to price.

For the later handoff from machining to shipping you'd need different records and a different owner. Compare those waits separately so you can see which delay an intake change could affect.

Compare requests that ended up in different queues. The bracket in the CNC workbook waits for an answer from the buyer because the attached drawing says B and the email calls for C. The plate has the right revision, but Purchasing still needs the anodizing price.

Add one recent case that reached estimating with everything in place. If these cases sat for different reasons, keep the waits separate. Otherwise a single average can make the wrong queue look like the place to start.

Agree on a change you can test at the handoff. For the shop it might be checking the drawing and outside price before an estimator takes the request. For the next few jobs, record what arrived complete, what was held and who got each question. That gives you examples to check against after the change.

## Exercise

<table class="workflow-reference" role="table">
  <caption>Three requests to trace with the queue owner</caption>
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Request</th><th scope="col" role="columnheader">What to mark on the map</th></tr></thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader">Bracket with a revision mismatch</th><td role="cell">Record when the email arrived and when intake got the buyer's answer about the drawing.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">Plate waiting for anodizing</th><td role="cell">Record when intake cleared the drawing and when purchasing received the outside price.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">Complete request</th><td role="cell">Record when the estimator could price it. Compare that handoff with the two held requests on the next run.</td></tr>
  </tbody>
</table>

The Map stage in the [AI-Native Business Operating System course](https://maven.com/alexey-grigorev/ai-native-business-operating-system) uses a similar exercise. Once you've picked the handoff, [write down the current rules and the exceptions](/guides/document-a-workflow-before-automating/).
