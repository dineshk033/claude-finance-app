import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { dbService } from "./src/services/db.service.ts";
import { transactionSchema } from "./src/types";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/stats", async (req, res) => {
    const stats = await dbService.getStats();
    res.json(stats);
  });

  app.get("/api/transactions", async (req, res) => {
    const tx = await dbService.getTransactions();
    res.json(tx);
  });

  app.get("/api/budgets", async (req, res) => {
    const budgets = await dbService.getBudgets();
    res.json(budgets);
  });

  app.post("/api/budgets", async (req, res) => {
    const { accountId, limit, emoji } = req.body;
    const budget = await dbService.setBudget(accountId, limit, emoji);
    res.json(budget);
  });

  app.delete("/api/budgets/:id", async (req, res) => {
    await dbService.deleteBudget(req.params.id);
    res.status(204).send();
  });

  app.get("/api/statistics", async (req, res) => {
    const stats = await dbService.getStatistics();
    res.json(stats);
  });

  app.get("/api/accounts", async (req, res) => {
    const accounts = await dbService.getAccounts();
    res.json(accounts);
  });

  app.post("/api/accounts", async (req, res) => {
    const account = await dbService.addAccount(req.body);
    res.status(201).json(account);
  });

  app.patch("/api/accounts/:id", async (req, res) => {
    const account = await dbService.updateAccount(req.params.id, req.body);
    res.json(account);
  });

  app.delete("/api/accounts/:id", async (req, res) => {
    await dbService.deleteAccount(req.params.id);
    res.status(204).send();
  });

  app.get("/api/categories", async (req, res) => {
    const categories = await dbService.getCategories();
    res.json(categories);
  });

  app.post("/api/categories", async (req, res) => {
    const category = await dbService.addCategory(req.body);
    res.status(201).json(category);
  });

  app.patch("/api/categories/:id", async (req, res) => {
    const category = await dbService.updateCategory(req.params.id, req.body);
    res.json(category);
  });

  app.delete("/api/categories/:id", async (req, res) => {
    await dbService.deleteCategory(req.params.id);
    res.status(204).send();
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const validated = transactionSchema.parse(req.body);
      const newTx = await dbService.addTransaction(validated);
      res.status(201).json(newTx);
    } catch (error: any) {
      res.status(400).json({ error: error.errors || error.message });
    }
  });

  app.patch("/api/transactions/:id", async (req, res) => {
    const tx = await dbService.updateTransaction(req.params.id, req.body);
    res.json(tx);
  });

  app.delete("/api/transactions/:id", async (req, res) => {
    await dbService.deleteTransaction(req.params.id);
    res.status(204).send();
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
