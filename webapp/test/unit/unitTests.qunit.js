/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"com/adient/ZQSPM_IC_CPRICE/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});