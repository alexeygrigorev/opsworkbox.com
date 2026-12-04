---
worksheet_file: /assets/worksheets/dental-procurement.xlsx
layout: workflow
title: "Dental supply reconciliation across clinics"
description: "Match the pack on the invoice to the items the clinic received."
permalink: /workflows/dental-procurement/
niche: dental-procurement
course_title: "Automate Dental Supply Reconciliation"
audience: "Dental group procurement and operations teams"
---

Start with the clinic's receiving note. Match it to the purchase order and then the invoice, line by line. Procurement can check a price, and the clinic can confirm what arrived. Accounts payable closes the case when it sees the corrected invoice or posted credit.

I'd try this with one supplier that serves two locations. Suppose both clinics order gloves on the same day. Use the purchase order to identify which clinic should be charged. In Method's case study, Bain Dental Group kept its suppliers while bringing purchasing across offices into one system. [Bain Dental Group case study](https://www.methodusa.com/bain-dental-group)

## Reconciliation worksheet

Use the Worksheet tab to check each invoice line, following the sample rows in Worked example. If the team needs more detail, add any of these fields to its own log.

- Clinic and purchase order. Record the ordering site and its cost center with the PO number.
- Item and pack size. Copy the supplier item ID and the quantity unit on the order.
- Ordered and received. Record both quantities and link to the receiving note.
- Agreed and invoiced. Enter both unit prices and a reference to the invoice line.
- Reason and reviewer. Identify the problem, then assign it to the person who can resolve it.
- Resolution. Save the credit memo or corrected invoice reference along with the posting date.

## Compare the order unit with the invoice unit

On the Worked example tab, PO-51 ordered gauze in packs of 100. The clinic received four packs and invoice INV-179 lists 400 individual pieces. Write both quantities in their original units.

Four packs of 100 explain the quantity on the invoice. Next procurement checks whether the supplier priced the line by pack or by piece. Keep the line in Check units until they confirm the price basis.

If you convert a unit on the sheet, keep the supplier's original quantity and unit next to your calculation. Link the item or price record that gives the pack size. This lets a reviewer check the same conversion if the supplier later replaces the invoice.

[Write down how the receiving check works](/guides/document-a-workflow-before-automating/) using one partial delivery and the record accounts payable needs to close it.

## Find the posted credit

PO-52 ordered gloves in cartons. The clinic received three cartons and INV-180 bills four. Ask receiving whether the fourth carton arrived separately or is still due. Check for a receiving note for that delivery before deciding the invoice line needs a correction.

<table class="workflow-reference" role="table">
  <caption>What to give accounts payable</caption>
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Record</th><th scope="col" role="columnheader">Where it fits</th></tr></thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader">PO-52</th><td role="cell">Identifies the ordering clinic and the ordered quantity.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">INV-180 and the receiving note</th><td role="cell">Shows the four cartons billed against the three the clinic received. Save the reason for the difference with the original invoice line.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">Credit memo CM-08</th><td role="cell">Keep Credit pending until accounts payable confirms where the memo posted. Record the posting against the row.</td></tr>
  </tbody>
</table>
