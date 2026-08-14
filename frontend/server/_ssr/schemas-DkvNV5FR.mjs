import { i as stringType, n as enumType, r as objectType, t as coerce } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schemas-DkvNV5FR.js
var medicineSchema = objectType({
	name: stringType().min(1, "Medicine name is required"),
	genericName: stringType().min(1, "Generic name is required"),
	brandName: stringType().min(1, "Brand name is required"),
	company: stringType().min(1, "Company is required"),
	manufacturer: stringType().min(1, "Manufacturer is required"),
	category: stringType().min(1, "Category is required"),
	batchNumber: stringType().min(1, "Batch number is required"),
	mfgDate: stringType().min(1, "Manufacturing date is required"),
	expiryDate: stringType().min(1, "Expiry date is required"),
	purchasePrice: coerce.number().min(0, "Must be ≥ 0"),
	sellingPrice: coerce.number().min(0, "Must be ≥ 0"),
	quantity: coerce.number().int().min(0, "Must be ≥ 0"),
	minStockLevel: coerce.number().int().min(0, "Must be ≥ 0"),
	unit: stringType().min(1, "Unit is required"),
	storageLocation: stringType().min(1, "Storage location is required"),
	supplierId: stringType().nullable(),
	barcode: stringType(),
	description: stringType(),
	image: stringType().nullable()
});
objectType({
	name: stringType().min(1, "Name is required"),
	description: stringType().optional()
});
var supplierSchema = objectType({
	name: stringType().min(1, "Name is required"),
	company: stringType().min(1, "Company is required"),
	phone: stringType().min(1, "Phone is required"),
	email: stringType().email("Invalid email"),
	address: stringType().min(1, "Address is required"),
	notes: stringType()
});
var stockAdjustSchema = objectType({
	delta: coerce.number().int().refine((v) => v !== 0, "Cannot be zero"),
	reason: enumType([
		"Purchased",
		"Sold",
		"Expired",
		"Damaged",
		"Correction",
		"Other"
	]),
	note: stringType().optional()
});
var loginSchema = objectType({
	email: stringType().email("Invalid email"),
	password: stringType().min(4, "Too short")
});
var settingsSchema = objectType({
	clinicName: stringType().min(1, "Required"),
	logo: stringType().nullable(),
	managerName: stringType().min(1, "Required"),
	phone: stringType().min(1, "Required"),
	email: stringType().email("Invalid email"),
	address: stringType().min(1, "Required"),
	theme: enumType([
		"light",
		"dark",
		"system"
	]),
	language: stringType().min(1, "Required")
});
//#endregion
export { supplierSchema as a, stockAdjustSchema as i, medicineSchema as n, settingsSchema as r, loginSchema as t };
