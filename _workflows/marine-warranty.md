---
layout: workflow
title: "Marine warranty claims tracker for boat dealers"
description: "Match a manufacturer's credit memo to the repair order and claim. Use the approved amount to work out whether the dealer is still owed money."
permalink: /workflows/marine-warranty/
niche: marine-warranty
course_title: "Automate Marine Warranty Reconciliation"
audience: "Marine dealership service managers and warranty administrators"
worksheet_file: /assets/worksheets/marine-warranty.xlsx
worksheet_tool: marine-warranty
---

The dealership claimed $480 on repair order RO-512, but accounting posted only $300 from credit memo CM-094. Before chasing the manufacturer for the other $180, the warranty desk needs to check how much labor the manufacturer approved. The difference between the claim and the credit shows which row to investigate first.

## Match the credit to a claim

Start with the blank Worksheet tab and give each claim its own row. Record the manufacturer, repair order and claim ID together. Two claims can have the same dollar amount. Use the reference on the credit memo and the original claim record to confirm which row the credit belongs to.

Once accounting confirms the match, enter the credit and record the memo reference. If two memos cover the same claim, keep both references with the row and add the posted amounts. If one memo covers several claims, use the amount that belongs to the claim you're checking. Ask accounting to confirm the allocation if the memo is unclear.

On the Worked example tab, RO-512 stays open because there's a partial credit to investigate. The other row, RO-513, has a $125 claim and a matching $125 credit under CM-095. Accounting and the warranty desk can use the memo reference to confirm the match before they close that row.

## Check the claim, approval and credit separately

In the [credit check](#marine-credit-check), enter the claim and the total posted credit in USD. Add the approval if you have it on file. Leave it blank while you wait for a decision. If you've checked and found that nothing has posted, enter zero for the credit total.

<table class="workflow-reference" role="table">
  <caption>What the approval changes on RO-512</caption>
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Approval on file</th><th scope="col" role="columnheader">What the warranty desk checks next</th></tr></thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader">Unknown</th><td role="cell">The $480 claim is $180 above the $300 posted credit. Get the manufacturer's approval before calling the difference payable.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">$400 in this example</th><td role="cell">$80 is outside the approval. $100 of the approved credit is still to collect.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">$300</th><td role="cell">The approval and credit match. Keep the other $180 with the claim if the warranty desk plans to ask for a reconsideration.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">Below the posted credit</th><td role="cell">Keep the claim open. Look for an updated approval and check whether part of the memo belongs to another claim.</td></tr>
  </tbody>
</table>

## Leave a follow-up someone else can pick up

For an unexplained difference, write down the specific evidence you need. The warranty desk might need the manufacturer's labor decision. Accounting might need to confirm which claim got a credit. Name the responsible person and keep the approval or memo link with the row so the next review starts from the same records.

When the warranty desk reviews open claims, start with rows that have no approval on file and rows where an approved balance remains. Check the original references again when a new memo arrives. Compare the approval with the posted amounts, then check for any unresolved claim lines. Once they match and every line is accounted for, record the reconciliation and close the row.

DockMaster describes how Prince William Marine's warranty desk uses reconciliation and parts tracking reports. The Marine Retailers Association of the Americas also offers a claims tracker to keep for each manufacturer. If you use a manufacturer's tracker, keep the same claim and repair order references in both records. Accounting can then find the corresponding credit. [Prince William Marine case study](https://www.dockmaster.com/case-studies/prince-william-marine) · [MRAA warranty claims tracker](https://mraa.com/outperform-in-service-and-parts/)

[Document who looks for each missing record](/guides/document-a-workflow-before-automating/) before you set up reminders for open claims.
