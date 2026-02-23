sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/model/json/JSONModel",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator",
	"sap/ui/comp/valuehelpdialog/ValueHelpDialog",
	"sap/m/MessageToast",
	"sap/m/MessageBox",
	"com/adient/ZQSPM_IC_CPRICE/model/constants",
	"sap/m/SearchField",
	"sap/ui/comp/filterbar/FilterBar",
	"sap/ui/core/BusyIndicator",
	"sap/ui/Device"
], function (Controller, JSONModel, Filter, FilterOperator, ValueHelpDialog, MessageToast, MessageBox, constants, SearchField, FilterBar, BusyIndicator, Device) {
	"use strict";
	var oView,
		oViewModel,
		that;
	return Controller.extend("com.adient.ZQSPM_IC_CPRICE.controller.Main", {
		onInit: function () {
			oView = this.getView(); 
			var iOriginalBusyDelay;
			oViewModel = new JSONModel({
				busy: true,
				delay: 0
			});
			
			oView.setModel(new JSONModel([]), "oSearchSAModel");
			// Store original busy indicator delay, so it can be restored later on
			iOriginalBusyDelay = oView.getBusyIndicatorDelay();
			oView.setModel(oViewModel, "objectView");
			this.getOwnerComponent().getModel().metadataLoaded().then(function () {
				// Restore original busy indicator delay for the object view
				oViewModel.setProperty("/delay", iOriginalBusyDelay);
			});
			oViewModel.setProperty("/busy", false);
		},

		onSearch: function (oEvent) {
			oViewModel.setProperty("/busy", true);
			var oFilters = new Array();
			var selectionSet = oEvent.getParameter('selectionSet'),
				sPath,
				sVal;
			for (var i = 0; i < selectionSet.length; i++) {
				sVal = selectionSet[i].getMetadata().getName().includes("Select") ?
					selectionSet[i].getSelectedKey() :
					selectionSet[i].getValue();
				if (selectionSet[i].getParent().getAggregation('content')[0].getRequired()) {
					if (sVal === '') {
						oViewModel.setProperty("/busy", false);
						MessageToast.show("Please fill all the Mandatory fields");
						return;
					}
				}
				sPath = selectionSet[i].getMetadata().getName().includes("Select") ?
					selectionSet[i].getBindingPath('selectedKey').split("/")[1] :
					selectionSet[i].getBindingPath('value').split("/")[1];
				oFilters.push(new Filter(sPath, FilterOperator.EQ, sVal));
			}
			oFilters.push(new Filter('CurrentPriceRpt', FilterOperator.EQ, 'X'));
			this.getOwnerComponent().getModel().read("/SearchSASet", {
				filters: oFilters,
				urlParameters: {
					"$expand": 'SearchSAtoCurrentPriceSAnav'
				},
				success: function (oData, oResponse) {
					if (oData.results.length > 0) {
						oView.getModel("oSearchSAModel").setData(oData.results[0].SearchSAtoCurrentPriceSAnav.results);
						oView.byId('tabSearchSA').clearSelection()
					}
					oViewModel.setProperty("/busy", false);
				}.bind(this),
				error: (this._fnBackEndInvocationError)
			});
		},

		/*onValueHelpRequested: function (oEvent) {
			debugger;
			var sERP;
			var pathConfig = {}
			var sPath = oEvent.getSource().getBindingPath('value');
			switch (sPath) {
			case "/CustomerCode":
			    pathConfig={
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_SITE_FROMType", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["SiteCode", "Description"],
				aDescKeys: ["SiteCode"],
				VhdTitle: "Search Ship From Site",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "tositecode",
				oInputBinding: "/ShipFromSite"
			}
				break;
			case "/ShipFromSite":
				break;
			case "/SellingMatnr":
				break;
			case "/SuppCode":
				break;
			case "/ShipToSite":
				break;
			case "/BuyingMatnr":
				break;

			}
		},*/

		onValueHelpRequested: function (oEvent) {
			var entityTypes = oView.getModel("ThirdPartySrvModel").getServiceMetadata().dataServices.schema[0].entityType;
			var SellingErp = oView.getModel("objectView").getProperty(oBindingInfo === '/ShipFromSite' || oBindingInfo === '/SellingMatnr' ?
				"/SellingErp" : "/BuyingErp");
			var oBindingInfo = oEvent.getSource().getBindingPath("value");
			var pathConfig = {
				'/CustomerCode': {
					entityType: "SearchCustomer",
					oKeys: ["entity"],
					oCols: ["ShiptoCustCode", "ShiptoCustName", "CustType", "ShiptoCustAddr", "Customer"],
					oDescKeys: ["Customer"],
					VhdTitle: "Search Customer",
					entitySet: "SearchCustomerSet",
				},
				'/ShipFromSite': {
					entityType: "ZQSPM_SITE_FROMType",
					oKeys: ["Entity"],
					oCols: ["SiteCode", "Description"],
					oDescKeys: ["SiteCode"],
					VhdTitle: "Search Ship From Site",
					entitySet: `/ZQSPM_ERPLIST('${SellingErp}')/tositecode`
				},
				'/SellingMatnr': {
					entityType: "ZQSPM_SITE_FROMType",
					oKeys: ["entity"],
					oCols: ["matnr", "description"],
					oDescKeys: ["matnr"],
					VhdTitle: "Search Material",
					entitySet: `/ZQSPM_ERPLIST('${SellingErp}')/toadmatnr`
				},
				'/BuyingMatnr': {
					entityType: "ZQSPM_MATNRF4Type",
					oKeys: ["entity"],
					oCols: ["matnr", "description"],
					oDescKeys: ["matnr"],
					VhdTitle: "Search Material",
					entitySet: `/ZQSPM_ERPLIST('${SellingErp}')/toadmatnr`
				},
				'/SuppCode': {
					entityType: "ZQSPM_IC_SUPPLIERType",
					oKeys: ["entity"],
					oCols: ["SuppCode", "SuppName"],
					oDescKeys: ["SuppCode"],
					VhdTitle: "Search Supplier",
					entitySet: `/ZQSPM_ERPLIST('${SellingErp}')/tosupplier`
				},
				'/ShipToSite': {
					entityType: "ZQSPM_SITE_FROMType",
					oKeys: ["Entity"],
					oCols: ["SiteCode", "Description"],
					oDescKeys: ["SiteCode"],
					VhdTitle: "Search Ship From Site",
					entitySet: `/ZQSPM_ERPLIST('${SellingErp}')/tositecode`
				}
			};

			var config = pathConfig[oBindingInfo];
			var entityType = entityTypes.find(a => a.name === config.entityType);

			var aArr = config.oCols.map(col => ({
				label: entityType.property.find(a => a.name === col).extensions.find(a => a.name === 'label').value,
				template: col
			}));

			var evts = [{
				oEvent: oEvent,
				Etset: config.entitySet,
				EtType: entityType.name,
				Entityset: config.entitySet,
				oCols: aArr,
				oKeys: config.oKeys,
				aDescKeys: config.oDescKeys,
				VhdTitle: config.VhdTitle,
				oBindingInfo: oBindingInfo,
				workListTab: ""
			}];

			this.onCallValueHelpRequested(evts[0]);

		},

		onCallValueHelpRequested: function (evts) {
			var system,
				Bukrs,
				oSource = evts.oEvent.getSource(),
				Entityset;
			var oFilters = new Array();

			var oValueHelpModel = new JSONModel({});
			oValueHelpModel.setData([]);
			oView.setModel(oValueHelpModel, "oValueHelpModel");

			if (oSource.getLabels().length > 0) {
				evts.oLabel = oSource.getLabels()[0].getProperty("text");
			} else {
				evts.oLabel = VhdTitle;
			}
			var oColModel = new JSONModel();
			oColModel.setData({
				cols: evts.oCols
			});
			this.aKeys = evts.oKeys;
			this.aDescr = evts.aDescKeys;
			evts.oColModel = oColModel;
			if (evts.Etset) {
				evts.basSearchDes = evts.VhdTitle;
				if (evts.oBindingInfo === "/CustomerCode" || evts.oBindingInfo === "/ShiptoCustCode") {
					evts.Entityset = "/SearchCustomerSet";
					oFilters.push(new Filter("SellingErp", FilterOperator.EQ, oView.getModel("objectView").getProperty("/SellingErp")));

					this._funCallValueHelpModel(evts.Entityset, oFilters, evts)
				} else {
					this.configValuehelpF4s(evts, oSource);
				}
			}

		},
		configValuehelpF4s: function (evts, oSource) {
			var that = this,
				Entityset,
				ofilters = new Array();
			var oValueHelpDialog = new ValueHelpDialog({
				basicSearchText: "",
				title: evts.oLabel,
				supportMultiselect: false,
				supportRanges: false,
				supportRangesOnly: false,
				key: this.aKeys[0],
				descriptionKey: this.aDescr[0],
				stretch: Device.system.phone,
				ok: function (oControlEvent) {
					that.onValueHelpOkPress(oControlEvent, oSource, oValueHelpDialog, evts.Etset, evts.oBindingInfo, evts);
				},
				cancel: function (oControlEvent) {
					oValueHelpDialog.close();
				},
				afterClose: function () {
					oValueHelpDialog.destroy();
				}
			});
			oView.addDependent(oValueHelpDialog);
			// S4 Retrofit: no-deprecated-api: Replaced deprecated synchronous getTable() with async getTableAsync()
			// S4 Retrofit: as required since UI5 1.60.0; table setup now runs inside the resolved Promise callback
			// S4 Retrofit: to avoid synchronous table access; old getTable() call removed entirely (not commented out)
			oValueHelpDialog.getTableAsync().then(function (oTable) {
				oTable.setModel(evts.oColModel, "columns");
				oTable.setVisibleRowCountMode("Interactive");
				oTable.setVisibleRowCount(10);
				if (oTable.bindRows) {
					if (evts.oBindingInfo && (evts.oBindingInfo === '/ShipToSiteCode' || evts.oBindingInfo === '/CreditTerm' || evts.oBindingInfo ===
							'/ShipFromSite' ||
							evts.oBindingInfo === '/TaxClass' || evts.oBindingInfo === '/TaxUsage' || evts.oBindingInfo === '/PurTaxUsage' || evts.oBindingInfo ===
							'/SuppCode' ||
							evts.oBindingInfo === '/PurTaxClass' || evts.oBindingInfo === '/PurCreditTerm' || evts.oBindingInfo === '/BilltoSiteCode' ||
							evts.oBindingInfo === '/SiteCode' || evts.oBindingInfo === '/AdientMatnr' || evts.oBindingInfo === '/BuyAdientMatnr' ||
							evts.oBindingInfo === '/ShipToSite' || evts.oBindingInfo === '/BuyingMatnr' || evts.oBindingInfo === '/SellingMatnr')) {
						oTable.setModel(oView.getModel('ThirdPartySrvModel'))

					}

					oTable.bindAggregation("rows", evts.Entityset);
				}
				oValueHelpDialog.update();
			});
			var oFilterBar = new FilterBar({
				advancedMode: true,
				filterBarExpanded: false,
				showGoOnFB: false,
				// TODO:Retrofit: no-deprecated-api: searchEnabled is deprecated in FilterBar since 1.84; no direct replacement available without redesign
				searchEnabled: true,
				showFilterConfiguration: false,
				useToolbar: true
			});
			if (oFilterBar.setBasicSearch) {
				oFilterBar.setBasicSearch(new SearchField({
					showSearchButton: true,
					placeholder: evts.basSearchDes,
					liveChange: function (event) {
						that.cmnSearchValueHelp(event, oValueHelpDialog, evts.Etset, oSource, evts.oBindingInfo, evts.oCols);
					},
					search: function (event) {
						that.cmnSearchValueHelp(event, oValueHelpDialog, evts.Etset, oSource, evts.oBindingInfo, evts.oCols);
					}
				}));
			}
			oValueHelpDialog.setFilterBar(oFilterBar);
			oValueHelpDialog.update();
			oValueHelpDialog.open();
		},
		_funCallValueHelpModel: function (entitySet, oFilters, evts) {
			BusyIndicator.show(0);
			var that = this;
			var oDataModel = this.getOwnerComponent().getModel('ThirdPartySrvModel');
			evts.oColModel.getData().cols.forEach(function (item) {
				item.template = "oValueHelpModel>" + item.template;
			});
			var oSource = evts.oEvent.getSource();
			oDataModel.read(entitySet, {
				filters: oFilters,
				success: function (oData) {
					oView.getModel("oValueHelpModel").setData(oData.results);
					evts.Entityset = "oValueHelpModel>/";
					that.configValuehelpF4s(evts, oSource);
					BusyIndicator.hide();
				},
				error: function (oResp) {
					BusyIndicator.hide();
				}

			});
		},
		onValueHelpOkPress: function (oEvent, oSource, oValueHelpDialog, etSet, oBindingInfo, evts) {
			var that = this, obj;
			oSource.setValueState("None");
			var aTokens = oEvent.getParameter("tokens");
// 			oSource.setValue(aTokens[0].getKey());
			if (etSet.includes("ZQSPM_ERPLIST")) {
				obj = aTokens[0].getCustomData()[0].getProperty("value");

				if (oBindingInfo === "/ShipToSite") {
					oView.getModel("objectView").setProperty("/ShipToSite", obj.SiteCode);
				} else if (oBindingInfo === "/SiteCode") {
					oView.getModel("objectView").setProperty("/SiteCode", obj.SiteCode);
				} else if (oBindingInfo === "/ShipFromSite") {
					oView.getModel("objectView").setProperty("/ShipFromSite", obj.SiteCode);
				} else if (oBindingInfo === '/BuyingMatnr') {
					oView.getModel("objectView").setProperty("/BuyingMatnr", obj.matnr);
				} else if (oBindingInfo === '/SellingMatnr') {
					oView.getModel("objectView").setProperty("/SellingMatnr", obj.matnr);
				} else if (oBindingInfo === '/SuppCode') {
					oView.getModel("objectView").setProperty("/SuppCode", obj.SuppCode);
				}
			} else if (etSet.includes("SearchCustomerSet")) {
				obj = aTokens[0].getCustomData()[0].getProperty("value");
				switch (oBindingInfo) {
				case "/ShiptoCustCode":
					oView.getModel("objectView").setProperty("/ShiptoCustCode", obj.ShiptoCustCode);
					break;
				case "/CustomerCode":
					oView.getModel("objectView").setProperty("/CustomerCode", obj.ShiptoCustCode);
					break;
				default:
				}

			}

			oValueHelpDialog.close();
		},

	});
});