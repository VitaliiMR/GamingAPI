import gameRoutes from "./Routes/gameRoutes";
import genreRoutes from "./Routes/genreRoutes";
import developerRoutes from "./Routes/developerRoutes";
import platformRoutes from "./Routes/platformRoutes";
import relationRoutes from "./Routes/relationRoutes";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/games", gameRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/developers", developerRoutes);
app.use("/api/platforms", platformRoutes);
app.use("/api/relations", relationRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Games API!"
    });
});

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});