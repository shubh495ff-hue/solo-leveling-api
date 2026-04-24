const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const mongoURI = "mongodb+srv://hunter_admin:xiaomix7pro@cluster0.docuunj.mongodb.net/SoloLeveling?retryWrites=true&w=majority";

mongoose.connect(mongoURI)
    .then(() => console.log("DATABASE_CONNECTED"))
    .catch(err => console.log("DATABASE_ERROR:", err));

const hunterSchema = new mongoose.Schema({
    name: String,
    level: { type: Number, default: 1 },
    rank: { type: String, default: "E-Rank" },
    grindCount: { type: Number, default: 0 }
});
const Hunter = mongoose.model('Hunter', hunterSchema);

app.get('/', (req, res) => {
    res.send("SYSTEM_ONLINE");
});

app.post('/login', async (req, res) => {
    try {
        const { name } = req.body;
        let hunter = await Hunter.findOne({ name });
        if (!hunter) {
            hunter = new Hunter({ name });
            await hunter.save();
        }
        res.json(hunter);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/update', async (req, res) => {
    try {
        const { name, level, rank, grindCount } = req.body;
        await Hunter.findOneAndUpdate({ name }, { level, rank, grindCount });
        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

module.exports = app;
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`PORT_${PORT}_ACTIVE`));

