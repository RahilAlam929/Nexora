import {connectDB} from "@/lib/mongodb";
import Question from "@/models/Question";


export async function GET(){


await connectDB();


const data =
await Question.find()
.sort({createdAt:-1});


return Response.json(data);


}



export async function POST(req){


await connectDB();


const body=await req.json();


const q =
await Question.create(body);


return Response.json(q);


}