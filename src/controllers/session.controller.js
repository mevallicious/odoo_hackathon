import sessionModel from "../models/session.model.js";

export async function openSession(req, res) {
    try {
        const { openingBalance } = req.body;
        const userId = req.user.id; 

        // 1. Check if the user already has an active session
        const activeSession = await sessionModel.findOne({ 
            user: userId, 
            status: "Opened" 
        });

        if (activeSession) {
            return res.status(400).json({ 
                message: "You already have an active session. Close it before opening a new one." 
            });
        }

        // 2. Create the new session
        const newSession = await sessionModel.create({
            user: userId,
            openingBalance: openingBalance || 0,
            status: "Opened"
        });

        res.status(201).json({ 
            message: "Session opened successfully", 
            session: newSession 
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function getCurrentSession(req, res) {
    try {
        const userId = req.user.id;
        const session = await sessionModel.findOne({ user: userId, status: "Opened" });
        
        if (!session) {
            return res.status(404).json({ message: "No active session found" });
        }

        res.status(200).json(session);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function closeSession(req, res) {
    try {
        const { id:sessionId } = req.params;
        const { realClosingBalance } = req.body;

        const session = await sessionModel.findById(sessionId);
        if (!session || session.status === "Closed") {
            return res.status(400).json({ message: "Invalid or already closed session" });
        }

        // 1. Calculate the Theoretical Balance
        // Logic: Start Cash + Total Sales recorded during this session
        const theoretical = session.openingBalance + session.totalSales;

        // 2. Calculate the Difference
        const diff = realClosingBalance - theoretical;

        // 3. Update and Close
        session.realClosingBalance = realClosingBalance;
        session.theoreticalClosingBalance = theoretical;
        session.difference = diff;
        session.status = "Closed";
        session.closedAt = Date.now();

        await session.save();

        res.status(200).json({ 
            message: "Session closed and validated", 
            summary: {
                expected: theoretical,
                actual: realClosingBalance,
                difference: diff
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}