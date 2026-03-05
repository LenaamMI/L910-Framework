const TheaterFramework = require('./framework');
const fs = require('fs');
const app = new TheaterFramework();
const PORT = 3000;

app.use((req, res, next) => {
    let body = "";
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
        if (body) {
            try { req.body = JSON.parse(body); } catch(e) { req.body = {}; }
        }
        next();
    });
});

const readDB = (file) => JSON.parse(fs.readFileSync(file, 'utf-8'));
const writeDB = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

app.get('/plays', (req, res) => {
    const data = readDB('./plays.json');
    res.status(200).json(data.plays);
});

app.post('/plays', (req, res) => {
    const data = readDB('./plays.json');
    const newPlay = { id: Date.now().toString(), ...req.body };
    data.plays.push(newPlay);
    writeDB('./plays.json', data);
    res.status(201).json(newPlay);
});

app.get('/actors', (req, res) => {
    const data = readDB('./actors.json');
    res.status(200).json(data.actors);
});

app.listen(PORT, () => console.log(`Театральный сервер на порту ${PORT}`));
app.get('/plays/find', (req, res) => {
    const data = readDB('./plays.json');
    const play = data.plays.find(p => p.id === req.query.id); 
    
    if (play) {
        res.status(200).json(play);
    } else {
        res.status(404).json({ error: "Спектакль не найден" });
    }
});

app.delete('/plays/delete', (req, res) => {
    let data = readDB('./plays.json');
    const idToDelete = req.query.id;
    
    const originalLength = data.plays.length;
    data.plays = data.plays.filter(p => p.id !== idToDelete);
    
    if (data.plays.length < originalLength) {
        writeDB('./plays.json', data);
        res.status(200).json({ message: "Удалено успешно" });
    } else {
        res.status(404).json({ error: "Нечего удалять" });
    }
});
app.put('/plays/update', (req, res) => {
    let data = readDB('./plays.json');
    const id = req.query.id;
    const index = data.plays.findIndex(p => p.id === id);
    
    if (index !== -1) {
        data.plays[index] = { id, ...req.body };
        writeDB('./plays.json', data);
        res.status(200).json(data.plays[index]);
    } else {
        res.status(404).json({ error: "Не найдено" });
    }
});