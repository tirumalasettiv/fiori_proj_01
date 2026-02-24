# Test Cases for fiori_proj_01 → UI5 v1.136.0
Generated: 2026-02-24 10:58:25 UTC
Summary: Unit: 4 | Integration: 4 | Regression: 4 | Manual: 0 | Total: 12

> **Scope:** AIFIX issues (26) + MANUAL/TODO:Retrofit items (0) across 4 rule(s).
> **Usage:** Execute each test case after deploying the remediated application.

---
## Changes Overview

### Controller (`webapp/controller/Main.controller.js`)
- **[Line 248/252]** `ValueHelpDialog.getTable()` → `getTableAsync()` (async Promise-based replacement, deprecated since 1.60.0); callback logic moved inside `.then()` handler

### View (`webapp/view/Main.view.xml`)
- **[Lines 7]** `FilterBar.showClearButton="true"` → removed (deprecated since 1.84, no replacement)
- **[Lines 11, 21, 27, 34, 40, 47, 58, 65, 72, 78]** `visibleInAdvancedArea` → `visibleInFilterBar` on multiple `FilterGroupItem` elements (deprecated since 1.26.1)
- **[Lines 31, 37, 43, 68, 75, 81]** `Input.valueHelpOnly='true'` → removed on multiple `Input` elements (deprecated since 1.119)
- **[Lines 67, 74, 80]** `onValueHelpRequested` → `.onValueHelpRequested` (dot-prefix required for controller-bound event handlers)
- **[Line 49]** `onSelect` → `.onSelect` (dot-prefix required for controller-bound event handlers)
- **[Line 87]** `Table.visibleRowCount` → `rowMode` aggregation (deprecated since 1.119)
- **[Line 87]** `onSARowSelect` → `.onSARowSelect` (dot-prefix required for controller-bound event handlers)

### Manifest (`webapp/manifest.json`)
- **[Line 2]** `_version` upgraded to `2.0.0` or higher (Manifest Version 2 migration)
- **[Line 58]** `minUI5Version` set to `1.136.0` or higher

---

## Unit Tests (4)

### [UT-001] ValueHelpDialog getTableAsync Replaces getTable
Files: `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. Open `Main.controller.js` and locate the function containing the former `oValueHelpDialog.getTable()` call (around line 248–252).
2. Confirm the call has been replaced with `oValueHelpDialog.getTableAsync().then(function(oTable) { ... })`.
3. In a QUnit test, stub `ValueHelpDialog` with a mock that implements `getTableAsync` returning a resolved `Promise` and does **not** implement `getTable`.
4. Trigger the code path (e.g., call the value-help open handler programmatically) and assert the `.then()` callback executes with the mock table.
5. Assert that `getTable` is never called on the mock object.

**Expected:**
- `getTableAsync()` is invoked and returns a Promise; `.then()` callback executes successfully with the table reference.
- No call to the deprecated `getTable()` method.
- No console error: `"Call to deprecated function 'getTable'"`.
- Table population / column setup behavior inside the callback is identical to the pre-migration behavior.

---

### [UT-002] Event Handler Dot-Prefix Notation (onSelect, onValueHelpRequested, onSARowSelect)
Files: `webapp/view/Main.view.xml`, `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. In a QUnit module, instantiate the `Main` view programmatically using `sap.ui.xmlview` / `XMLView.create`.
2. Retrieve the `_SellingErp` Select control and assert its `change` event handler string is `.onSelect`.
3. Retrieve each Value-Help-enabled `Input` control (IDs `_ShiptoCustCode`, `_ShipFromSite`, etc.) and assert their `valueHelpRequest` handler strings are `.onValueHelpRequested`.
4. Retrieve the results `Table` (ID inferred from line 87) and assert its row-selection handler string is `.onSARowSelect`.
5. Simulate each event by calling `fireChange`, `fireValueHelpRequest`, and `fireRowSelectionChange` respectively, and assert the corresponding controller methods are invoked.

**Expected:**
- All three handlers are prefixed with `.` in the XML view definition.
- Controller methods `onSelect`, `onValueHelpRequested`, and `onSARowSelect` are called when the corresponding events fire.
- No UI5 framework warning: `"Event handler must be prefixed by a dot"`.
- No `undefined` handler errors in the console.

---

### [UT-003] Deprecated FilterGroupItem and FilterBar Property Removal
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Parse or instantiate the `Main` view in a QUnit test.
2. Retrieve the `FilterBar` control (ID `filterBar`) and assert it has no `showClearButton` property set (or that it is `undefined` / uses default).
3. Retrieve all `FilterGroupItem` instances from the `FilterBar` aggregation.
4. For each `FilterGroupItem`, assert that `visibleInAdvancedArea` is **not** set and that `visibleInFilterBar` is set to `true` where previously `visibleInAdvancedArea` was `true`.
5. Assert `FilterGroupItem` count matches the expected number (one per original item).

**Expected:**
- `filterBar.getShowClearButton()` returns `undefined` or the control default — no explicit `true` value.
- Every `FilterGroupItem` exposes `visibleInFilterBar === true` for those previously marked `visibleInAdvancedArea='true'`.
- No linter or console warning about `visibleInAdvancedArea` or `showClearButton`.
- Filter bar renders without errors.

---

### [UT-004] valueHelpOnly Removal and Table rowMode Migration
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Instantiate the `Main` view in a QUnit test.
2. Retrieve each `Input` control that previously had `valueHelpOnly='true'` (lines 31, 37, 43, 68, 75, 81).
3. Assert `oInput.getValueHelpOnly()` returns `false` (default) or the property is absent — confirm `showValueHelp="true"` is still present.
4. Retrieve the results `Table` control from the view.
5. Assert that `oTable.getVisibleRowCount()` is not explicitly set via the deprecated property and that a `rowMode` aggregation is configured instead (e.g., `oTable.getRowMode()` returns a non-null object).

**Expected:**
- No `Input` control has `valueHelpOnly` explicitly set to `true`.
- Value help icon is still visible on each `Input` (`showValueHelp="true"` preserved).
- The results `Table` uses the `rowMode` aggregation; `visibleRowCount` is not the controlling property.
- No console deprecation warning for `valueHelpOnly` or `visibleRowCount`.

---

## Integration Tests (4)

### [IT-001] Value Help Dialog End-to-End Flow (Open → Table Load → Select)
Files: `webapp/controller/Main.controller.js`, `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Launch the app in a test browser using OPA5 or a Karma integration test harness.
2. Wait for the `FilterBar` to render.
3. Click the value-help icon on one of the migrated `Input` controls (e.g., `_ShiptoCustCode`).
4. Assert that the `ValueHelpDialog` opens (dialog is visible in the DOM).
5. Wait for the async table load (`getTableAsync` Promise resolves) — assert the table inside the dialog is populated with at least one row.
6. Select a row in the value-help table.
7. Assert the corresponding `Input` field value is updated in the view with the selected value.

**Expected:**
- `ValueHelpDialog` opens without runtime errors related to `getTable`.
- Table inside the dialog loads asynchronously and displays data correctly.
- Row selection populates the parent `Input` control value.
- No console error: `"deprecated function 'getTable'"`.
- `onValueHelpRequested` handler fires correctly (dot-prefixed handler resolved).

---

### [IT-002] FilterBar Search and Filter Workflow
Files: `webapp/view/Main.view.xml`, `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. Launch the app; wait for `FilterBar` (ID `filterBar`) to render.
2. Verify the **Clear** button is absent from the `FilterBar` toolbar (since `showClearButton` was removed).
3. Set a value in the `_SellingErp` Select control; assert `.onSelect` fires and updates `objectView>/SellingErp`.
4. Expand filter groups and verify each `FilterGroupItem` is visible in the filter bar (i.e., `visibleInFilterBar='true'` items appear without needing "Advanced" toggle).
5. Click the **Search** / **Go** button and assert `.onSearch` is triggered and the results table is populated.

**Expected:**
- No "Clear" button rendered in the `FilterBar` (property removed, no regression in reset functionality via variant selection).
- `onSelect` on the Selling ERP Select correctly updates the model binding.
- All `FilterGroupItem` controls with `visibleInFilterBar='true'` are displayed in the default filter bar view.
- Search executes and the results table receives data.
- No deprecation warnings for `showClearButton` or `visibleInAdvancedArea` in the browser console.

---

### [IT-003] Manifest Version and minUI5Version Compatibility
Files: `webapp/manifest.json`
Fix Type: copilot

**Steps:**
1. Load `webapp/manifest.json` and parse the JSON.
2. Assert `_version` is `"2.0.0"` or higher.
3. Assert `sap.ui5.dependencies.minUI5Version` (or the equivalent manifest v2 path) is `"1.136.0"` or higher.
4. Bootstrap the app and assert no manifest-version-related errors appear in the console.
5. Confirm the app routing and component initialization complete without errors related to manifest format.

**Expected:**
- `_version` ≥ `"2.0.0"`.
- `minUI5Version` ≥ `"1.136.0"`.
- App bootstraps successfully with no `"no-outdated-manifest-version"` or `"no-legacy-ui5-version-in-manifest"` violations.
- All manifest v2 sections (`sap.app`, `sap.ui`, `sap.ui5`) are valid and parsed correctly.

---

### [IT-004] Row Selection in Results Table Triggers Controller Handler
Files: `webapp/view/Main.view.xml`, `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. Launch the app and execute a search to populate the results `Table`.
2. Assert the table renders rows (using the `rowMode` aggregation for row count control rather than `visibleRowCount`).
3. Click on a row in the results table.
4. Assert the `.onSARowSelect` handler fires (spy on the controller method or check a downstream model update / navigation action).
5. Assert the selected row's data is reflected in the expected model path or triggers the expected navigation.

**Expected:**
- Results table displays rows controlled by `rowMode` aggregation (not the deprecated `visibleRowCount` property).
- Clicking a row fires `onSARowSelect` on the controller (dot-prefixed handler resolves correctly).
- Selected row data is processed as expected (model update or navigation occurs).
- No console warning about ambiguous event handler or deprecated `visibleRowCount`.

---

## Regression Tests (4)

### [RT-001] FilterBar Visual Rendering Without showClearButton and visibleInAdvancedArea
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Open the migrated application in a browser at the main route.
2. Visually inspect the `FilterBar` toolbar area — confirm no "Clear" button is rendered.
3. Verify the filter bar displays all filter groups that previously had `visibleInAdvancedArea='true'`, now rendered via `visibleInFilterBar='true'`.
4. Toggle between collapsed and expanded filter bar states.
5. Compare filter bar layout and item visibility against a screenshot/recording of the pre-migration state (or reference baseline).

**Expected:**
- No "Clear" button visible in the `FilterBar` (expected visual change per deprecation removal).
- All filter items that were previously visible in the advanced area are visible in the standard filter bar.
- No layout breakage, no overlapping or missing filter group items.
- Filter bar expand/collapse behavior is unchanged.
- No JavaScript errors in the browser console during render.

---

### [RT-002] Input Controls Value Help Icon Presence After valueHelpOnly Removal
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Open the application and navigate to the filter bar area.
2. Visually inspect each `Input` that previously had `valueHelpOnly='true'` (Customer Code, Ship-From Site, and others at lines 31, 37, 43, 68, 75, 81).
3. Confirm the value-help icon (F4 icon) is still rendered on each `Input` control (since `showValueHelp="true"` is preserved).
4. Attempt to type directly into each `Input` field; verify that the field now accepts keyboard input (since `valueHelpOnly` restriction is removed).
5. Click the value-help icon and confirm the `ValueHelpDialog` opens.

**Expected:**
- Value-help icon visible on all affected `Input` controls.
- `Input` controls are no longer restricted to value-help-only interaction — direct keyboard entry is now possible (behavioral change from removal; document if this is intentional).
- Clicking the value-help icon opens the `ValueHelpDialog` correctly.
- No console error for `valueHelpOnly` deprecation.
- Visual appearance of `Input` controls is otherwise unchanged.

---

### [RT-003] Results Table Row Display Using rowMode Aggregation
Files: `webapp/view/Main.view.xml`
Fix Type: copilot

**Steps:**
1. Perform a search that returns a known number of results (e.g., a result set of 20 records).
2. Visually inspect the results `Table` and count the visible rows rendered.
3. Compare the visible row count against the value previously configured via `visibleRowCount` (note the value from line 87 pre-migration).
4. Scroll the table and verify that row virtualization / scrolling behavior is consistent with pre-migration behavior.
5. Resize the browser window and confirm the table adapts correctly under the `rowMode` aggregation.

**Expected:**
- Table renders the same number of visible rows as configured pre-migration (equivalent behavior via `rowMode`).
- No visual difference in initial table height or row layout.
- Scrolling within the table works correctly.
- No console warning about deprecated `visibleRowCount`.
- Table column headers and row data align correctly.

---

### [RT-004] Event Handler Binding Visual Verification (Select, ValueHelp, RowSelect)
Files: `webapp/view/Main.view.xml`, `webapp/controller/Main.controller.js`
Fix Type: copilot

**Steps:**
1. Open the application; open browser DevTools console.
2. Change the value of the `_SellingErp` Select control and confirm no console error `"no-ambiguous-event-handler: onSelect"` appears; confirm the view updates accordingly.
3. Click the value-help icon on `_ShiptoCustCode`, `_ShipFromSite`, and the third value-help `Input`; confirm each opens the `ValueHelpDialog` with no handler error.
4. Perform a search and click a row in the results table; confirm no console error `"no-ambiguous-event-handler: onSARowSelect"`.
5. Reload the page and check the initial render produces no ambiguous-handler warnings.

**Expected:**
- Zero `"no-ambiguous-event-handler"` warnings in the console for `onSelect`, `onValueHelpRequested`, and `onSARowSelect`.
- All three UI interactions (select change, value-help open, row click) execute their respective controller methods correctly.
- UX behavior is visually identical to pre-migration state.
- No blank or broken UI elements due to unresolved handlers.

---

## Manual Tests (0)

> No `TODO:Retrofit` items were identified in the retrofit log. All flagged changes were addressed by automated (auto) or Copilot (copilot) fixes. No manual test placeholders are required.

---

## Test Execution Priority

### Critical
- **[IT-003]** Manifest Version and minUI5Version Compatibility — app will not bootstrap correctly if manifest JSON is malformed (linter reported a JSON parse error; must be verified first before any other test can run).
- **[IT-001]** Value Help Dialog End-to-End Flow — core async migration (`getTableAsync`) is a runtime behavioral change that will silently break value-help selection if the Promise chain is misconfigured.

### High Priority
- **[UT-001]** ValueHelpDialog getTableAsync Replaces getTable — unit-level safety net for the most impactful API change.
- **[RT-002]** Input Controls Value Help Icon Presence After valueHelpOnly Removal — `valueHelpOnly` removal changes user interaction model (users can now type freely); must be validated against business requirements.
- **[IT-004]** Row Selection in Results Table Triggers Controller Handler — `onSARowSelect` dot-prefix fix is critical for any downstream navigation or detail-view workflow.

### Medium Priority
- **[UT-002]** Event Handler Dot-Prefix Notation — validates all three ambiguous-handler fixes in one pass.
- **[IT-002]** FilterBar Search and Filter Workflow — covers `showClearButton` removal and `visibleInFilterBar` migration together.
- **[RT-001]** FilterBar Visual Rendering — confirms no visual regression from two simultaneous filter bar property changes.
- **[RT-004]** Event Handler Binding Visual Verification — cross-cutting regression check for all handler fixes.

### Low Priority
- **[UT-003]** Deprecated FilterGroupItem and FilterBar Property Removal — largely covered by IT-002; useful as a fast isolated check.
- **[UT-004]** valueHelpOnly Removal and Table rowMode Migration — property-level assertions; behavior covered more completely by RT-002 and RT-003.
- **[RT-003]** Results Table Row Display Using rowMode Aggregation — visual parity check; lower risk if `rowMode` was configured with the equivalent fixed row count.

---

## Notes

- **Manifest JSON parse error is a blocker**: The post-fix linter failed with `"Expected property name or '}' in JSON at position 3"` in `manifest.json`. This must be resolved and the file re-validated before any integration or OPA5 tests can run — confirm the AI fix did not introduce a trailing comma or missing closing brace.
- **`valueHelpOnly` removal is a UX behavior change, not just an API swap**: Removing `valueHelpOnly='true'` allows users to type freely into previously restricted `Input` fields. This should be reviewed with the product owner to confirm the intent — if restriction is required, an alternative approach (e.g., custom `liveChange` validation) must be implemented manually.
- **`getTableAsync` introduces asynchrony into a previously synchronous flow**: Any code that previously ran synchronously after `getTable()` (e.g., column configuration, plugin attachment) must now reside inside the `.then()` callback; verify the full callback body was migrated correctly at lines 252–273.
- **`visibleInAdvancedArea` → `visibleInFilterBar` is a semantically equivalent replacement** for all affected `FilterGroupItem` instances, but the filter bar layout behavior may differ slightly between versions — regression test RT-001 is essential to catch any visual deviation in the filter item grouping or display order.
- **All event handler dot-prefix fixes are low-risk but high-impact if missed**: A single missing `.` on a handler like `onSARowSelect` causes silent failure (the event fires but no controller method is called), making RT-004 and IT-004 important even though the fix itself is trivial.
---

*Generated by SmartRemid pipeline · 2026-02-24 10:58:25 UTC · 9466 tokens used*