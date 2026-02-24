# Test Cases for fiori_proj_01 → UI5 v1.136.0

Generated: 2026-02-24 00:40:48 UTC
Summary: Unit: 13 | Integration: 12 | Regression: 11 | Manual: 5 | Total: 41

> **Scope:** AIFIX issues (26) + MANUAL/TODO:Retrofit items (1) across 4 rule(s).
> **Usage:** Execute each test case after deploying the remediated application.

---

## Unit Tests (13)

### Rule: `no-ambiguous-event-handler`

### [UT-001] Controller Methods Resolve Correctly with Dot-Prefix Notation
Files: webapp/view/Main.view.xml
Fix Type: auto
Steps:
1. Open `webapp/view/Main.view.xml` and confirm that all five previously flagged event handler attributes now use leading-dot notation: `.onSARowSelect` (line ~87), `.onSelect` (line ~49), and `.onValueHelpRequested` (lines ~67, ~74, ~80).
2. Load the view in a UI5 test harness (e.g., `sap.ui.xmlview`) and retrieve the parsed view object.
3. For each control that carries the migrated handler, call `oControl.mEventRegistry` or use `oView.getController()["onSARowSelect"]` / `["onSelect"]` / `["onValueHelpRequested"]` to assert the method reference is a function defined on the controller instance.
4. Verify no `TypeError` or "Invalid event handler" console error is thrown during view instantiation.
Expected:
- All five event handler attributes resolve to real controller functions without runtime errors.
- `typeof oController.onSARowSelect === "function"` passes.
- `typeof oController.onSelect === "function"` passes.
- `typeof oController.onValueHelpRequested === "function"` passes.
- No UI5 framework warning about ambiguous event handlers appears in the console.

### [UT-002] XML View Passes ui5lint / ESLint no-ambiguous-event-handler Rule
Files: webapp/view/Main.view.xml
Fix Type: auto
Steps:
1. Run the project linter (e.g., `npx @ui5/linter` or the configured lint script) targeting `webapp/view/Main.view.xml`.
2. Filter the output for rule `no-ambiguous-event-handler`.
3. Assert zero violations are reported for lines 49, 67, 74, 80, and 87.
4. Confirm the total violation count for this rule across the project is 0.
Expected:
- Linter exits with code 0 for `no-ambiguous-event-handler` on `Main.view.xml`.
- No occurrences of `onSARowSelect`, `onSelect`, or `onValueHelpRequested` without a leading dot remain in the file.
- No new lint violations are introduced by the change.

---

### Rule: `no-deprecated-api`

### [UT-002] ValueHelpDialog getTableAsync Returns Promise and Resolves Table
Files: webapp/controller/Main.controller.js
Fix Type: auto
Steps:
1. Open `webapp/controller/Main.controller.js` and locate the code near line 248 where `getTableAsync()` is now called on the `ValueHelpDialog` instance (replacing the former synchronous `getTable()`)
2. In a QUnit test, instantiate or mock a `sap.ui.comp.valuehelpdialog.ValueHelpDialog` instance and call `getTableAsync()` on it
3. Assert that the return value is a `Promise` (or thenable) rather than a direct table reference
4. In the resolved callback, assert that the resolved value is the table control instance and that table configuration (columns, row mode, etc.) is applied inside that callback
Expected:
- `getTableAsync()` returns a Promise; no synchronous table reference is returned
- Table configuration executes only after the Promise resolves, not synchronously
- No `TypeError` or "deprecated API" console warnings are emitted during the call

### [UT-003] FilterGroupItem visibleInFilterBar Property Replaces visibleInAdvancedArea
Files: webapp/view/Main.view.xml
Fix Type: auto
Steps:
1. Load the `Main.view.xml` via a QUnit module that instantiates the view using `sap.ui.xmlview` or the `View.create` factory
2. Retrieve all `sap.ui.comp.filterbar.FilterGroupItem` instances from the `FilterBar` aggregation
3. For each `FilterGroupItem`, assert that the property `visibleInFilterBar` is defined and that `visibleInAdvancedArea` is **not** set as an attribute on the control
4. Verify the boolean values of `visibleInFilterBar` match the original intent captured in the old `visibleInAdvancedArea` attributes (all 10 affected items across lines 11, 21, 27, 34, 40, 47, 58, 65, 72, 78)
Expected:
- All `FilterGroupItem` instances expose `visibleInFilterBar` with correct boolean values
- No `visibleInAdvancedArea` property calls are made; no deprecation warnings appear in the console
- Behaviour of filter group item visibility in the filter bar is preserved

### [UT-004] FilterBar showClearButton Removal and Input valueHelpOnly Removal
Files: webapp/view/Main.view.xml
Fix Type: auto
Steps:
1. Instantiate `Main.view.xml` in a QUnit test
2. Retrieve the `sap.ui.comp.filterbar.FilterBar` control and assert that `getShowClearButton()` is not invoked and that the property is absent from the XML (line 7)
3. Retrieve all `sap.m.Input` controls within the view (affected at lines 31, 37, 43, 68, 75, 81) and assert that `getValueHelpOnly()` returns `undefined` or is not set, confirming the property has been removed
4. Assert that the `sap.ui.table.Table` at line 87 uses the `rowMode` aggregation instead of the `visibleRowCount` property; verify `getRowMode()` returns a valid row mode object or string
Expected:
- `FilterBar` no longer carries a `showClearButton` attribute; no deprecation warning for that property
- All affected `Input` controls operate without `valueHelpOnly`; value help triggers remain functional via event handlers
- The `Table` applies row display behaviour through `rowMode` rather than `visibleRowCount`; row count rendering is unchanged

### Rule: `no-legacy-ui5-version-in-manifest`

### [UT-003] Validate minUI5Version Field in manifest.json
Files: webapp/manifest.json
Fix Type: auto
Steps:
1. Open `webapp/manifest.json` and locate the `sap.ui5` section.
2. Read the value of the `minUI5Version` property at line 58.
3. Parse the version string and compare it against the minimum required version `1.136.0` using a semver-aware comparison.
4. Verify the value is greater than or equal to `1.136.0`.
Expected:
- `minUI5Version` is set to `"1.136.0"` or a higher version string.
- No value below `1.136.0` (e.g., `"1.17.1"` or any intermediate version) is present.
- JSON is well-formed and the field is a string type.

### [UT-004] Validate manifest.json Format Version Is Version 2
Files: webapp/manifest.json
Fix Type: auto
Steps:
1. Open `webapp/manifest.json` and locate the top-level `_version` field (line 2).
2. Read the value and confirm it matches the Manifest Version 2 schema (e.g., `"1.21.0"` or higher, as required by the Version 2 migration guide at https://ui5.sap.com/#/topic/be0cf40f61184b358b5faedaec98b2da).
3. Confirm the `sap.app`, `sap.ui`, and `sap.ui5` namespaces are present and structured per the Version 2 layout.
4. Validate the JSON against the UI5 manifest schema for Version 2.
Expected:
- `_version` reflects a Manifest Version 2 compatible value.
- All required top-level namespace sections are intact and valid.
- No legacy Version 1 flat-structure artifacts remain.

### Rule: `no-outdated-manifest-version`

### [UT-004] Manifest _version Field Set to 2.x Format
Files: webapp/manifest.json
Fix Type: auto
Steps:
1. Open `webapp/manifest.json` and locate the `_version` property at line 2.
2. Verify the value is `"2.0.0"` or a higher 2.x version string (e.g., `"2.1.0"`).
3. Confirm the value is NOT `"1.x.x"` (legacy Version 1 format).
4. Run the UI5 linter (`ui5lint` or equivalent) against the file and capture output for rule `no-outdated-manifest-version`.
Expected:
- `_version` evaluates to a semver string with major version `2` or higher.
- Linter reports zero violations for rule `no-outdated-manifest-manifest-version` on line 2.
- No JSON parse errors are introduced by the change.

### [UT-005] UI5 minUI5Version Updated to 1.136.0 or Higher
Files: webapp/manifest.json
Fix Type: auto
Steps:
1. Open `webapp/manifest.json` and locate the `minUI5Version` property (line 58).
2. Verify the value is `"1.136.0"` or higher (e.g., `"1.136.1"`, `"2.0.0"`).
3. Confirm the value is NOT a version below `1.136.0` (e.g., `"1.17.1"`, `"1.71.0"`).
4. Run the UI5 linter against the file and capture output for rule `no-legacy-ui5-version-in-manifest`.
Expected:
- `minUI5Version` resolves to a semver `>= 1.136.0`.
- Linter reports zero violations for rule `no-legacy-ui5-version-in-manifest` on line 58.
- No other manifest properties are altered as a side effect.

---

## Integration Tests (12)

### Rule: `no-ambiguous-event-handler`

### [IT-001] Tab Selection and Row Selection Events Fire End-to-End
Files: webapp/view/Main.view.xml, webapp/controller/Main.controller.js
Fix Type: auto
Steps:
1. Start the Fiori app (`ui5 serve`) and navigate to the Main view.
2. Locate the control bound to `onSelect` (line ~49 — expected to be an `IconTabBar` or `Select` control) and interact with it (click a tab / select an item).
3. Verify that `.onSelect` on the controller is invoked: confirm expected UI state change (e.g., content area switches, model property updates) and check that no "handler not found" error appears in the browser console.
4. Locate the `SmartTable` or `Table` bound to `onSARowSelect` (line ~87) and click a row.
5. Verify that `.onSARowSelect` fires, producing the expected navigation or detail-panel update.
Expected:
- `.onSelect` triggers the correct tab/content switch with no console errors.
- `.onSARowSelect` triggers the correct row-selection behavior (navigation, binding context change, etc.).
- Both events propagate through the standard UI5 event bus without ambiguity errors.
- Application state after each interaction matches the pre-migration baseline.

### [IT-002] Value Help Dialogs Open from All Three Input Fields
Files: webapp/view/Main.view.xml, webapp/controller/Main.controller.js
Fix Type: auto
Steps:
1. Navigate to the Main view in a running instance of `fiori_proj_01`.
2. Identify the three controls whose `valueHelpRequest` event was fixed (lines ~67, ~74, ~80 — likely `Input` fields with `showValueHelp="true"`).
3. Click the value-help icon on the first input (line ~67). Verify the value-help dialog opens and `.onValueHelpRequested` is called once.
4. Close the dialog; click the value-help icon on the second input (line ~74). Verify the dialog opens correctly for that field's context.
5. Close the dialog; click the value-help icon on the third input (line ~80). Verify the dialog opens correctly for that field's context.
6. In each case, confirm the `oEvent.getSource()` inside `.onValueHelpRequested` returns the correct control ID.
Expected:
- All three value-help dialogs open without errors after the dot-prefix migration.
- `.onValueHelpRequested` is called with the correct source control for each invocation.
- No "Event handler could not be found" error in the console.
- Dialog content and OData calls match pre-migration behavior.

---

### Rule: `no-deprecated-api`

### [IT-002] ValueHelpDialog Opens and Table Configuration Applied via getTableAsync
Files: webapp/controller/Main.controller.js, webapp/view/Main.view.xml
Fix Type: auto
Steps:
1. Launch the application in a test browser (OPA5 or manual-assisted integration test) and trigger the action that opens the `ValueHelpDialog` (e.g., press the value-help icon on an `Input` field that uses value help)
2. Wait for the dialog to open and the internal Promise from `getTableAsync()` to resolve
3. Verify that the table inside the `ValueHelpDialog` is fully configured (correct columns, row mode, selection mode) as defined inside the resolved Promise callback starting around line 252
4. Interact with the table (scroll, select a row, confirm selection) and confirm that the selected value is transferred back to the triggering `Input` field
Expected:
- `ValueHelpDialog` opens without JavaScript errors related to `getTable` or synchronous table access
- Table configuration (columns, row mode) is correctly applied after the async resolution
- Row selection and value transfer to the input field work identically to the pre-migration behaviour
- No `console.error` or `console.warn` entries for deprecated API calls appear in the browser console

### [IT-003] FilterBar Search Workflow with Migrated Properties
Files: webapp/view/Main.view.xml, webapp/controller/Main.controller.js
Fix Type: auto
Steps:
1. Load the application and observe the `FilterBar` rendered on `Main.view.xml`
2. Verify that all `FilterGroupItem` controls are visible or hidden in the filter bar according to their `visibleInFilterBar` values — specifically confirm items that previously had `visibleInAdvancedArea=true` now appear correctly
3. Enter filter values into the migrated `Input` controls (lines 31, 37, 43, 68, 75, 81) — confirm value-help icons are still shown and value-help dialogs still open despite removal of `valueHelpOnly`
4. Trigger the search (press "Go" / search button) and verify the controller's search handler fires, filter values are collected correctly, and the result table is populated
5. Confirm the result `sap.ui.table.Table` renders the expected number of rows using the `rowMode` aggregation
Expected:
- Filter group items appear in the filter bar consistent with pre-migration visibility logic
- Value-help functionality on `Input` controls is unaffected by removal of `valueHelpOnly`
- Search executes without errors and returns correct results
- Table row display behaviour matches the original `visibleRowCount` configuration

### Rule: `no-legacy-ui5-version-in-manifest`

### [IT-003] Application Bootstrap Resolves Correctly with Updated minUI5Version
Files: webapp/manifest.json, webapp/index.html (or equivalent bootstrap entry)
Fix Type: auto
Steps:
1. Deploy or serve the `fiori_proj_01` application locally using `ui5 serve` or equivalent.
2. Open the application in a browser connected to a UI5 runtime at version `1.136.x` or higher.
3. Observe the browser console during bootstrap for any version mismatch warnings or errors related to `minUI5Version`.
4. Navigate through the main application views to confirm the app loads and initializes without errors.
5. Check the `sap/ui/core/ComponentSupport` or `Component.js` initialization log for version compliance messages.
Expected:
- No console error such as `"UI5 version X is below the minimum required version"` appears.
- The application shell loads successfully with UI5 `1.136.x`.
- The `Component` initializes using the Manifest Version 2 descriptor without fallback warnings.

### [IT-004] Manifest Version 2 Descriptor Is Consumed Correctly by Component
Files: webapp/manifest.json, webapp/Component.js
Fix Type: auto
Steps:
1. Open `webapp/Component.js` and confirm `manifest: "json"` is declared in the component metadata, enabling manifest-driven initialization.
2. Start the application and use browser developer tools to inspect the network request for `manifest.json`.
3. Confirm the manifest is fetched and parsed without HTTP errors.
4. Verify that routing, models, and resource bundles declared in the manifest are instantiated correctly (check `this.getModel()` and router availability in the Component's `init`).
5. Simulate a cold start and confirm no fallback to legacy manifest Version 1 parsing occurs.
Expected:
- `manifest.json` is loaded and fully parsed as Manifest Version 2.
- Models, routing configuration, and i18n settings defined in `sap.ui5` are correctly applied.
- No `"Unsupported Manifest version"` or related descriptor error appears in the console.

### Rule: `no-outdated-manifest-version`

### [IT-004] Manifest Version 2 Structure Accepted by UI5 Tooling at Build Time
Files: webapp/manifest.json
Fix Type: auto
Steps:
1. Run `ui5 build` (or `npm run build`) for project `fiori_proj_01` from the project root.
2. Verify the build completes without manifest-validation errors or warnings referencing `_version` or `minUI5Version`.
3. Inspect the built `webapp/manifest.json` in the `dist/` folder and confirm `_version` is `2.x` and `minUI5Version` is `>= 1.136.0`.
4. Re-run `ui5lint` on the built artefact to confirm no regressions are introduced during the build copy step.
Expected:
- Build exits with code `0`; no manifest-schema validation errors emitted.
- Both `_version` and `minUI5Version` retain their updated values in the dist output.
- Linter passes with zero violations for both `no-outdated-manifest-version` and `no-legacy-ui5-version-in-manifest`.

### [IT-005] Application Bootstrap Resolves Correctly with Updated Manifest
Files: webapp/manifest.json, webapp/index.html (or Component.js)
Fix Type: auto
Steps:
1. Start the local dev server (`ui5 serve` or `npm start`) for `fiori_proj_01`.
2. Open the application in a browser (Chrome/Edge) and open DevTools → Network tab.
3. Confirm the UI5 framework version loaded matches `1.136.x` or higher (check the `sap-ui-core.js` request URL or `sap.ui.version` in the console).
4. Verify the manifest is fetched with HTTP 200 and the browser console shows no errors related to manifest parsing or unsupported version.
5. Navigate through the application's main views to confirm the Component initialises fully.
Expected:
- Framework bootstraps against UI5 `>= 1.136.0` consistent with the updated `minUI5Version`.
- No `Unsupported manifest version` or schema-mismatch errors appear in the console.
- Application shell and routing initialise without errors.

---

## Regression Tests (11)

### Rule: `no-ambiguous-event-handler`

### [RT-001] Main View Renders Without Errors After Event Handler Migration
Files: webapp/view/Main.view.xml
Fix Type: auto
Steps:
1. Clear browser cache and perform a hard reload of `fiori_proj_01` targeting the Main view.
2. Open browser DevTools (Console + Network tabs).
3. Inspect the console for any UI5 framework warnings or errors related to event binding, controller resolution, or XML view parsing.
4. Visually confirm all controls that host the migrated handlers (tab bar/select at line ~49, three value-help inputs at lines ~67, ~74, ~80, and table at line ~87) are rendered and interactive.
5. Compare the rendered layout against a pre-migration screenshot or documented baseline.
Expected:
- Zero console errors or warnings referencing `onSARowSelect`, `onSelect`, or `onValueHelpRequested`.
- All affected controls are visible, enabled, and respond to user interaction identically to the pre-migration state.
- No layout shifts, missing controls, or broken bindings are introduced.
- XML view parses successfully (no "Invalid XML" or "View could not be loaded" messages).

### [RT-002] No Regression in Event Handler Behavior Across Full User Workflow
Files: webapp/view/Main.view.xml, webapp/controller/Main.controller.js
Fix Type: auto
Steps:
1. Execute the primary end-to-end user workflow on the Main view: (a) select a tab/item via the `onSelect` control, (b) open each of the three value-help dialogs in sequence and select a value, (c) select a row in the SmartTable/Table triggering `onSARowSelect`.
2. After each interaction, verify the model state (e.g., selected keys, filter values, navigation context) matches expected results documented before the migration.
3. Run any existing QUnit or OPA5 test suite (`npm test` / `ui5 test`) and confirm all previously passing tests still pass.
4. Verify no double-firing or missed-firing of events (attach a spy to each controller method and assert call counts match expectations for each user action).
Expected:
- Controller methods are called exactly once per user interaction with correct event parameters.
- Model state after each action is identical to pre-migration behavior.
- Existing QUnit/OPA5 suite passes with 0 new failures.
- No ambiguous-event-handler warnings remain anywhere in `Main.view.xml` after the full workflow.

---

### Rule: `no-deprecated-api`

### [RT-002] FilterBar Visual Regression — Filter Item Visibility and Layout
Files: webapp/view/Main.view.xml
Fix Type: auto
Steps:
1. Open the application at its initial route and take a visual snapshot (or manually inspect) the `FilterBar` area
2. Confirm that filter group items at lines 11, 21, 27, 34, 40, 47, 58, 65, 72, 78 are displayed or hidden consistently with the original `visibleInAdvancedArea` intent now expressed via `visibleInFilterBar`
3. Expand the filter bar to show all filter fields and verify no previously visible fields are missing or newly hidden
4. Confirm the absence of a "Clear" button on the `FilterBar` (previously controlled by the now-removed `showClearButton` property at line 7) and verify this does not break any existing clear-filter workflow in the controller
Expected:
- Filter bar layout is visually identical to the pre-migration state for all affected `FilterGroupItem` entries
- No filter fields have unexpectedly disappeared or appeared due to property rename
- Removing `showClearButton` does not cause a JavaScript error; any clear-filter behaviour delegated to variant selection works as expected

### [RT-003] Input Value Help and Table Row Rendering Regression
Files: webapp/view/Main.view.xml
Fix Type: auto
Steps:
1. Navigate to the main view and interact with each `Input` control that previously carried `valueHelpOnly` (lines 31, 37, 43, 68, 75, 81)
2. For each input: attempt to type directly into the field and attempt to open the value help via the icon; confirm both interactions behave as expected (direct entry allowed or blocked according to business logic, value help dialog opens)
3. Load data in the result `sap.ui.table.Table` (trigger a search) and verify the table renders rows according to the `rowMode` aggregation configuration; confirm the visible row count matches the pre-migration `visibleRowCount` setting from line 87
4. Resize the browser window and confirm that the table's row display adapts correctly under the new `rowMode` configuration
Expected:
- `Input` controls behave identically to pre-migration with respect to direct text entry and value help invocation
- The `Table` displays the same number of visible rows as before the migration
- No layout breakage or console errors related to `visibleRowCount` or `valueHelpOnly` appear
- Responsive behaviour of the table is maintained or improved under `rowMode`

### Rule: `no-legacy-ui5-version-in-manifest`

### [RT-003] Application UI Renders Identically After Manifest Migration
Files: webapp/manifest.json
Fix Type: auto
Steps:
1. Using a reference screenshot or baseline recording taken from the pre-migration build (UI5 `1.17.1`, Manifest Version 1), note the initial landing view layout, navigation shell, and header/footer elements.
2. Deploy the migrated application (`fiori_proj_01`) against UI5 `1.136.x`.
3. Load the application and visually compare the landing view against the baseline: check shell bar, tile layout, navigation items, and any branding elements.
4. Perform key user journeys (e.g., open a list, navigate to detail, trigger a back-navigation) and confirm no layout breakage.
5. Check that theming (SAP Horizon or previously configured theme) is applied without visual artifacts.
Expected:
- All views render with no layout regression compared to the pre-migration baseline.
- Navigation flows remain intact; back-navigation and deep-link routing behave identically.
- No UI element is missing, misaligned, or unstyled due to the manifest descriptor change.

### [RT-004] No Runtime Errors Introduced by Version and Descriptor Changes
Files: webapp/manifest.json
Fix Type: auto
Steps:
1. Open the migrated application in a browser with UI5 `1.136.x` and open the browser developer console (set filter to Errors and Warnings).
2. Load the application landing page and record all console output.
3. Navigate to at least three distinct views or functional areas of the app.
4. Trigger any asynchronous data loads (e.g., OData calls bound via manifest models) and observe whether they initialize correctly.
5. Confirm no deprecation warnings specific to the manifest `_version` field or `minUI5Version` mismatch appear.
Expected:
- Zero new console errors introduced by the manifest changes.
- Any pre-existing warnings unrelated to this migration are unchanged (no new warnings added).
- OData models and i18n resource bundles declared in the manifest load and bind correctly, preserving pre-migration data display behavior.

### Rule: `no-outdated-manifest-version`

### [RT-004] Application UI Renders Without Visual or Functional Regressions After Manifest Update
Files: webapp/manifest.json
Fix Type: auto
Steps:
1. Launch `fiori_proj_01` on a UI5 `1.136.x` runtime (local server or Launchpad sandbox).
2. Verify the application title, shell bar, and navigation menu render identically to the pre-migration baseline screenshot/reference.
3. Trigger the primary user workflow (e.g., open main list, select an item, open detail page) and confirm all controls respond correctly.
4. Check the browser console and network tab for any new `404`, `400`, or JavaScript errors not present before the manifest change.
5. Run any existing OPA5 or QUnit test suites and confirm they pass without modification.
Expected:
- All UI elements render as before; no layout shifts or missing controls introduced.
- No new JavaScript console errors or network failures attributable to the manifest version change.
- Existing automated test suites pass at the same rate as before the migration.

---

## Manual Tests (5) — TODO:Retrofit

### Rule: `no-ambiguous-event-handler`

_None._

### Rule: `no-deprecated-api`

### [MT-002] TODO:Retrofit — no-deprecated-api
Status: Requires manual fix
Files: webapp/controller/Main.controller.js
Fix Type: manual
Steps:
1. Locate the TODO:Retrofit comment in `webapp/controller/Main.controller.js` near line 248 for rule `no-deprecated-api` — the comment reads: `// as required since UI5 1.60.0; table configuration applied inside the resolved Promise callback`
2. Review the original synchronous `getTable()` call that was replaced and confirm that **all** table configuration logic (column setup, row mode, selection settings, etc.) that previously executed synchronously after `getTable()` has been fully moved into the `.then()` / `await` block of `getTableAsync()`
3. Verify there is no residual code outside the Promise callback that attempts to access the table object returned by the old `getTable()` call
4. Run the UI5 linter (`ui5lint` or equivalent) on `webapp/controller/Main.controller.js` and confirm zero remaining violations for `no-deprecated-api` in this file
5. Open the application and exercise the `ValueHelpDialog` flow end-to-end to confirm table configuration is applied before the dialog becomes interactive
Expected:
- Fix applied per TODO:Retrofit comment: all table configuration resides inside the resolved Promise callback of `getTableAsync()`
- Linter passes with no remaining violations for `no-deprecated-api` in `webapp/controller/Main.controller.js`
- Behavior preserved: `ValueHelpDialog` table is fully configured and functional when opened by the user

### Rule: `no-legacy-ui5-version-in-manifest`

_None._

### Rule: `no-outdated-manifest-version`

_None._

---

*Generated by SmartRemid pipeline · 2026-02-24 00:40:48 UTC · 12195 tokens used*