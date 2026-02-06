// state MongoDB is schemaless we have  to make a blueprint of the database which is scema
// schema gives the structure to DB
// In mongoDB, we store data as JSON(BSON) document ->{"Key":"Value"}

const mongoose=require('mongoose');
const pokemonSchema=new mongoose.Schema({
    name: {type:String,required:true},
    image:{
        type:String,
        required:true,
    },
});
// finilizing our schema
module.exports=mongoose.model("Pokemon",pokemonSchema);
