import { contextBridge as e, ipcRenderer as t } from "electron";
e.exposeInMainWorld("authAPI", {
	getStatus: () => t.invoke("auth:getStatus"),
	getSecurityOverview: () => t.invoke("auth:getSecurityOverview"),
	setup: (e) => t.invoke("auth:setup", e),
	login: (e) => t.invoke("auth:login", e),
	logout: () => t.invoke("auth:logout"),
	changePassword: (e) => t.invoke("auth:changePassword", e),
	generateRecoveryCode: () => t.invoke("auth:generateRecoveryCode"),
	forgotUsername: (e) => t.invoke("auth:forgotUsername", e),
	resetPassword: (e) => t.invoke("auth:resetPassword", e)
}), e.exposeInMainWorld("customerAPI", {
	getAll: () => t.invoke("customers:getAll"),
	addRegisterReference: (e) => t.invoke("customers:addRegisterReference", e),
	create: (e) => t.invoke("customers:create", e),
	update: (e) => t.invoke("customers:update", e),
	delete: (e) => t.invoke("customers:delete", e)
}), e.exposeInMainWorld("historicalRegisterAPI", {
	selectAndPreview: (e) => t.invoke("historicalRegister:selectAndPreview", e),
	import: (e) => t.invoke("historicalRegister:import", e)
}), e.exposeInMainWorld("eyeExaminationAPI", {
	getByCustomer: (e) => t.invoke("examinations:getByCustomer", e),
	getById: (e) => t.invoke("examinations:getById", e),
	create: (e) => t.invoke("examinations:create", e),
	update: (e) => t.invoke("examinations:update", e)
}), e.exposeInMainWorld("prescriptionAPI", {
	getByCustomer: (e) => t.invoke("prescriptions:getByCustomer", e),
	getById: (e) => t.invoke("prescriptions:getById", e),
	create: (e) => t.invoke("prescriptions:create", e),
	update: (e) => t.invoke("prescriptions:update", e),
	delete: (e) => t.invoke("prescriptions:delete", e)
}), e.exposeInMainWorld("orderAPI", {
	getByCustomer: (e) => t.invoke("orders:getByCustomer", e),
	getAll: () => t.invoke("orders:getAll"),
	getById: (e) => t.invoke("orders:getById", e),
	create: (e) => t.invoke("orders:create", e),
	update: (e) => t.invoke("orders:update", e),
	addPayment: (e) => t.invoke("orders:addPayment", e),
	updateStatus: (e) => t.invoke("orders:updateStatus", e),
	delete: (e) => t.invoke("orders:delete", e)
}), e.exposeInMainWorld("frameAPI", {
	getAll: () => t.invoke("frames:getAll"),
	getById: (e) => t.invoke("frames:getById", e),
	create: (e) => t.invoke("frames:create", e),
	update: (e) => t.invoke("frames:update", e),
	createVariant: (e) => t.invoke("frames:createVariant", e),
	updateVariant: (e) => t.invoke("frames:updateVariant", e),
	addOpeningStock: (e) => t.invoke("frames:addOpeningStock", e),
	adjustStock: (e) => t.invoke("frames:adjustStock", e),
	getStockHistory: (e) => t.invoke("frames:getStockHistory", e),
	getSuppliers: (e = !1) => t.invoke("frames:getSuppliers", e),
	createSupplier: (e) => t.invoke("frames:createSupplier", e),
	updateSupplier: (e) => t.invoke("frames:updateSupplier", e),
	createPurchase: (e) => t.invoke("frames:createPurchase", e),
	getPurchases: (e) => t.invoke("frames:getPurchases", e),
	getPurchaseById: (e) => t.invoke("frames:getPurchaseById", e),
	getSalesHistory: (e) => t.invoke("frames:getSalesHistory", e)
}), e.exposeInMainWorld("billingAPI", {
	generateWhatsAppPdf: (e) => t.invoke("billing:generateWhatsAppPdf", e),
	attachWhatsAppPdf: (e) => t.invoke("billing:attachWhatsAppPdf", e),
	getAll: () => t.invoke("billing:getAll"),
	getByCustomer: (e) => t.invoke("billing:getByCustomer", e),
	getById: (e) => t.invoke("billing:getById", e),
	print: (e, n) => t.invoke("billing:print", e, n),
	create: (e) => t.invoke("billing:create", e),
	addPayment: (e) => t.invoke("billing:addPayment", e),
	exportPdf: (e) => t.invoke("billing:exportPdf", e),
	openWhatsApp: (e) => t.invoke("billing:openWhatsApp", e)
}), e.exposeInMainWorld("shopProfileAPI", {
	get: () => t.invoke("shopProfile:get"),
	save: (e) => t.invoke("shopProfile:save", e),
	uploadLogo: () => t.invoke("shopProfile:uploadLogo")
}), e.exposeInMainWorld("invoiceSettingsAPI", {
	get: () => t.invoke("invoiceSettings:get"),
	save: (e) => t.invoke("invoiceSettings:save", e)
}), e.exposeInMainWorld("orderNumberSettingsAPI", {
	get: () => t.invoke("orderNumberSettings:get"),
	save: (e) => t.invoke("orderNumberSettings:save", e)
}), e.exposeInMainWorld("generalSettingsAPI", {
	get: () => t.invoke("generalSettings:get"),
	save: (e) => t.invoke("generalSettings:save", e)
}), e.exposeInMainWorld("historyAPI", { getByCustomer: (e) => t.invoke("history:getByCustomer", e) }), e.exposeInMainWorld("dashboardAPI", { getData: () => t.invoke("dashboard:getData") }), e.exposeInMainWorld("appointmentAPI", {
	getAll: () => t.invoke("appointments:getAll"),
	getByCustomer: (e) => t.invoke("appointments:getByCustomer", e),
	getById: (e) => t.invoke("appointments:getById", e),
	create: (e) => t.invoke("appointments:create", e),
	update: (e) => t.invoke("appointments:update", e),
	updateStatus: (e) => t.invoke("appointments:updateStatus", e),
	delete: (e) => t.invoke("appointments:delete", e)
}), e.exposeInMainWorld("laboratoryAPI", {
	getAllLaboratories: () => t.invoke("laboratories:getAll"),
	getActiveLaboratories: () => t.invoke("laboratories:getActive"),
	createLaboratory: (e) => t.invoke("laboratories:create", e),
	updateLaboratory: (e) => t.invoke("laboratories:update", e),
	updateLaboratoryStatus: (e) => t.invoke("laboratories:updateStatus", e),
	getAllJobs: () => t.invoke("laboratoryJobs:getAll"),
	getJobsByOrder: (e) => t.invoke("laboratoryJobs:getByOrder", e),
	getJobById: (e) => t.invoke("laboratoryJobs:getById", e),
	createJob: (e) => t.invoke("laboratoryJobs:create", e),
	updateJob: (e) => t.invoke("laboratoryJobs:update", e),
	updateJobStatus: (e) => t.invoke("laboratoryJobs:updateStatus", e),
	deleteJob: (e) => t.invoke("laboratoryJobs:delete", e)
}), e.exposeInMainWorld("lensPurchaseAPI", {
	getAllSuppliers: () => t.invoke("lensSuppliers:getAll"),
	getActiveSuppliers: () => t.invoke("lensSuppliers:getActive"),
	createSupplier: (e) => t.invoke("lensSuppliers:create", e),
	updateSupplier: (e) => t.invoke("lensSuppliers:update", e),
	updateSupplierStatus: (e) => t.invoke("lensSuppliers:updateStatus", e),
	getAllPurchases: () => t.invoke("lensPurchases:getAll"),
	getPurchasesByOrder: (e) => t.invoke("lensPurchases:getByOrder", e),
	getPurchaseById: (e) => t.invoke("lensPurchases:getById", e),
	createPurchase: (e) => t.invoke("lensPurchases:create", e),
	updatePurchase: (e) => t.invoke("lensPurchases:update", e),
	updatePurchaseStatus: (e) => t.invoke("lensPurchases:updateStatus", e),
	getAllSupplierBills: () => t.invoke("lensSupplierBills:getAll"),
	getSupplierBillsBySupplier: (e) => t.invoke("lensSupplierBills:getBySupplier", e),
	getSupplierBillById: (e) => t.invoke("lensSupplierBills:getById", e),
	createSupplierBill: (e) => t.invoke("lensSupplierBills:create", e),
	updateSupplierBillStatus: (e) => t.invoke("lensSupplierBills:updateStatus", e),
	getSupplierPaymentsByBill: (e) => t.invoke("lensSupplierPayments:getByBill", e),
	createSupplierPayment: (e) => t.invoke("lensSupplierPayments:create", e),
	deleteSupplierPayment: (e) => t.invoke("lensSupplierPayments:delete", e)
}), e.exposeInMainWorld("reportsAPI", { exportPdf: (e) => t.invoke("reports:exportPdf", e) }), e.exposeInMainWorld("dataManagementAPI", {
	createBackup: () => t.invoke("dataManagement:createBackup"),
	restoreBackup: () => t.invoke("dataManagement:restoreBackup"),
	checkIntegrity: () => t.invoke("dataManagement:checkIntegrity")
});
export {};
