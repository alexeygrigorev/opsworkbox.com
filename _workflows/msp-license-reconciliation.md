---
worksheet_file: /assets/worksheets/msp-license-reconciliation.xlsx
layout: workflow
title: "MSP license reconciliation worksheet for monthly billing"
description: "Before you close MSP billing, check why the draft invoice says 30 seats when the vendor charged for 32."
permalink: /workflows/msp-license-reconciliation/
niche: msp-license-reconciliation
course_title: "Automate MSP License Reconciliation"
audience: "Managed service providers with multiple software distributors"
---

Start with the distributor's billing line. Look up the client and product in your professional services automation system, then compare the billable seats in the agreement with the draft invoice. I'd leave any line I couldn't match in the billing team's queue until they decide what belongs on the invoice.

Pick a vendor whose file someone has to go through by hand every month. Ask them to show you a line that takes them a while. If they know a customer by a name that appears nowhere in your billing system, put that alias in its own sheet. [The centrexIT team describes a similar mapping](https://rewst.io/success-stories/how-centrexit-recovered-160-hours-a-month-using-rewst) for work that starts in Pax8 and ends in QuickBooks. Its uncertain matches go to somebody for review.

## Set up the workbook

Enter reconciliation results in the Worksheet tab using the sample rows in Worked example. If you want to keep the vendor export and approved mappings in the workbook, add tabs for them to your own copy. Confirm the billing period when you import the bill and leave the original vendor rows intact.

The worksheet uses Vendor item, Customer, Agreement ID and Billing period to identify the comparison. Copy the distributor's count into Vendor seats and the draft invoice count into Billed seats. Keep an export reference with the row and note which agreement applied for that period.

<table class="workflow-reference" role="table">
  <caption>Two distributor lines still open</caption>
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Vendor item</th><th scope="col" role="columnheader">Status and next action</th></tr></thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader">SKU-Office · AGR-14, January 2027</th><td role="cell">Seat mismatch. The distributor lists 32 seats and the draft bills 30. The billing analyst checks the effective date and the agreement for the two added seats.</td></tr>
    <tr role="row"><th scope="row" role="rowheader">SKU-Security · Five seats</th><td role="cell">Unmapped. The service desk finds the customer and agreement. If several mappings could apply, record who approved the final one.</td></tr>
  </tbody>
</table>

[Write down the line-matching rule](/guides/document-a-workflow-before-automating/) with one vendor alias and one seat count that changes mid-month.

## Recheck the draft after corrections

If the distributor also sent a credit, tie it to the same item and period before you clear the mismatch. Keep the original quantities alongside the reviewed numbers. For a customer who moved plans during the month, note when each mapping took effect so a later correction uses the appropriate agreement.

Before you send the draft to billing, check that you imported each source line once. If you rerun an import, compare the distributor, billing period and original line ID so a second copy doesn't add seats. Save the reviewed invoice draft with the decision for each line you changed.
