---
author: OpsWorkbox
date: 2026-12-04
layout: editorial
title: "OpsWorkbox vs Process Street for repeat work"
description: "The packing slip and invoice disagree. Here's how each tool routes the fix."
permalink: /compare/opsworkbox-vs-process-street/
category: compare
reviewed: 2026-12-03
---

We'd use OpsWorkbox if a named person is going to run the procedure from a Card. If the answer on a form needs to change which tasks appear, we'd try Process Street. Both can keep the instructions where the person doing the work can find them.

OpsWorkbox publishes this site. We checked the product documentation on 3 December 2026.

## Product screenshots

<figure class="comparison-screenshot">
  <a href="/assets/comparison-screenshots/dental-supply-exception.webp" aria-label="Open the OpsWorkbox screenshot at full size">
    <img src="/assets/comparison-screenshots/dental-supply-exception.webp" width="680" height="674" alt="OpsWorkbox Card for a glove shortage. The quantity check is done, the supplier's response is outstanding, and the credit memo check is blocked." loading="lazy" decoding="async">
  </a>
  <figcaption>The sample glove shortage in OpsWorkbox. Accounts payable waits for the supplier's correction before checking the credit memo. Screenshot from the OpsWorkbox demo workspace.</figcaption>
</figure>

<figure class="comparison-screenshot">
  <a href="https://www.process.st/help/wp-content/uploads/2024/02/add-more-rules.png" aria-label="Open the Process Street screenshot at full size" referrerpolicy="no-referrer">
    <img src="https://www.process.st/help/wp-content/uploads/2024/02/add-more-rules.png" width="1024" height="512" alt="Process Street's Conditional Logic editor shows a leave-approval rule and the option to add another rule." loading="lazy" decoding="async" referrerpolicy="no-referrer">
  </a>
  <figcaption>A rule in Process Street's leave request example. A choice in the form determines whether a task appears. <a href="https://www.process.st/help/docs/conditional-logic/">Screenshot source: Process Street Help Center</a>.</figcaption>
</figure>

## Product documentation

<table class="comparison-table" role="table">
  <caption>Documentation for a short shipment</caption>
  <thead>
    <tr role="row"><th scope="col" role="columnheader">Job</th><th scope="col" role="columnheader">OpsWorkbox</th><th scope="col" role="columnheader">Process Street</th></tr>
  </thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader">Share the procedure</th><td role="cell"><span class="comparison-table-label" aria-hidden="true">OpsWorkbox</span>Keep SOPs in a nested catalog and link a Template to an SOP. <a href="https://github.com/alexeygrigorev/opsworkbox/blob/5a9eeafa338a7cbf45d26237a189705ac7881520/README.md#json-api">OpsWorkbox README</a></td><td role="cell"><span class="comparison-table-label" aria-hidden="true">Process Street</span>Keep the SOP in a Page and link to it from the workflow. <a href="https://www.process.st/help/docs/pages/">Process Street Pages</a></td></tr>
    <tr role="row"><th scope="row" role="rowheader">Run the work</th><td role="cell"><span class="comparison-table-label" aria-hidden="true">OpsWorkbox</span>Start a Card from a Template. The Card gets Tasks with the configured assignments, prerequisites, and checklists. <a href="https://github.com/alexeygrigorev/opsworkbox/blob/5a9eeafa338a7cbf45d26237a189705ac7881520/README.md#cards-and-templates">OpsWorkbox Cards and Templates</a></td><td role="cell"><span class="comparison-table-label" aria-hidden="true">Process Street</span>Start a workflow run with tasks and form fields. Fill in the run fields to keep data with the case. <a href="https://www.process.st/help/docs/running-workflows/">Process Street workflow runs</a></td></tr>
    <tr role="row"><th scope="row" role="rowheader">Handle an exception</th><td role="cell"><span class="comparison-table-label" aria-hidden="true">OpsWorkbox</span>Describe the decision in the SOP and assign a review Task. Template Tasks can require a link or an attachment. <a href="https://github.com/alexeygrigorev/opsworkbox/blob/5a9eeafa338a7cbf45d26237a189705ac7881520/README.md#cards-and-templates">OpsWorkbox Cards and Templates</a></td><td role="cell"><span class="comparison-table-label" aria-hidden="true">Process Street</span>Branch on an answer using Conditional Logic. Approval tasks record a reviewer's decision in the run. <a href="https://www.process.st/help/docs/conditional-logic/">Conditional Logic</a> and <a href="https://www.process.st/help/docs/approvals/">approvals</a></td></tr>
  </tbody>
</table>

## The same short shipment in both tools

A dental clinic ordered ten packs of gloves and only eight arrived. The supplier billed all ten. A reviewer needs the purchase order and receiving note to ask about the difference.

In OpsWorkbox we'd open a Card from a supply exception Template. The first Task checks the quantity. The next one asks procurement to record the supplier's response. Accounts payable closes the case after it can verify the correction. Put the rule for splitting a partial delivery in the SOP so the reviewer can find it next time.

In Process Street we'd have the reviewer record the ordered and received quantities. Add a field called "Short shipment confirmed" and use the answer to show the shortage steps. The accounting team can see the approval decision in the run.

Try a single case first. In Process Street, check that the shortage steps show up and the reviewer's decision stays with the run. In OpsWorkbox, check whether someone can follow the SOP and tell who has the next Task.

## Check the second run without the shortage

For the first run, leave the vendor's correction out of the packet. Ask the reviewer to finish the shortage case. Ask them to find the PO and receiving note, then show whose reply is missing.

In the Process Street setup, check that the configured branch leads to procurement and the reviewer can see the approval when it arrives. In the OpsWorkbox setup, check where the procurement Task and evidence link appear on the Card.

On the next run, give them a delivery that matches the invoice and an actual receiving note. Use a fresh run or Card. Ask the reviewer to tell you what they can skip, and where the record of that decision lives. If both cases follow the same steps in your design, a short SOP with assigned Tasks may be enough. If the second case needs an entirely different chain of checks and approvals, test how the configured branch works before committing to the tool.

The [dental supply reconciliation worksheet](/workflows/dental-procurement/) has the fields you can put into either product. See the [Trainual comparison](/compare/opsworkbox-vs-trainual/) if you're choosing a tool for training people on the procedure.
