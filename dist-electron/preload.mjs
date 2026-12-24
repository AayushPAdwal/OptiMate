import { contextBridge, ipcRenderer } from "electron";
// electron/preload.ts
contextBridge.exposeInMainWorld("authAPI", {
	getStatus: () => ipcRenderer.invoke("auth:getStatus"),
	getSecurityOverview: () => ipcRenderer.invoke("auth:getSecurityOverview"),
	setup: (data) => ipcRenderer.invoke("auth:setup", data),
	login: (data) => ipcRenderer.invoke("auth:login", data),
	logout: () => ipcRenderer.invoke("auth:logout"),
	changePassword: (data) => ipcRenderer.invoke("auth:changePassword", data),
	generateRecoveryCode: () => ipcRenderer.invoke("auth:generateRecoveryCode"),
	forgotUsername: (data) => ipcRenderer.invoke("auth:forgotUsername", data),
	resetPassword: (data) => ipcRenderer.invoke("auth:resetPassword", data)
});
contextBridge.exposeInMainWorld("customerAPI", {
	getAll: () => ipcRenderer.invoke("customers:getAll"),
	addRegisterReference: (data) => ipcRenderer.invoke("customers:addRegisterReference", data),
	create: (data) => ipcRenderer.invoke("customers:create", data),
	update: (data) => ipcRenderer.invoke("customers:update", data),
	delete: (id) => ipcRenderer.invoke("customers:delete", id)
});
contextBridge.exposeInMainWorld("historicalRegisterAPI", {
	selectAndPreview: (financialYear) => ipcRenderer.invoke("historicalRegister:selectAndPreview", financialYear),
	import: (data) => ipcRenderer.invoke("historicalRegister:import", data)
});
contextBridge.exposeInMainWorld("eyeExaminationAPI", {
	getByCustomer: (customerId) => ipcRenderer.invoke("examinations:getByCustomer", customerId),
	getById: (id) => ipcRenderer.invoke("examinations:getById", id),
	create: (data) => ipcRenderer.invoke("examinations:create", data),
	update: (data) => ipcRenderer.invoke("examinations:update", data)
});
contextBridge.exposeInMainWorld("prescriptionAPI", {
	getByCustomer: (customerId) => ipcRenderer.invoke("prescriptions:getByCustomer", customerId),
	getById: (id) => ipcRenderer.invoke("prescriptions:getById", id),
	create: (data) => ipcRenderer.invoke("prescriptions:create", data),
	update: (data) => ipcRenderer.invoke("prescriptions:update", data),
	delete: (id) => ipcRenderer.invoke("prescriptions:delete", id)
});
contextBridge.exposeInMainWorld("orderAPI", {
	getByCustomer: (customerId) => ipcRenderer.invoke("orders:getByCustomer", customerId),
	getAll: () => ipcRenderer.invoke("orders:getAll"),
	getById: (id) => ipcRenderer.invoke("orders:getById", id),
	create: (data) => ipcRenderer.invoke("orders:create", data),
	update: (data) => ipcRenderer.invoke("orders:update", data),
	addPayment: (data) => ipcRenderer.invoke("orders:addPayment", data),
	updateStatus: (data) => ipcRenderer.invoke("orders:updateStatus", data),
	delete: (id) => ipcRenderer.invoke("orders:delete", id)
});
contextBridge.exposeInMainWorld("frameAPI", {
	getAll: () => ipcRenderer.invoke("frames:getAll"),
	getById: (id) => ipcRenderer.invoke("frames:getById", id),
	create: (data) => ipcRenderer.invoke("frames:create", data),
	update: (data) => ipcRenderer.invoke("frames:update", data),
	createVariant: (data) => ipcRenderer.invoke("frames:createVariant", data),
	updateVariant: (data) => ipcRenderer.invoke("frames:updateVariant", data),
	addOpeningStock: (data) => ipcRenderer.invoke("frames:addOpeningStock", data),
	adjustStock: (data) => ipcRenderer.invoke("frames:adjustStock", data),
	getStockHistory: (frameVariantId) => ipcRenderer.invoke("frames:getStockHistory", frameVariantId),
	getSuppliers: (activeOnly = false) => ipcRenderer.invoke("frames:getSuppliers", activeOnly),
	createSupplier: (data) => ipcRenderer.invoke("frames:createSupplier", data),
	updateSupplier: (data) => ipcRenderer.invoke("frames:updateSupplier", data),
	createPurchase: (data) => ipcRenderer.invoke("frames:createPurchase", data),
	getPurchases: (filters) => ipcRenderer.invoke("frames:getPurchases", filters),
	getPurchaseById: (id) => ipcRenderer.invoke("frames:getPurchaseById", id),
	getSalesHistory: (filters) => ipcRenderer.invoke("frames:getSalesHistory", filters)
});
contextBridge.exposeInMainWorld("billingAPI", {
	generateWhatsAppPdf: (data) => ipcRenderer.invoke("billing:generateWhatsAppPdf", data),
	attachWhatsAppPdf: (filePath) => ipcRenderer.invoke("billing:attachWhatsAppPdf", filePath),
	getAll: () => ipcRenderer.invoke("billing:getAll"),
	getByCustomer: (customerId) => ipcRenderer.invoke("billing:getByCustomer", customerId),
	getById: (id) => ipcRenderer.invoke("billing:getById", id),
	print: (html, pageSize) => ipcRenderer.invoke("billing:print", html, pageSize),
	create: (data) => ipcRenderer.invoke("billing:create", data),
	addPayment: (data) => ipcRenderer.invoke("billing:addPayment", data),
	exportPdf: (data) => ipcRenderer.invoke("billing:exportPdf", data),
	openWhatsApp: (data) => ipcRenderer.invoke("billing:openWhatsApp", data)
});
contextBridge.exposeInMainWorld("shopProfileAPI", {
	get: () => ipcRenderer.invoke("shopProfile:get"),
	save: (data) => ipcRenderer.invoke("shopProfile:save", data),
	uploadLogo: () => ipcRenderer.invoke("shopProfile:uploadLogo")
});
contextBridge.exposeInMainWorld("invoiceSettingsAPI", {
	get: () => ipcRenderer.invoke("invoiceSettings:get"),
	save: (data) => ipcRenderer.invoke("invoiceSettings:save", data)
});
contextBridge.exposeInMainWorld("orderNumberSettingsAPI", {
	get: () => ipcRenderer.invoke("orderNumberSettings:get"),
	save: (data) => ipcRenderer.invoke("orderNumberSettings:save", data)
});
contextBridge.exposeInMainWorld("generalSettingsAPI", {
	get: () => ipcRenderer.invoke("generalSettings:get"),
	save: (data) => ipcRenderer.invoke("generalSettings:save", data)
});
contextBridge.exposeInMainWorld("historyAPI", { getByCustomer: (customerId) => ipcRenderer.invoke("history:getByCustomer", customerId) });
contextBridge.exposeInMainWorld("dashboardAPI", { getData: () => ipcRenderer.invoke("dashboard:getData") });
contextBridge.exposeInMainWorld("appointmentAPI", {
	getAll: () => ipcRenderer.invoke("appointments:getAll"),
	getByCustomer: (customerId) => ipcRenderer.invoke("appointments:getByCustomer", customerId),
	getById: (id) => ipcRenderer.invoke("appointments:getById", id),
	create: (data) => ipcRenderer.invoke("appointments:create", data),
	update: (data) => ipcRenderer.invoke("appointments:update", data),
	updateStatus: (data) => ipcRenderer.invoke("appointments:updateStatus", data),
	delete: (id) => ipcRenderer.invoke("appointments:delete", id)
});
contextBridge.exposeInMainWorld("laboratoryAPI", {
	getAllLaboratories: () => ipcRenderer.invoke("laboratories:getAll"),
	getActiveLaboratories: () => ipcRenderer.invoke("laboratories:getActive"),
	createLaboratory: (data) => ipcRenderer.invoke("laboratories:create", data),
	updateLaboratory: (data) => ipcRenderer.invoke("laboratories:update", data),
	updateLaboratoryStatus: (data) => ipcRenderer.invoke("laboratories:updateStatus", data),
	getAllJobs: () => ipcRenderer.invoke("laboratoryJobs:getAll"),
	getJobsByOrder: (orderId) => ipcRenderer.invoke("laboratoryJobs:getByOrder", orderId),
	getJobById: (id) => ipcRenderer.invoke("laboratoryJobs:getById", id),
	createJob: (data) => ipcRenderer.invoke("laboratoryJobs:create", data),
	updateJob: (data) => ipcRenderer.invoke("laboratoryJobs:update", data),
	updateJobStatus: (data) => ipcRenderer.invoke("laboratoryJobs:updateStatus", data),
	deleteJob: (id) => ipcRenderer.invoke("laboratoryJobs:delete", id)
});
contextBridge.exposeInMainWorld("lensPurchaseAPI", {
	getAllSuppliers: () => ipcRenderer.invoke("lensSuppliers:getAll"),
	getActiveSuppliers: () => ipcRenderer.invoke("lensSuppliers:getActive"),
	createSupplier: (data) => ipcRenderer.invoke("lensSuppliers:create", data),
	updateSupplier: (data) => ipcRenderer.invoke("lensSuppliers:update", data),
	updateSupplierStatus: (data) => ipcRenderer.invoke("lensSuppliers:updateStatus", data),
	getAllPurchases: () => ipcRenderer.invoke("lensPurchases:getAll"),
	getPurchasesByOrder: (orderId) => ipcRenderer.invoke("lensPurchases:getByOrder", orderId),
	getPurchaseById: (id) => ipcRenderer.invoke("lensPurchases:getById", id),
	createPurchase: (data) => ipcRenderer.invoke("lensPurchases:create", data),
	updatePurchase: (data) => ipcRenderer.invoke("lensPurchases:update", data),
	updatePurchaseStatus: (data) => ipcRenderer.invoke("lensPurchases:updateStatus", data),
	getAllSupplierBills: () => ipcRenderer.invoke("lensSupplierBills:getAll"),
	getSupplierBillsBySupplier: (supplierId) => ipcRenderer.invoke("lensSupplierBills:getBySupplier", supplierId),
	getSupplierBillById: (id) => ipcRenderer.invoke("lensSupplierBills:getById", id),
	createSupplierBill: (data) => ipcRenderer.invoke("lensSupplierBills:create", data),
	updateSupplierBillStatus: (data) => ipcRenderer.invoke("lensSupplierBills:updateStatus", data),
	getSupplierPaymentsByBill: (billId) => ipcRenderer.invoke("lensSupplierPayments:getByBill", billId),
	createSupplierPayment: (data) => ipcRenderer.invoke("lensSupplierPayments:create", data),
	deleteSupplierPayment: (id) => ipcRenderer.invoke("lensSupplierPayments:delete", id)
});
contextBridge.exposeInMainWorld("reportsAPI", { exportPdf: (data) => ipcRenderer.invoke("reports:exportPdf", data) });
contextBridge.exposeInMainWorld("dataManagementAPI", {
	createBackup: () => ipcRenderer.invoke("dataManagement:createBackup"),
	restoreBackup: () => ipcRenderer.invoke("dataManagement:restoreBackup"),
	checkIntegrity: () => ipcRenderer.invoke("dataManagement:checkIntegrity")
});
export {};
