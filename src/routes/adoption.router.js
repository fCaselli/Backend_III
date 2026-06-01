const { Router } = require('express');

/**
 * @swagger
 * tags:
 *   name: Adoptions
 *   description: Adoption management endpoints
 */

class AdoptionRouter {
  constructor(controller) {
    this.router = Router();
    this.controller = controller;
    this.registerRoutes();
  }

  registerRoutes() {
    /**
     * @swagger
     * /api/adoptions:
     *   get:
     *     summary: Get all adoptions
     *     tags: [Adoptions]
     *     responses:
     *       200:
     *         description: List of adoptions
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     */
    this.router.get('/', this.controller.getAll);

    /**
     * @swagger
     * /api/adoptions/{id}:
     *   get:
     *     summary: Get adoption by ID
     *     tags: [Adoptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Adoption found
     *       404:
     *         description: Adoption not found
     */
    this.router.get('/:id', this.controller.getById);

    /**
     * @swagger
     * /api/adoptions:
     *   post:
     *     summary: Create a new adoption
     *     tags: [Adoptions]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - petName
     *               - ownerName
     *             properties:
     *               petName:
     *                 type: string
     *               ownerName:
     *                 type: string
     *               date:
     *                 type: string
     *                 format: date-time
     *               status:
     *                 type: string
     *                 enum: [pending, completed, cancelled]
     *     responses:
     *       201:
     *         description: Adoption created
     *       400:
     *         description: Invalid input
     */
    this.router.post('/', this.controller.create);

    /**
     * @swagger
     * /api/adoptions/{id}:
     *   put:
     *     summary: Update an adoption
     *     tags: [Adoptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               petName:
     *                 type: string
     *               ownerName:
     *                 type: string
     *               date:
     *                 type: string
     *                 format: date-time
     *               status:
     *                 type: string
     *                 enum: [pending, completed, cancelled]
     *     responses:
     *       200:
     *         description: Adoption updated
     *       400:
     *         description: Invalid input
     *       404:
     *         description: Adoption not found
     */
    this.router.put('/:id', this.controller.update);

    /**
     * @swagger
     * /api/adoptions/{id}:
     *   delete:
     *     summary: Delete an adoption
     *     tags: [Adoptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Adoption deleted
     *       404:
     *         description: Adoption not found
     */
    this.router.delete('/:id', this.controller.delete);
  }

  getRouter() {
    return this.router;
  }
}

module.exports = AdoptionRouter;