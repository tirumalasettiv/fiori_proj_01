# Test Cases for fiori_proj_01 → UI5 v1.136.0
Generated: 2026-11-29 11:12:09 UTC
Summary: Unit: 4 | Integration: 4 | Regression: 4 | Manual: 0 | Total: 12

> **Scope:** AIFIX issues (26) + MANUAL/TODO:Retrofit items (0) across 4 rule(s).
> **Usage:** Execute each test case after deploying the remediated application.

---
## Changes Overview

### Controller (`webapp/controller/Main.controller.js`)
- **[L248–252]** `ValueHelpDialog#getTable()` → `ValueHelpDialog#getTableAsync()` (deprecated since 1.60.0); synchronous table retrieval replaced with async Promise-based flow including row/model/binding configuration

### View (`webapp/view/Main.view.xml`)
- **[L7]** `FilterBar#showClearButton` removed (deprecated since 1.84; no replacement)
- **[L11, L21, L27, L34, L40, L47, L58, L65, L72, L78]** `FilterGroupItem#visibleInAdvancedArea` → `visibleInFilterBar` (deprecated since 1.26.1)
- **[L31, L37, L43, L68, L75, L81]** `Input#valueHelpOnly` removed (deprecated since 1.119; no replacement)
- **[L49]** Event handler `onSelect` → `.onSelect` (dot-prefix notation required for controller-bound handlers)
- **[L67, L74, L80]** Event handler `onValueHelpRequested` → `.onValueHelpRequested` (dot-prefix notation required)
- **[L87]** `Table#visibleRowCount` → `rowMode` aggregation (deprecated since 1.119)
- **[L87]** Event handler `onSARowSelect` → `.onSARowSelect` (dot-prefix notation required)

### Manifest (`webapp/manifest.json`)
- **[L2]** `_version` migrated to `2.0.0` or higher (Manifest Version 2)
- **[L58]** `minUI5Version` updated to `1.136.0` or higher

---

## Unit Tests (4)

### [UT-001] ValueHelpDialog getTableAsync Replaces Synchronous getTable
Files: `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. Open the browser console and navigate to the main view of `fiori_proj_01`
2. Trigger a Value Help dialog (e.g., click the value help icon on a Customer Code or Site Code input field)
3. Wait for the Value Help dialog to fully open
4. In the browser console, verify that no call to `getTable()` appears in the call stack (use a breakpoint or console spy on `ValueHelpDialog.prototype.getTable`)
5. Verify that `getTableAsync()` is called and resolves a Promise before table row/model/binding configuration executes
6. Inspect the resolved table: confirm rows, model, and binding are set after the Promise resolves (not before)

**Expected:**
- `getTable()` is never invoked; `getTableAsync()` is called and returns a Promise
- Table model, row count, and binding are configured only inside the `.then()` / `await` callback
- No console warning: *"Call to deprecated function 'getTable'"*
- Value Help dialog table displays data correctly, identical to pre-migration behavior

---

### [UT-002] FilterBar Deprecated Properties Removed (showClearButton, visibleInAdvancedArea → visibleInFilterBar)
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Load the main view and open browser DevTools
2. Inspect the rendered `FilterBar` DOM: confirm no `showClearButton`-related attribute or CSS class is applied
3. Programmatically access the `FilterBar` control via `sap.ui.getCore().byId("filterBar")` (or equivalent `this.byId`) in the console
4. Call `.getShowClearButton()` and verify it returns `undefined` or the property does not exist on the instance
5. For each `FilterGroupItem` (SellingErp, QspmSaNo, CustomerCode, SiteCode, and remaining items), call `.getVisibleInFilterBar()` and confirm it returns `true`
6. Confirm `.getVisibleInAdvancedArea()` does not exist or returns `undefined` on each item

**Expected:**
- `showClearButton` property is absent from the `FilterBar` instance; no deprecation warning logged
- All `FilterGroupItem` instances expose `visibleInFilterBar: true` and do not use `visibleInAdvancedArea`
- Filter bar renders all expected filter items in the filter bar area without visual regression
- No console warning: *"Use of deprecated property 'visibleInAdvancedArea'"* or *"'showClearButton'"*

---

### [UT-003] Input valueHelpOnly Property Removed Across All Affected Fields
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Load the main view and open browser DevTools console
2. Access each affected `Input` control by ID (e.g., `_ShiptoCustCode`, `_SiteCode`, and remaining Input controls at lines 31, 37, 43, 68, 75, 81) via `sap.ui.getCore().byId("<id>")` or `this.byId("<id>")`
3. For each control, call `.getValueHelpOnly()` and confirm the method is absent or returns `undefined`
4. Click directly into each affected input field and verify the field accepts direct keyboard input (since `valueHelpOnly` restriction is lifted)
5. Click the value help icon on each field and confirm the Value Help dialog still opens normally

**Expected:**
- `valueHelpOnly` property is absent from all affected `Input` control instances
- No console warning: *"Use of deprecated property 'valueHelpOnly'"*
- Direct text entry into the input fields is now permitted (behavior change is accepted per deprecation guidance)
- Value help icon and dialog still function correctly for each field

---

### [UT-004] Manifest Version and minUI5Version Updated to Compliant Values
Files: `webapp/manifest.json`
Fix Type: copilot

**Steps:**
1. Open `webapp/manifest.json` in an editor or via the application's network tab
2. Verify the top-level `_version` field is set to `"2.0.0"` or higher
3. Verify `sap.ui5.dependencies.minUI5Version` (or equivalent path per Manifest Version 2 schema) is set to `"1.136.0"` or higher
4. Run `ui5lint` (after resolving the JSON parse error noted in the post-fix linter) and confirm no `no-outdated-manifest-version` or `no-legacy-ui5-version-in-manifest` violations remain
5. Start the application (`ui5 serve`) and confirm it bootstraps without version-mismatch warnings in the console

**Expected:**
- `_version` is `"2.0.0"` or higher; `minUI5Version` is `"1.136.0"` or higher
- No linter violations for `no-outdated-manifest-version` or `no-legacy-ui5-version-in-manifest`
- Application bootstraps normally with UI5 1.136; no version-related console errors
- Manifest structure conforms to the Version 2 schema (all required Version 2 sections present)

---

## Integration Tests (4)

### [IT-001] Value Help Dialog End-to-End Flow with Async Table Initialization
Files: `webapp/controller/Main.controller.js`, `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Launch `fiori_proj_01` and navigate to the main view
2. Ensure the Selling ERP filter is set to a valid value (triggering the `editable` binding on Customer Code and Site Code inputs)
3. Click the value help icon on the **Customer Code** input field (`_ShiptoCustCode`, line 70)
4. Observe the Value Help dialog opening sequence; verify no synchronous blocking occurs during table initialization
5. Wait for the dialog table to fully render with data rows
6. Select a row from the Value Help dialog table
7. Verify the selected value is populated back into the `_ShiptoCustCode` input field
8. Repeat steps 3–7 for the **Site Code** (`_SiteCode`) and any other value-help-enabled fields (lines 75, 81)
9. Check the browser console throughout for any deprecated API warnings

**Expected:**
- Value Help dialog opens without errors; `getTableAsync()` resolves before data is bound
- Table displays data correctly after async initialization completes
- Row selection populates the corresponding input field correctly
- No console warnings for `getTable` deprecation or `valueHelpOnly` deprecation
- End-to-end flow (open → select → populate) works identically to pre-migration behavior

---

### [IT-002] Event Handler Dot-Notation Binding for Controller Functions
Files: `webapp/view/Main.view.xml`, `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. Launch the application and open the main view
2. **Test `.onSelect`**: Change the value of the **Selling ERP** `Select` control (`_SellingErp`, line 49); verify the `onSelect` handler fires and updates the model (e.g., dependent fields become enabled/disabled based on `SellingErp` value)
3. **Test `.onValueHelpRequested`**: Click the value help icon on the Customer Code field (line 67), Ship-From Site field (line 74), and the third affected field (line 80); verify the Value Help dialog opens for each
4. **Test `.onSARowSelect`**: In the SA results table (line 87), click a row; verify the `onSARowSelect` handler fires and the expected row-selection behavior occurs (e.g., navigation, detail population)
5. Open the browser console and confirm no event-handler-binding errors (e.g., *"Event handler ... not found"*)

**Expected:**
- All three handler types (`.onSelect`, `.onValueHelpRequested`, `.onSARowSelect`) are resolved correctly to controller methods via dot notation
- No runtime error: *"Event handler 'onXxx' not found"* or *"no-ambiguous-event-handler"* warnings in the console
- Functional behavior of each handler is identical to pre-migration (Selling ERP selection triggers downstream logic; value help opens; row selection triggers detail flow)
- XML view parses without warnings about ambiguous event handler names

---

### [IT-003] FilterBar Filter Item Visibility and Search Flow
Files: `webapp/view/Main.view.xml`, `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. Load the main view and observe the `FilterBar` rendering
2. Verify that all `FilterGroupItem` elements previously marked `visibleInAdvancedArea='true'` (SellingErp, QspmSaNo, CustomerCode, SiteCode, and remaining items) are now visible in the main filter bar area (not hidden in an "advanced" section)
3. Verify the **Clear** button is absent from the filter bar (since `showClearButton` was removed with no replacement)
4. Enter values in all visible filter fields (e.g., Selling ERP, SA Number, Customer Code, Site Code)
5. Click **Search** / press Enter to trigger the `.onSearch` handler
6. Verify search results appear in the SA results table
7. Click **Reset** to trigger the `onReset` handler and verify all filter fields are cleared

**Expected:**
- All filter group items are visible in the filter bar without requiring "Show Advanced Filters" interaction
- No "Clear" button is rendered in the filter bar (removed property; no regression expected per spec)
- Search with filter values returns correct results; Reset clears all fields
- No console warnings for `visibleInAdvancedArea` or `showClearButton` deprecation
- Filter bar layout is visually correct with all items accessible

---

### [IT-004] Manifest Version 2 Compatibility with Application Bootstrap and Routing
Files: `webapp/manifest.json`, `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Confirm `manifest.json` is valid JSON (fix the parse error at line 2 column 2 noted in the post-fix linter) and open it to verify `_version: "2.0.0"` and `minUI5Version: "1.136.0"`
2. Run `ui5 serve` and open the application in a browser
3. In the Network tab, verify `manifest.json` is fetched without errors (HTTP 200, valid JSON response)
4. Verify the application initializes the `Component` and routes to the `Main` view without errors
5. Check the browser console for any manifest-schema validation warnings from the UI5 framework
6. Navigate between any application routes (if applicable) to confirm routing defined in the manifest still works under Version 2 schema

**Expected:**
- `manifest.json` is valid JSON and conforms to Manifest Version 2 schema
- Application bootstraps under UI5 1.136 without manifest-related errors or warnings
- Routing functions correctly; `Main.view.xml` renders as the default view
- No console errors referencing outdated manifest version or legacy UI5 version
- `ui5lint` passes with no `no-outdated-manifest-version` or `no-legacy-ui5-version-in-manifest` violations

---

## Regression Tests (4)

### [RT-001] FilterBar Visual Layout Regression — Filter Items and Controls
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Load the main view and take a visual baseline screenshot of the `FilterBar` region
2. Verify the following filter controls are visible and correctly positioned in the filter bar (not collapsed or missing):
   - Selling ERP (`Select` control, `_SellingErp`)
   - SA Number (`Input`, previously at line ~57)
   - Customer Code (`Input`, `_ShiptoCustCode`)
   - Site Code (`Input`, `_SiteCode`)
   - All remaining `FilterGroupItem` controls
3. Verify the **Select** control (`_SellingErp`) renders with its dropdown options intact
4. Verify all `Input` controls with value help icons still display the value help icon (showValueHelp="true" retained)
5. Confirm no "Advanced Filters" toggle is required to access any of the listed fields
6. Compare against the baseline screenshot; confirm no layout shift or missing controls

**Expected:**
- All filter items are visible in the filter bar without any additional user interaction
- Value help icons are present on all previously value-help-enabled inputs
- No layout regression introduced by removing `visibleInAdvancedArea` or `showClearButton`
- Filter bar appearance is functionally equivalent to pre-migration (minus the removed Clear button)
- No `undefined` or blank filter item labels

---

### [RT-002] SA Results Table Rendering and Row Selection Regression
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Perform a search with valid filter criteria to populate the SA results table
2. Verify the table renders with the expected number of visible rows
   - Previously controlled by `visibleRowCount`; now verify that `rowMode` aggregation produces an equivalent or acceptable row display
3. Confirm column headers, cell content, and table formatting are visually correct
4. Click a row in the results table and verify the `.onSARowSelect` handler fires (row highlights, detail panel populates, or navigation occurs per app design)
5. Verify no row-count-related console errors or warnings appear after the `visibleRowCount` → `rowMode` migration
6. Test with result sets of varying sizes (0 rows, few rows, many rows) to confirm row mode adapts correctly

**Expected:**
- Table displays rows correctly under the new `rowMode` aggregation configuration
- Row count behavior is visually equivalent or intentionally improved (e.g., auto row mode adapts to container)
- `.onSARowSelect` row selection event fires correctly and dot-notation binding is resolved
- No console warnings for `visibleRowCount` deprecation
- Empty state (0 results) renders without errors

---

### [RT-003] Value Help Input Fields — Visual and Interaction Regression
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Load the main view and visually inspect all Input fields that previously had `valueHelpOnly='true'` (Customer Code, Site Code, and fields at lines 31, 37, 43, 75, 81)
2. Verify the value help icon (magnifying glass) is still visible on each field (`showValueHelp="true"` retained)
3. Click directly into each input field (without clicking the value help icon) and attempt to type text — confirm the field now accepts direct input (expected behavioral change due to `valueHelpOnly` removal)
4. Verify that the `editable` binding (e.g., `editable="{= ${objectView>/SellingErp} !== '' }"`) still correctly enables/disables fields based on model state
5. Set Selling ERP to empty and verify dependent inputs become non-editable
6. Set Selling ERP to a valid value and verify dependent inputs become editable

**Expected:**
- All affected Input fields still display value help icons
- Fields accept direct text input (changed behavior from `valueHelpOnly` removal — acceptable and expected)
- `editable` binding logic functions correctly; fields are enabled/disabled based on `SellingErp` model value
- No console warning: *"Use of deprecated property 'valueHelpOnly'"*
- Overall input field appearance is not degraded (borders, icons, placeholder text intact)

---

### [RT-004] Event Handler Resolution — No Broken Bindings Across Full View
Files: `webapp/view/Main.view.xml`, `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. Load the main view and open the browser console; filter for `Error` and `Warning` level messages
2. Verify no *"Event handler not found"* or *"no-ambiguous-event-handler"* messages appear on initial view load
3. Exercise every interactive control in the view in sequence:
   a. Change **Selling ERP** select → `onSelect` fires
   b. Click value help on Customer Code → `onValueHelpRequested` fires (line 67)
   c. Click value help on Ship-From Site → `onValueHelpRequested` fires (line 74)
   d. Click value help on third field → `onValueHelpRequested` fires (line 80)
   e. Click **Search** → `.onSearch` fires
   f. Click a result row → `.onSARowSelect` fires
   g. Click **Reset** → `onReset` fires
4. After each interaction, check the console for new error or warning messages
5. Confirm all handlers complete without runtime exceptions

**Expected:**
- Zero *"Event handler not found"* errors throughout the interaction sequence
- All dot-prefixed handlers resolve correctly to controller methods
- No residual `no-ambiguous-event-handler` linter warnings at runtime
- All interactions produce the same functional outcome as pre-migration
- Console is clean of deprecation warnings for all migrated APIs

---

## Manual Tests (0)

> There are no `TODO:Retrofit` items listed in the provided retrofit log. All identified changes were addressed via automated (`auto`) or AI-assisted (`copilot`) fixes. No manual test placeholders are required.

> ⚠️ **Action Required Before Testing**: The post-fix linter reported a JSON parse error in `webapp/manifest.json` at line 2 column 2 (*"Expected property name or '}' in JSON at position 3"*). This must be resolved before any integration or manifest tests can execute. Validate `manifest.json` with a JSON linter, correct the syntax error, and re-run `ui5lint`.

---

## Test Execution Priority

### Critical
- **[IT-004]** Manifest Version 2 / JSON parse error — application will not bootstrap until `manifest.json` syntax is fixed
- **[IT-001]** Value Help Dialog async flow — core UX workflow depends on correct `getTableAsync` behavior

### High Priority
- **[IT-002]** Event handler dot-notation binding — broken handlers silently fail and block core user interactions
- **[RT-004]** Full event handler resolution regression — validates no binding regressions across the entire view
- **[UT-001]** `getTableAsync` unit verification — confirms async contract is correctly fulfilled

### Medium Priority
- **[IT-003]** FilterBar filter item visibility and search flow — validates filter functionality after `visibleInAdvancedArea` migration
- **[RT-002]** SA results table rendering and row selection — `visibleRowCount` → `rowMode` may change visible row behavior
- **[RT-001]** FilterBar visual layout regression — confirms no items hidden or misplaced after property changes
- **[UT-002]** FilterBar deprecated property removal verification

### Low Priority
- **[UT-003]** `valueHelpOnly` removal — behavioral change is minor; value help icon retained
- **[UT-004]** Manifest version field values — covered partially by IT-004; useful for CI linter gate
- **[RT-003]** Value help input visual regression — icon and editable binding validation

---

## Notes

- **JSON parse error is a blocker**: The `manifest.json` syntax error at line 2 must be resolved before `ui5lint` can run and before the application can bootstrap. Treat this as a P0 fix independent of migration testing.
- **`valueHelpOnly` removal changes UX behavior**: Removing `valueHelpOnly` from Input controls allows direct text entry where only value-help selection was previously permitted. Confirm with the product owner whether validation logic (OData key lookup, etc.) must be added in the controller to compensate.
- **`visibleRowCount` → `rowMode` requires explicit aggregation configuration**: The `rowMode` property expects an aggregation object (e.g., `<table:FixedRowMode rowCount="10"/>` or `<table:AutoRowMode/>`), not a simple integer. Verify the AI-generated replacement correctly instantiates the appropriate row mode class rather than just removing the old property.
- **`getTableAsync` requires all dependent logic to be inside the Promise callback**: Any code that previously ran synchronously after `getTable()` must now reside inside `.then()` or `await` to avoid race conditions — review the full block at lines 252–279 for completeness.
- **Dot-notation event handler migration is a silent failure risk**: XML Views in older versions silently ignored ambiguous handlers; UI5 1.136 may surface these as runtime errors. Ensure all handlers in `Main.view.xml` (not just the five flagged) use the `.handlerName` prefix to avoid any undiscovered binding failures.
---

*Generated by SmartRemid pipeline · 2026-11-29 11:12:09 UTC · 9931 tokens used*