---
worksheet_file: /assets/worksheets/calibration-lab-intake.xlsx
layout: workflow
title: "Calibration lab intake checklist for incomplete purchase orders"
description: "Before a meter goes to the bench, compare its serial and requested work with the purchase order."
permalink: /workflows/calibration-lab-intake/
niche: calibration-lab-intake
course_title: "Automate Calibration Order Intake"
audience: "Operations and quality teams at independent calibration labs"
---

When a meter comes in, read the serial on the instrument and find it on the purchase order. Then check what the customer asked the lab to do. If there's something you need to ask them, put the item on hold at receiving.

A due date and the words "calibration required" can look complete from the front desk. The technician needs more detail before work begins. [A2LA discusses an order like this](https://a2la.org/laboratories-calibration-providers-lets-talk/) and what happened when it went through receiving.

## Add a check to receiving

Create a row for each instrument in the Worksheet tab. Take the PO reference from the order and copy the serial from the label. Put what the customer asked for in Requested scope, then record whether the scope has been confirmed. Enter the next decision and its owner on the same row. This gives the scheduler somewhere to look before reserving bench time.

<table class="workflow-reference" role="table">
  <caption>What can reach the lab bench</caption>
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Intake record</th><th scope="col" role="columnheader">Status and next action</th></tr></thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader">CAL-16 · Gauge DEMO-162</th><td role="cell">Hold. PO-721 omits the pressure range. Intake gets the customer's reply and saves it with the PO for the authorized reviewer.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">CAL-17 · Meter DEMO-163</th><td role="cell">Bench queue. PO-722 confirms DC voltage. The lab scheduler can assign the approved work.</td></tr>
  </tbody>
</table>

## Decide what reaches the bench

When an item arrives, compare what's on the physical label with the purchase order. Check that the request has the information your lab needs before accepting it. The coordinator asks the customer to supply anything missing and saves the reply on the job.

The lab's authorized reviewer decides whether the job is in scope. Queue approved items for work and keep anything unresolved visible as a hold.

If the customer replaces the purchase order, keep the old version with the reply that changed it. Rechecking an item is easier when both are attached to the same job.

To capture the lab's own stop rules, [watch a receiving coordinator work through a recent hold](/guides/capture-how-the-work-actually-happens/) and ask which facts the authorized reviewer needed.

## Keep serial questions separate from scope questions

When the serial on the instrument differs from the purchase order, save the receiving record and ask the customer which item the purchase order covers. Put the item on hold while that question is open. If a replacement PO arrives, compare its serial and scope with the physical item before you update the row.

Write the scope question in a form the customer can answer. For CAL-16, give them the intake ID, the instrument and the serial, then ask for the pressure range. When they reply, save the exact request with the work order so the reviewer can compare it with the original's wording.
