const express = require("express");
const { body, validationResult, query } = require("express-validator");
const slugify = require("slugify");
const db = require("../db/knex");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// List with search & paginate
router.get(
  "/",
  query("q").optional().isString(),
  query("page").optional().toInt(),
  query("limit").optional().toInt(),
  async (req, res, next) => {
    try {
      const q = req.query.q || "";
      const page = Math.max(1, parseInt(req.query.page) || 1);
      const limit = Math.min(100, parseInt(req.query.limit) || 10);
      const offset = (page - 1) * limit;

      // Query total count
      const countQuery = db("contents");
      if (q) {
        countQuery.where(function () {
          this.where("title", "ilike", `%${q}%`).orWhere(
            "body",
            "ilike",
            `%${q}%`
          );
        });
      }
      const totalObj = await countQuery.count("id as count").first();
      const total = parseInt(totalObj.count);

      // Query paginated items
      const itemsQuery = db("contents");
      if (q) {
        itemsQuery.where(function () {
          this.where("title", "ilike", `%${q}%`).orWhere(
            "body",
            "ilike",
            `%${q}%`
          );
        });
      }
      const items = await itemsQuery
        .orderBy("created_at", "desc")
        .limit(limit)
        .offset(offset);

      res.json({ items, meta: { total, page, limit } });
    } catch (err) {
      next(err);
    }
  }
);

// Get single
router.get("/:id", async (req, res, next) => {
  try {
    const item = await db("contents").where({ id: req.params.id }).first();
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json({ item });
  } catch (err) {
    next(err);
  }
});

// Protected routes
router.post(
  "/",
  authenticate,
  body("title").notEmpty(),
  body("body").optional(),
  body("status").optional(),
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty())
        return res.status(400).json({ errors: errors.array() });
      const { title, body: contentBody, status, meta } = req.body;
      const slug = slugify(title, { lower: true, strict: true });

      const [item] = await db("contents")
        .insert({
          title,
          slug,
          body: contentBody,
          status,
          meta: meta ? JSON.stringify(meta) : "{}",
          author_id: req.user.sub,
        })
        .returning("*");
      res.status(201).json({ item });
    } catch (err) {
      next(err);
    }
  }
);

router.put(
  "/:id",
  authenticate,
  body("title").optional(),
  body("body").optional(),
  async (req, res, next) => {
    try {
      const payload = {};
      if (req.body.title) payload.title = req.body.title;
      if (req.body.title)
        payload.slug = slugify(req.body.title, { lower: true, strict: true });
      if (req.body.body) payload.body = req.body.body;
      if (req.body.status) payload.status = req.body.status;
      if (req.body.meta) payload.meta = JSON.stringify(req.body.meta);
      payload.updated_at = new Date();

      const [item] = await db("contents")
        .where({ id: req.params.id })
        .update(payload)
        .returning("*");
      if (!item) return res.status(404).json({ error: "Not found" });
      res.json({ item });
    } catch (err) {
      next(err);
    }
  }
);

router.delete("/:id", authenticate, async (req, res, next) => {
  try {
    const deleted = await db("contents").where({ id: req.params.id }).del();
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
