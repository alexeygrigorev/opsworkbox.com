# Starter course page

The primary action is Buy course. The page shows a US$299 one-time price per team, the working example, and the course project. The price comes from the team's original starter offer hypothesis. Keep the same price across the industry examples so the funnel results are comparable.

Use the white public masthead, a short mobile hero, and the existing slate-blue button. Put the course content and the Maven cohort link below the first action. For each preselected workflow, show the matching working example and test. An unknown workflow falls back to the shared course offer.

The Buy button opens a waitlist dialog. It states that checkout is closed and no payment is taken. Collect an email for enrollment updates and retain the selected workflow in the existing signup request. Verify the dialog works with keyboard, validation, retries, and success before releasing. The buy event is the standalone price-interest signal. Keep it separate from a saved signup and from a sale.

Change `price_usd` in `_data/starter_course.yml` to update the visible price. Course examples are in `_data/starter_course_cases.json`. The current offer has no checkout method or payment processor.
