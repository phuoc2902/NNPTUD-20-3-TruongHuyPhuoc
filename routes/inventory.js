var express = require('express');
var router = express.Router();
let inventoryController = require('../controllers/inventory');

// GET all inventories with product info
router.get('/', async function (req, res, next) {
    try {
        let result = await inventoryController.GetAllInventory();
        res.status(200).send(result);
    } catch (error) {
        res.status(400).send({
            message: error.message
        });
    }
});

// GET inventory by ID with product info
router.get('/:id', async function (req, res, next) {
    try {
        let result = await inventoryController.GetInventoryById(req.params.id);
        res.status(200).send(result);
    } catch (error) {
        res.status(404).send({
            message: error.message
        });
    }
});

// POST add stock
router.post('/add-stock', async function (req, res, next) {
    try {
        let { product, quantity } = req.body;
        if (!product || !quantity) {
            return res.status(400).send({
                message: "product and quantity are required"
            });
        }
        let result = await inventoryController.AddStock(product, quantity);
        res.status(200).send(result);
    } catch (error) {
        res.status(400).send({
            message: error.message
        });
    }
});

// POST remove stock
router.post('/remove-stock', async function (req, res, next) {
    try {
        let { product, quantity } = req.body;
        if (!product || !quantity) {
            return res.status(400).send({
                message: "product and quantity are required"
            });
        }
        let result = await inventoryController.RemoveStock(product, quantity);
        res.status(200).send(result);
    } catch (error) {
        res.status(400).send({
            message: error.message
        });
    }
});

// POST reservation - decrease stock and increase reserved
router.post('/reservation', async function (req, res, next) {
    try {
        let { product, quantity } = req.body;
        if (!product || !quantity) {
            return res.status(400).send({
                message: "product and quantity are required"
            });
        }
        let result = await inventoryController.Reservation(product, quantity);
        res.status(200).send(result);
    } catch (error) {
        res.status(400).send({
            message: error.message
        });
    }
});

// POST sold - decrease reserved and increase soldCount
router.post('/sold', async function (req, res, next) {
    try {
        let { product, quantity } = req.body;
        if (!product || !quantity) {
            return res.status(400).send({
                message: "product and quantity are required"
            });
        }
        let result = await inventoryController.Sold(product, quantity);
        res.status(200).send(result);
    } catch (error) {
        res.status(400).send({
            message: error.message
        });
    }
});

module.exports = router;
