import type { StructureResolver } from "sanity/structure";

// Document types that get pulled out of the flat default list and
// regrouped under "Landing Pages" below, so they don't show twice.
const NESTED_UNDER_LANDING_PAGES = new Set([
  "landingPage",
  "landingPages",
  "eastZoneLandingPage",
]);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Landing Pages")
        .child(
          S.list()
            .title("Landing Pages")
            .items([
              S.listItem()
                .title("University")
                .child(
                  S.list()
                    .title("University Landing Pages")
                    .items([
                      S.documentTypeListItem("eastZoneLandingPage").title(
                        "East Zone — Top 10 Distance MBA"
                      ),
                      S.listItem()
                        .title("University Grid Pages")
                        .child(
                          S.documentList()
                            .title("University Grid Pages")
                            .filter('_type == "landingPages" && pageType == "university"')
                        ),
                    ])
                ),
              S.listItem()
                .title("Course")
                .child(
                  S.documentList()
                    .title("Course Grid Pages")
                    .filter('_type == "landingPages" && pageType == "course"')
                ),
              S.documentTypeListItem("landingPage").title(
                "Landing Page (old, deprecated)"
              ),
            ])
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !NESTED_UNDER_LANDING_PAGES.has(item.getId() ?? "")
      ),
    ]);
