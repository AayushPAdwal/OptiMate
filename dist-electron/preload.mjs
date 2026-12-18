import { contextBridge, ipcRenderer } from "electron";
// electron/preload.ts
contextBridge.exposeInMainWorld("customerAPI", {
	getAll: () => ipcRenderer.invoke("customers:getAll"),
	create: (data) => ipcRenderer.invoke("customers:create", data),
	update: (data) => ipcRenderer.invoke("customers:update", data),
	delete: (id) => ipcRenderer.invoke("customers:delete", id)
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
	getStockHistory: (frameVariantId) => ipcRenderer.invoke("frames:getStockHistory", frameVariantId)
});
contextBridge.exposeInMainWorld("billingAPI", {
	getAll: () => ipcRenderer.invoke("billing:getAll"),
	getByCustomer: (customerId) => ipcRenderer.invoke("billing:getByCustomer", customerId),
	getById: (id) => ipcRenderer.invoke("billing:getById", id),
	print: (html) => ipcRenderer.invoke("billing:print", html),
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
contextBridge.exposeInMainWorld("historyAPI", { getByCustomer: (customerId) => ipcRenderer.invoke("history:getByCustomer", customerId) });
contextBridge.exposeInMainWorld("dashboardAPI", { getData: () => ipcRenderer.invoke("dashboard:getData") });
export {};
