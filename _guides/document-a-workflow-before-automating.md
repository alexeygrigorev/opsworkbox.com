---
author: OpsWorkbox
date: 2026-12-04
layout: editorial
title: "How to document a workflow before you automate it"
description: "Write down who picks up the job, what they look at and when they need someone else."
permalink: /guides/document-a-workflow-before-automating/
category: guides
---

Take the last job somebody had to ask you about. Write down what started it, what the person had in front of them and who decided it was finished. If there's no example of a finished job, find one before you start building anything.

## Put one job on paper

Say a boat dealer has an approval in the manufacturer's portal and a credit memo in accounting. The person checking the claim has to know which records belong together and whom to ask if the amounts differ.

<table class="workflow-reference" role="table">
  <caption>What to write down for a marine warranty claim</caption>
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Part of the procedure</th><th scope="col" role="columnheader">Record or decision</th></tr></thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader">Start</th><td role="cell">The manufacturer's decision or the first posted credit arrives. Note whether the other record is present.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">Match</th><td role="cell">Use the repair order number and claim ID to match the approved amount with the ledger entry.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">Exception</th><td role="cell">Send missing or partial credits to accounting with the decision and the credit memo.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">Finish</th><td role="cell">Close the row once accounting records the match or explains and accepts the difference.</td></tr>
  </tbody>
</table>

Write the name of the person who owns the register on the same page. Give them a way to see when a row was closed and by whom. They can then work out which rule went wrong if the difference shows up again. [Marine warranty reconciliation worksheet](/workflows/marine-warranty/)

## Write down the cases that need a person

For each decision, give the next person the record to check and a place to leave their answer. In the marine sheet, the maker and claim ID connect the dealer record to the credit memo. If two memos reference the same claim, accounting needs the amount that belongs to that claim from each memo. Put the memo numbers on the register so a colleague can repeat the comparison.

Separate the amount the dealer filed for from the amount the maker approved. In the worked example, $480 was filed and $300 posted on CM-094. The approval is still missing, so the warranty desk needs to get it before explaining the $180 difference. Put that question under Next action and assign it to the person who can retrieve the approval. If there's a second memo, record it separately before updating the posted total.

Write the review criteria before setting up notifications. For this job, the system can find candidate records and show which fields differ. Someone from the warranty desk or accounting confirms which records belong together and decides whether to close the claim. Give that person the identifiers and amounts they need to reproduce the check. Record the rule somewhere the person who handles next week's cases can update it.

## Try it at the next handoff

<figure><picture><source media="(max-width: 480px)" srcset="/assets/workflows/course-workflow-loop-mobile.svg" width="352" height="537"><img src="/assets/workflows/course-workflow-loop.png" width="600" height="620" loading="lazy" decoding="async" alt="Map the work, specify the rule, build the automation and prove it on a worked case. Send a missing rule back to Specify and take a passing case into Run."></picture></figure>

Give a colleague the page and two sample claims. One has the expected credit and the other has a smaller credit with no explanation. Check where each claim ends up and what the colleague writes for the open case. There may be an instruction you read differently from each other. Fix that instruction and try again.

Once your colleague can work the claims, keep the same cases to check your automation. In the [AI-Native Business Operating System course](https://maven.com/alexey-grigorev/ai-native-business-operating-system), Map and Specify come before Build. In Prove, check the output on cases like these. In Run, the owner reviews exceptions and updates the instructions as the work changes.

If you're missing steps because somebody does the work from memory, [watch them run a case](/guides/capture-how-the-work-actually-happens/).
