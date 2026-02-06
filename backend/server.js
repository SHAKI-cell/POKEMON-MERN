
const express=require('express');
// cors  middelware -> cross Origin  resource sharing middleware
// cors
const cors=require('cors');
const dotenv=require('dotenv');
const connectDB = require("./config/db");
const Pokemon=require('./models/Pokemon');
const pokemonRoutes=require("./routes/pokemonRoutes")
dotenv.config();
const app=express();
// middleware
// database connection
connectDB()
app.use(express.json());
app.use(cors()); // for making
app.get('/',(req,res) =>{
    res.json({message:'Hello from Backend'});
});
const PORT = process.env.PORT || 5000;
app.post('/api',async(req,res)=>{
    try{
     const pokemon=await Pokemon.create(req.body);
     res.status(201).json(pokemon);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});
// routes
app.use('/api/pokemon',pokemonRoutes);
app.listen(process.env.PORT, () => {
  console.log('server is running on port ' + process.env.PORT);
});
