# Mountain CSV checker

[Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/fhnfablpgpoegnplknknneeagbjcbbgp) · [Product Hunt](https://www.producthunt.com/products/mountain-csv-checker?launch=mountain-csv-checker)

[Check a file](https://jwarre-syscall.github.io/csv-header-checker/data-qa-studio.html#check) · [Compare column names](https://jwarre-syscall.github.io/csv-header-checker/) · [Free tool library](https://jwarre-syscall.github.io/csv-header-checker/library.html)

Try a CSV cleanup exercise in the browser. No sign-in or software installation. Start with a fictional export, or choose a small file and inspect matches before changing the original.

[Watch two 16-second examples](https://jwarre-syscall.github.io/csv-header-checker/data-qa-studio.html#watch) or expand the text walkthroughs.

## Pick a case

| Practice file | What to check |
| --- | --- |
| [Shopify-style export](https://jwarre-syscall.github.io/csv-header-checker/data-qa-studio.html#shopify) | Keep valid items even when an order-level total is blank. |
| [Shop orders](https://jwarre-syscall.github.io/csv-header-checker/data-qa-studio.html#orders) | Compare all fields before dropping a repeated line. |
| [Inventory](https://jwarre-syscall.github.io/csv-header-checker/data-qa-studio.html#inventory) | Distinguish a repeated SKU across locations from a duplicate count. |
| [Invoices](https://jwarre-syscall.github.io/csv-header-checker/data-qa-studio.html#invoices) | Keep distinct services under one invoice number. |

Choose **Check my answer** to see the result. **Copy practice link** shares only the fictional case. The [order exercise ZIP](Mountain-CSV-Sample.zip) contains a separate offline exercise and answer key.

## Limits and privacy

The CSV preview accepts comma-separated UTF-8 files with headers up to 256 KiB, 32 columns and 500 data rows. It shows up to 25 rows. File processing runs locally in a sandboxed frame. The site may count anonymous page events, including use of a tool and product-link clicks. File names, fields and results stay in the browser. Keep a backup and check the source system before deleting any matches. This site does not modify store records.

The homepage header checker compares column names and order, including quoted commas and doubled quotes, in two single header rows up to 16,384 characters each. It does not validate the entire file.

## Contribute a small reproducible example

1. [Check existing issues](https://github.com/jwarre-syscall/csv-header-checker/issues) for the same behavior.
2. Reproduce the issue with **invented** values and a few lines of CSV. Never post a customer file, account identifier, secret, order number from a real store or screenshot with personal information.
3. [Report a case](https://github.com/jwarre-syscall/csv-header-checker/issues/new?template=csv-case.md) with the tool name, browser, options, expected rows and observed rows. If reporting a safety concern, avoid publishing private details.
4. For a proposed change, include a minimal before-and-after example. Confirm that the four links above still open their intended practice cases and that clearing a chosen file removes the preview. Please do not add tracking or network calls.

## Further reading

- [Shopify order CSV documentation](https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders) explains order exports. Our simplified independent example is not an import template.
- [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180) describes common CSV conventions.
- [AwesomeCSV](https://github.com/secretGeek/awesomeCSV) lists alternative tools for larger data and specialized workflows.

The public repository contains the free checker and examples. The separate [Mountain Data & QA Studio](https://mountaindigitaltools.itch.io/mountain-data-qa-studio) costs $9 and adds offline export, audit logs and saved sessions. Its software is excluded from this repository.
