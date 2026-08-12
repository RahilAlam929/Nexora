import mongoose from "mongoose";


const MONGO_URI = process.env.MONGO_URI;


if(!MONGO_URI){
 throw new Error("Mongo url missing");
}


let cached = global.mongo;


if(!cached){
 cached = global.mongo = {
  conn:null,
  promise:null
 };
}



export async function connectDB(){

if(cached.conn)
return cached.conn;


if(!cached.promise){

cached.promise =
mongoose.connect(MONGO_URI)
.then((db)=>db);

}


cached.conn = await cached.promise;

return cached.conn;

}