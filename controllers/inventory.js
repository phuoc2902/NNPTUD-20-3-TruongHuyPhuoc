let inventoryModel = require('../schemas/inventory');

module.exports = {
    CreateInventory: async function (productId) {
        try {
            let newInventory = new inventoryModel({
                product: productId,
                stock: 0,
                reserved: 0,
                soldCount: 0
            });
            await newInventory.save();
            return newInventory;
        } catch (error) {
            throw error;
        }
    },

    GetAllInventory: async function () {
        try {
            let result = await inventoryModel.find().populate({
                path: 'product',
                select: 'title price description category images'
            });
            return result;
        } catch (error) {
            throw error;
        }
    },

    GetInventoryById: async function (id) {
        try {
            let result = await inventoryModel.findById(id).populate({
                path: 'product',
                select: 'title price description category images'
            });
            if (!result) {
                throw new Error("Inventory not found");
            }
            return result;
        } catch (error) {
            throw error;
        }
    },

    AddStock: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Quantity must be greater than 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory not found for this product");
            }
            inventory.stock += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw error;
        }
    },

    RemoveStock: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Quantity must be greater than 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory not found for this product");
            }
            if (inventory.stock < quantity) {
                throw new Error("Insufficient stock");
            }
            inventory.stock -= quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw error;
        }
    },

    Reservation: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Quantity must be greater than 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory not found for this product");
            }
            if (inventory.stock < quantity) {
                throw new Error("Insufficient stock for reservation");
            }
            inventory.stock -= quantity;
            inventory.reserved += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw error;
        }
    },

    Sold: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Quantity must be greater than 0");
            }
            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory not found for this product");
            }
            if (inventory.reserved < quantity) {
                throw new Error("Insufficient reserved quantity");
            }
            inventory.reserved -= quantity;
            inventory.soldCount += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw error;
        }
    }
}
