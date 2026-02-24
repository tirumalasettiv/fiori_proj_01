# UI5 Linter Report
## Summary

> 27 problems (22 errors, 5 warnings)  
> Run `ui5lint --fix` to resolve all auto-fixable problems


## Findings
### webapp/controller/Main.controller.js

| Severity | Rule | Location | Message | Details |
|----------|------|----------|---------|---------|
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `252:34` | Call to deprecated function 'getTable' of class 'ValueHelpDialog' | As of version 1.60.0. replaced by sap.ui.comp.valuehelpdialog.ValueHelpDialog#getTableAsync (https://ui5.sap.com/1.136/#/api/sap.ui.comp.valuehelpdialog.ValueHelpDialog%23methods/getTableAsync)to prevent synchronous calls. |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `274:5` | Use of deprecated property 'searchEnabled' of class 'FilterBar' | As of version 1.32.0. with no replacement. |

### webapp/manifest.json

| Severity | Rule | Location | Message | Details |
|----------|------|----------|---------|---------|
| Error | [no-outdated-manifest-version](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-outdated-manifest-version) | `2:5` | manifest.json must be migrated to Version 2 | Set _version to 2.0.0 or higher and follow the migration guide Manifest Version 2 (https://ui5.sap.com/#/topic/be0cf40f61184b358b5faedaec98b2da#loiobe0cf40f61184b358b5faedaec98b2da/section_manifest2) |
| Error | [no-legacy-ui5-version-in-manifest](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-legacy-ui5-version-in-manifest) | `58:13` | Use UI5 version 1.136.0 or higher in manifest.json | Set minUI5Version to 1.136.0 or higher and follow the migration guide Manifest Version 2 (https://ui5.sap.com/#/topic/be0cf40f61184b358b5faedaec98b2da#loiobe0cf40f61184b358b5faedaec98b2da/section_manifest2) |

### webapp/view/Main.view.xml

| Severity | Rule | Location | Message | Details |
|----------|------|----------|---------|---------|
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `7:78` | Use of deprecated property 'showClearButton' of class 'FilterBar' | As of version 1.84. with no replacement. Users can select any Variant instead. |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `11:9` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `21:107` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `27:120` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `31:11` | Use of deprecated property 'valueHelpOnly' of class 'Input' | As of version 1.119. The property valueHelpOnly should not be used anymore |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `34:114` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `37:11` | Use of deprecated property 'valueHelpOnly' of class 'Input' | As of version 1.119. The property valueHelpOnly should not be used anymore |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `40:116` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `43:11` | Use of deprecated property 'valueHelpOnly' of class 'Input' | As of version 1.119. The property valueHelpOnly should not be used anymore |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `47:9` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `58:9` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `65:9` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `68:32` | Use of deprecated property 'valueHelpOnly' of class 'Input' | As of version 1.119. The property valueHelpOnly should not be used anymore |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `72:9` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `75:32` | Use of deprecated property 'valueHelpOnly' of class 'Input' | As of version 1.119. The property valueHelpOnly should not be used anymore |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `78:9` | Use of deprecated property 'visibleInAdvancedArea' of class 'FilterGroupItem' | As of version 1.26.1. Replaced by property `visibleInFilterBar` |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `81:32` | Use of deprecated property 'valueHelpOnly' of class 'Input' | As of version 1.119. The property valueHelpOnly should not be used anymore |
| Error | [no-deprecated-api](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-deprecated-api) | `87:8` | Use of deprecated property 'visibleRowCount' of class 'Table' | As of version 1.119. use the `rowMode` aggregation instead. |
| Warning | [no-ambiguous-event-handler](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-ambiguous-event-handler) | `7:20` | Event handler 'onReset' must be prefixed by a dot '.' or refer to a local name | If the handler is defined on the controller, use the leading dot notation. Otherwise import the module via core:require and use the handler via the local name. See Handling Events in XML Views (https://ui5.sap.com/#/topic/b0fb4de7364f4bcbb053a99aa645affe) |
| Warning | [no-ambiguous-event-handler](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-ambiguous-event-handler) | `8:7` | Event handler 'clearFilter' must be prefixed by a dot '.' or refer to a local name | If the handler is defined on the controller, use the leading dot notation. Otherwise import the module via core:require and use the handler via the local name. See Handling Events in XML Views (https://ui5.sap.com/#/topic/b0fb4de7364f4bcbb053a99aa645affe) |
| Warning | [no-ambiguous-event-handler](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-ambiguous-event-handler) | `13:74` | Event handler 'onSelect' must be prefixed by a dot '.' or refer to a local name | If the handler is defined on the controller, use the leading dot notation. Otherwise import the module via core:require and use the handler via the local name. See Handling Events in XML Views (https://ui5.sap.com/#/topic/b0fb4de7364f4bcbb053a99aa645affe) |
| Warning | [no-ambiguous-event-handler](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-ambiguous-event-handler) | `49:56` | Event handler 'onSelect' must be prefixed by a dot '.' or refer to a local name | If the handler is defined on the controller, use the leading dot notation. Otherwise import the module via core:require and use the handler via the local name. See Handling Events in XML Views (https://ui5.sap.com/#/topic/b0fb4de7364f4bcbb053a99aa645affe) |
| Warning | [no-ambiguous-event-handler](https://github.com/UI5/linter/blob/v1.20.9/docs/Rules.md#no-ambiguous-event-handler) | `87:29` | Event handler 'onSARowSelect' must be prefixed by a dot '.' or refer to a local name | If the handler is defined on the controller, use the leading dot notation. Otherwise import the module via core:require and use the handler via the local name. See Handling Events in XML Views (https://ui5.sap.com/#/topic/b0fb4de7364f4bcbb053a99aa645affe) |


