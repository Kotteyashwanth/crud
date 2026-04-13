sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("project3.controller.View1", {

        onInit: function () {

            var oLocalModel = new JSONModel({
                currentPage: "Employees",

                newEmployee: {
                    id: "",
                    name: "",
                    role: "",
                    location: ""
                },

                projects: [
                    { id: "P101", name: "Employee App", tech: "SAP UI5" },
                    { id: "P102", name: "E-Commerce", tech: "React" },
                    { id: "P103", name: "Banking System", tech: "Java" }
                ]
            });

            this.getView().setModel(oLocalModel);
        },

        // 🔁 TAB CHANGE
        onTabSelect: function (oEvent) {
            var sKey = oEvent.getParameter("key");

            this.getView().getModel().setProperty("/currentPage",
                sKey === "emp" ? "Employees" : "Developers");
        },

        // 🏠 HOME CLICK → EMPLOYEES TAB
        onHomePress: function () {
            var oTabBar = this.byId("iconTabBar");
            oTabBar.setSelectedKey("emp");

            this.getView().getModel().setProperty("/currentPage", "Employees");
        },

        // 👨‍💻 DEVELOPERS CLICK → DEV TAB
        onDevelopersPress: function () {
            var oTabBar = this.byId("iconTabBar");
            oTabBar.setSelectedKey("dev");

            this.getView().getModel().setProperty("/currentPage", "Developers");
        },

        // ADD
        onAdd: function () {
            var oEmpModel = this.getOwnerComponent().getModel("employeeModel");
            var aData = oEmpModel.getProperty("/employees");

            var oNew = this.getView().getModel().getProperty("/newEmployee");

            if (!oNew.id || !oNew.name || !oNew.role || !oNew.location) {
                MessageToast.show("Fill all fields");
                return;
            }

            aData.push({ ...oNew });
            oEmpModel.setProperty("/employees", aData);

            this._clearForm();
            MessageToast.show("Employee Added");
        },

        // READ
        onRead: function () {
            if (!this._selectedPath) {
                MessageToast.show("Refreshed successfully");
                return;
            }

            var oEmpModel = this.getOwnerComponent().getModel("employeeModel");
            var oData = oEmpModel.getProperty(this._selectedPath);

            MessageToast.show(
                "ID: " + oData.id +
                " | Name: " + oData.name +
                " | Role: " + oData.role +
                " | Location: " + oData.location
            );
        },

        // SELECT
        onSelect: function (oEvent) {
            var oItem = oEvent.getParameter("listItem");
            var oContext = oItem.getBindingContext("employeeModel");

            var oData = oContext.getObject();

            this.getView().getModel().setProperty("/newEmployee", { ...oData });

            this._selectedPath = oContext.getPath();
        },

        // UPDATE
        onUpdate: function () {
            if (!this._selectedPath) {
                MessageToast.show("Select employee first");
                return;
            }

            var oEmpModel = this.getOwnerComponent().getModel("employeeModel");
            var oUpdated = this.getView().getModel().getProperty("/newEmployee");

            oEmpModel.setProperty(this._selectedPath, oUpdated);

            MessageToast.show("Employee Updated");
        },

        // DELETE
        onDelete: function () {
            if (!this._selectedPath) {
                MessageToast.show("Select employee first");
                return;
            }

            var oEmpModel = this.getOwnerComponent().getModel("employeeModel");
            var aData = oEmpModel.getProperty("/employees");

            var index = parseInt(this._selectedPath.split("/")[2]);

            if (index > -1) {
                aData.splice(index, 1);
            }

            oEmpModel.setProperty("/employees", aData);

            this._selectedPath = null;
            this._clearForm();

            MessageToast.show("Employee Deleted");
        },

        _clearForm: function () {
            this.getView().getModel().setProperty("/newEmployee", {
                id: "",
                name: "",
                role: "",
                location: ""
            });
        }

    });
});