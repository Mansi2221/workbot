import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { SiteHeader } from "./site-header";

test("SiteHeader renders brand and navigation links", () => {
  const html = renderToStaticMarkup(<SiteHeader />);
  expect(html).toContain("WorkBot");
  expect(html).toContain('href="/"');
  expect(html).toContain('href="/settings"');
});
