import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req,res) => {
    res.send("<h1>Hola, Mundo!</h1>");
});

const usuarios = [
    {id:1, nombre:"Juan"},
    {id:2, nombre:"Ana"},
];

app.get("/usuarios", (req,res) => {
    res.json(usuarios);
});

app.get("/usuarios/:id", (req,res) => {
    const usuarioId = parseInt(req.params.id);

    const usuario = usuarios.find((u) => u.id === usuarioId);

    console.log(usuario);

    if(!usuario){
        return res.status(404).json({error: "Usuario no encontrado"});
    }

    res.json(usuario);
});

// POST crear un nuevo usuario
app.post("/usuarios", (req, res) => {
  console.log({ body: req.body });
  const nuevoUsuario = {
    id: usuarios.length + 1,
    ...req.body,
  };

  usuarios.push(nuevoUsuario);
  res.json(nuevoUsuario);
});


app.put("/usuarios/:id", (req,res) =>{
    const usuarioId = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex((user) => user.id === usuarioId);

    

    if(usuarioIndex === -1){
        return res.status(404).json({error: "usuario no encontrado"});
    };

    usuarios[usuarioIndex] = {
        ...usuarios[usuarioIndex],
        ...req.body,
    };

    res.json(usuarios[usuarioIndex]);
});


app.delete("/usuarios/:id", (req,res) => {
    const usuarioId = parseInt(req.params.id);

    const usuarioIndex = usuarios.findIndex((user) => user.id === usuarioId);

     if(usuarioIndex === -1){
        return res.status(404).json({error: "usuario no encontrado"});
    };

    usuarios.splice(usuarioIndex, 1);

    res.status(204).end();
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`servidor escuchando en: http://localhost:${PORT}`);
});
