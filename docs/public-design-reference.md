# Public design reference

The approved source is the public homepage at `02fea51cb61b0adcfc88004743b4f6e4f5baa2f4`. Its white canvas, navy Inter headings, slate-blue actions, light sign-in button, and thin dividers define the public site.

## Layout

- Share the original 66rem frame, 24px gutters, and masthead across every public route.
- Keep the homepage hero and feature row in their original positions.
- Give the library pages the homepage's left alignment and generous introductory spacing. Show the guides as simple ruled lists that stack on phones.
- Align article titles and prose with the same left edge. Limit line length in the article body and keep the worksheet and course actions near the content.
- Use the reference's white surface regardless of the operating system theme. Select the corresponding light diagram at each width.

The archive contains one page. The collection, article, course, and policy layouts are adaptations of that page's visual style.

## Release check

Build the site and open the homepage, each index, the articles, the course and cohort pages, and the policies at 360, 768, and 1280 pixels. Repeat with the browser's preferred color scheme set to dark. Verify the white canvas, shared masthead geometry, slate-blue links and primary actions, visible navigation, responsive diagrams, and lack of horizontal scrolling. Inspect the live `/workflows/` route through its homepage link before closing a sitewide design change.

## Workflow directory

The homepage's first action opens Operations by industry. The directory starts with 15 links named for the reader's business. Each link jumps to its own niche, with the matching workflow guide and directly relevant articles. Preserve this distinction when adding a niche. Put its directory name and article links in `_data/workflow_map.yml`, with the same `niche` value used by its guide and course attribution.

After each push, inspect the deployed pages in Chromium at 360, 768, and 1280 pixels. Open the reported route and its related pages, and scroll through each changed section. Check the gaps around headings and dividers, alignment with the masthead, clipping, horizontal overflow, responsive images, and the states behind each primary action. Save the screenshots and verify the live result after any correction.
