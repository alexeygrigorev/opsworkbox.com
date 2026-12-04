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

<figure><img src="/assets/workflows/marine-warranty-still-life.webp" width="1120" height="747" loading="lazy" decoding="async" alt="An outboard motor beside a service record on a marina workbench."><figcaption>Illustration.</figcaption></figure>

## Match the credit to a claim

Start with the blank Worksheet tab and give each claim its own row. Record the manufacturer, repair order and claim ID together. Two claims can have the same dollar amount. Use the reference on the credit memo and the original claim record to confirm which row the credit belongs to.

Once accounting confirms the match, enter the credit and record the memo reference. If two memos cover the same claim, keep both references with the row and add the posted amounts. If one memo covers several claims, use the amount that belongs to the claim you're checking. Ask accounting to confirm the allocation if the memo is unclear.

On the Worked example tab, RO-512 stays open because there's a partial credit to investigate. The other row, RO-513, has a $125 claim and a matching $125 credit under CM-095. Accounting and the warranty desk can use the memo reference to confirm the match before they close that row.

## Check the claim, approval and credit separately

In the [credit check](#marine-credit-check), enter the claim and the total posted credit in USD. Add the approval if you have it on file. Leave it blank while you wait for a decision. If you've checked and found that nothing has posted, enter zero for the credit total.

For RO-512, start with the $480 claim and $300 credit. The check shows a $180 difference and leaves the approval unknown. Now enter $400 as a hypothetical approval. Of the original $480, that leaves $80 outside the approval and $100 of approved credit still to collect.

If the manufacturer approved $300 and accounting posted the same amount, the approved balance is zero. The $180 still matters if the warranty desk plans to ask the manufacturer to reconsider part of the approval. Keep the discussion with the claim row and assign it to the person handling the appeal. If the posted amount is higher than the approval on file, keep the claim open. Look for an updated approval or check whether the same memo covers another claim.

## Leave a follow-up someone else can pick up

For an unexplained difference, write down the specific evidence you need. The warranty desk might need the manufacturer's labor decision. Accounting might need to confirm which claim got a credit. Name the responsible person and keep the approval or memo link with the row so the next review starts from the same records.

When the warranty desk reviews open claims, start with rows that have no approval on file and rows where an approved balance remains. Check the original references again when a new memo arrives. Compare the approval with the posted amounts, then check for any unresolved claim lines. Once they match and every line is accounted for, record the reconciliation and close the row.

DockMaster describes how Prince William Marine's warranty desk uses reconciliation and parts tracking reports. The Marine Retailers Association of the Americas also offers a claims tracker to keep for each manufacturer. If you use a manufacturer's tracker, keep the same claim and repair order references in both records. Accounting can then find the corresponding credit. [Prince William Marine case study](https://www.dockmaster.com/case-studies/prince-william-marine) · [MRAA warranty claims tracker](https://mraa.com/outperform-in-service-and-parts/)

[Document who looks for each missing record](/guides/document-a-workflow-before-automating/) before you set up reminders for open claims.
