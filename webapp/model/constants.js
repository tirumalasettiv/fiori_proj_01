sap.ui.define([], function () {
	"use strict";
	return {
		appName: "com.adient.zspmqadtp",
		serviceUrl: "/sap/opu/odata/sap/ZUI5_TP_QAD_SPM_SRV/",
		defaultReferences: false,
		maxHitsMax: 5000,
		showSetting: true,
		//--------------Define which Properties shall be displayed as Drop-Down or DatePicker------------------------------------------				
		complexSearchUiElement: { 
			ValueHelps: [{
				etSet: "SearchCustomerSet",
				etType: "SearchCustomer", //customer cds columns needs to be fetched
				oKeys: ["entity"],
				oCols: ["ShiptoCustCode", "ShiptoCustName", "CustType", "ShiptoCustAddr", "Customer"],
				aDescKeys: ["Customer"],
				VhdTitle: "Search Customer",
				parentEntity: "",
				Navigation: "",
				oInputBinding: "/CustomerCode"
			},
			{
				etSet: "SearchCustomerSet",
				etType: "SearchCustomer", //customer cds columns needs to be fetched
				oKeys: ["entity"],
				oCols: ["ShiptoCustCode", "ShiptoCustName", "CustType", "ShiptoCustAddr", "Customer"],
				aDescKeys: ["Customer"],
				VhdTitle: "Search Customer",
				parentEntity: "",
				Navigation: "",
				oInputBinding: "/ShiptoCustCode"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZTAXCLASS_F4Type", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["TaxClass", "Description"],
				aDescKeys: ["TaxClass"],
				VhdTitle: "Search Tax Class",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "totaxclass",
				oInputBinding: "/TaxClass"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZTAXCLASS_F4Type", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["TaxClass", "Description"],
				aDescKeys: ["TaxClass"],
				VhdTitle: "Search Tax Class",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "totaxclass",
				oInputBinding: "/PurTaxClass"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZTAXUSAGE_F4Type", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["Taxusage", "Description"],
				aDescKeys: ["Taxusage"],
				VhdTitle: "Search Tax Usage",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "totaxusage",
				oInputBinding: "/TaxUsage"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZTAXUSAGE_F4Type", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["Taxusage", "Description"],
				aDescKeys: ["Taxusage"],
				VhdTitle: "Search Tax Usage",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "totaxusage",
				oInputBinding: "/PurTaxUsage"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_DAYBOOKType", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["DaybookCode", "Description"],
				aDescKeys: ["DaybookCode"],
				VhdTitle: "Search Day Book Code",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "todaybook",
				oInputBinding: "/DaybookCode"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_SITE_FROMType", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["SiteCode", "Description"],
				aDescKeys: ["SiteCode"],
				VhdTitle: "Search Ship From Site",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "tositecode",
				oInputBinding: "/ShipToSiteCode"
			}, 
			 {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_SITE_FROMType", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["SiteCode", "Description"],
				aDescKeys: ["SiteCode"],
				VhdTitle: "Search Ship From Site",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "tositecode",
				oInputBinding: "/ShipToSite"
			},{
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_SITE_FROMType", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["SiteCode", "Description"],
				aDescKeys: ["SiteCode"],
				VhdTitle: "Search Ship From Site",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "tositecode",
				oInputBinding: "/SiteCode"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_SITE_FROMType", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["SiteCode", "Description"],
				aDescKeys: ["SiteCode"],
				VhdTitle: "Search Ship From Site",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "tositecode",
				oInputBinding: "/ShipFromSite"
			},{
				etSet: "SearchCustomerSet",
				etType: "SearchCustomer", //customer cds columns needs to be fetched
				oKeys: ["entity"],
				oCols: ["BilltoCode", "BilltoCodeName"],
				aDescKeys: ["BilltoCode"],
				VhdTitle: "Search Bill to Code",
				parentEntity: "",
				Navigation: "",
				oInputBinding: "/BilltoCode"
			}, {
				etSet: "SearchCustomerSet",
				etType: "SearchCustomer", //customer cds columns needs to be fetched
				oKeys: ["entity"],
				oCols: ["BilltoCode", "BilltoCodeName"],
				aDescKeys: ["BilltoCode"],
				VhdTitle: "Search Bill to Code",
				parentEntity: "",
				Navigation: "",
				oInputBinding: "/BilltoSiteCode"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_CREDITTERMType", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["CreditTerm", "Description"],
				aDescKeys: ["CreditTerm"],
				VhdTitle: "Search Credit Term",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "tocterm",
				oInputBinding: "/CreditTerm"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_CREDITTERMType", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["CreditTerm", "Description"],
				aDescKeys: ["CreditTerm"],
				VhdTitle: "Search Credit Term",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "tocterm",
				oInputBinding: "/PurCreditTerm"
			}, {
				etSet: "UserNotificationSet",
				etType: "UserNotification", //customer cds columns needs to be fetched
				oKeys: ["Entity"],
				oCols: ["GlobalId", "FullName"],
				aDescKeys: ["GlobalId"],
				VhdTitle: "Search User",
				parentEntity: "",
				Navigation: "",
				oInputBinding: "/UserNotification"
			}, {
				etSet: "CustomerMatnrMapSet",
				etType: "CustomerMatnrMap", //customer cds columns needs to be fetched
				oKeys: ["entity"],
				oCols: ["AdientMatnr", "CustMatnr", "MatnrDesc"],
				aDescKeys: ["MatnrDesc"],
				VhdTitle: "Search Material",
				parentEntity: "",
				Navigation: "",
				oInputBinding: "/CustomerMatnrMap"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_MATNRF4Type",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "toadmatnr",
				oCols: ["matnr", "description"],
				oKeys: ["entity"],
				aDescKeys: ["matnr"],
				VhdTitle: "Search Material",
				oInputBinding: "/AdientMatnr"
			},
			{
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_MATNRF4Type",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "toadmatnr",
				oCols: ["matnr", "description"],
				oKeys: ["entity"],
				aDescKeys: ["matnr"],
				VhdTitle: "Search Material",
				oInputBinding: "/SellingMatnr"
			},{
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_MATNRF4Type",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "toadmatnr",
				oCols: ["matnr", "description"],
				oKeys: ["entity"],
				aDescKeys: ["matnr"],
				VhdTitle: "Search Material",
				oInputBinding: "/BuyAdientMatnr"
			}, {
				etSet: "ZQSPM_ERPLIST",
				etType: "ZQSPM_MATNRF4Type",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "toadmatnr",
				oCols: ["matnr", "description"],
				oKeys: ["entity"],
				aDescKeys: ["matnr"],
				VhdTitle: "Search Material",
				oInputBinding: "/BuyingMatnr"
			},
			{
				etSet: "ZQSPM_IC_SUPPLIER",
				etType: "ZQSPM_IC_SUPPLIERType",
				parentEntity: "ZQSPM_ERPLIST",
				Navigation: "tosupplier",
				oCols: ["SuppCode", "SuppName"],
				oKeys: [],
				aDescKeys: [],
				VhdTitle: "Search Supplier",
				oInputBinding: "/SuppCode"
			}]
		},

		Status: [{
			text: "Save",
			Status: "DRAFT"
		}, {
			text: "Submit",
			Status: "SUBMIT"
		}, {
			text: "Approve",
			Status: "APPROVED"
		}, {
			text: "Reject",
			Status: "REJECTED"
		}, {
			text: "Simulate",
			Status: "SIMULATE"
		}]

	};

});