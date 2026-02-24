import { Router } from 'express';
import { prisma } from './server';

const router = Router();

// ==========================================
// MOCK USER MIDDLEWARE (Temporary for MVP)
// Inject demo user id to requests
// ==========================================
router.use(async (req, res, next) => {
    let user = await prisma.user.findFirst();
    if (!user) {
        user = await prisma.user.create({
            data: { name: 'Demo User', email: 'demo@fintrack.com', password: '123' }
        })
    }
    // @ts-ignore
    req.userId = user.id;
    next();
});

// ==========================================
// ACCOUNTS
// ==========================================
router.get('/accounts', async (req, res) => {
    // @ts-ignore
    const accounts = await prisma.account.findMany({ where: { userId: req.userId } });
    res.json(accounts);
});

router.post('/accounts', async (req, res) => {
    try {
        const { name, type, balance, color, number } = req.body;
        const newAccount = await prisma.account.create({
            data: {
                name, type, balance, color, number,
                // @ts-ignore
                userId: req.userId
            }
        });
        res.status(201).json(newAccount);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create account.' });
    }
});

router.delete('/accounts/:id', async (req, res) => {
    try {
        await prisma.account.delete({ where: { id: parseInt(req.params.id) } });
        res.status(204).send();
    } catch {
        res.status(404).json({ error: 'Account not found' });
    }
});

// ==========================================
// CATEGORIES
// ==========================================
router.get('/categories', async (req, res) => {
    // @ts-ignore
    const categories = await prisma.category.findMany({ where: { userId: req.userId } });
    res.json(categories);
});

router.post('/categories', async (req, res) => {
    try {
        const { name, type } = req.body;
        const newCategory = await prisma.category.create({
            data: {
                name, type,
                // @ts-ignore
                userId: req.userId
            }
        });
        res.status(201).json(newCategory);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create category.' });
    }
});

// ==========================================
// CARDS
// ==========================================
router.get('/cards', async (req, res) => {
    // @ts-ignore
    const cards = await prisma.card.findMany({ where: { userId: req.userId } });
    res.json(cards);
});

router.post('/cards', async (req, res) => {
    try {
        const { name, limit, closingDay, dueDay } = req.body;
        const newCard = await prisma.card.create({
            data: {
                name, limit, closingDay, dueDay,
                // @ts-ignore
                userId: req.userId
            }
        });
        res.status(201).json(newCard);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create card.' });
    }
});

// ==========================================
// TRANSACTIONS
// ==========================================
router.get('/transactions', async (req, res) => {
    const { status, type, category } = req.query;

    // Configute dynamic matching
    const whereClause: any = {
        // @ts-ignore
        userId: req.userId
    };
    if (status) whereClause.status = String(status);
    if (type) whereClause.type = String(type);
    if (category) whereClause.category = String(category);

    const transactions = await prisma.transaction.findMany({
        where: whereClause,
        orderBy: { date: 'desc' }
    });

    res.json(transactions);
});

router.post('/transactions', async (req, res) => {
    try {
        const data = req.body;
        // @ts-ignore
        data.userId = req.userId;
        data.date = new Date(data.date); // parse isostring

        const newTx = await prisma.transaction.create({ data });
        res.status(201).json(newTx);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create transaction.' });
    }
});

router.delete('/transactions/:id', async (req, res) => {
    try {
        await prisma.transaction.delete({ where: { id: parseInt(req.params.id) } });
        res.status(204).send();
    } catch {
        res.status(404).json({ error: 'Transaction not found' });
    }
});

// ==========================================
// GOALS
// ==========================================
router.get('/goals', async (req, res) => {
    // @ts-ignore
    const goals = await prisma.goal.findMany({ where: { userId: req.userId } });
    res.json(goals);
});

router.post('/goals', async (req, res) => {
    try {
        const data = req.body;
        // @ts-ignore
        data.userId = req.userId;
        if (data.deadline) data.deadline = new Date(data.deadline);

        const newGoal = await prisma.goal.create({ data });
        res.status(201).json(newGoal);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create goal.' });
    }
});

// ==========================================
// RECURRING BILLS
// ==========================================
router.get('/bills', async (req, res) => {
    // @ts-ignore
    const bills = await prisma.recurringBill.findMany({ where: { userId: req.userId } });
    res.json(bills);
});

router.post('/bills', async (req, res) => {
    try {
        const data = req.body;
        // @ts-ignore
        data.userId = req.userId;

        const newBill = await prisma.recurringBill.create({ data });
        res.status(201).json(newBill);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create recurring bill.' });
    }
});

export default router;
