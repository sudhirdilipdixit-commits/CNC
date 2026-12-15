import type { StructureResolver } from "sanity/structure";

// Document types that get pulled out of the flat default list and
// regrouped under "Landing Pages" below, so they don't show twice.
const NESTED_UNDER_LANDING_PAGES = new Set(["landingPages", "eastZoneLandingPage"]);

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
                  S.documentList()
                    .title("University Landing Pages")
                    .filter(
                      '_type == "eastZoneLandingPage" || (_type == "landingPages" && pageType == "university")'
                    )
                ),
              S.listItem()
                .title("Course")
                .child(
                  S.documentList()
                    .title("Course Landing Pages")
                    // pageType is no longer an editable field — new documents never
                    // get one set, so treat anything that isn't explicitly the
                    // legacy "university" value as a Course page.
                    .filter('_type == "landingPages" && pageType != "university"')
                ),
            ])
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !NESTED_UNDER_LANDING_PAGES.has(item.getId() ?? "")
      ),
    ]);
