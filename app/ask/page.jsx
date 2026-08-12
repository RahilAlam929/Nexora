"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function AskPage() {


const router = useRouter();


const [form,setForm] = useState({

name:"",
email:"",
title:"",
description:""

});


const [loading,setLoading] = useState(false);
const [message,setMessage] = useState("");



function handleChange(e){

setForm({
...form,
[e.target.name]:e.target.value
});

}




async function submitQuestion(e){

e.preventDefault();


setLoading(true);
setMessage("");



try{


const res = await fetch("/api/questions",{

method:"POST",

headers:{
"Content-Type":"application/json"
},


body:JSON.stringify(form)


});



if(res.ok){


setMessage("Your problem has been submitted 🚀");


setForm({

name:"",
email:"",
title:"",
description:""

});


setTimeout(()=>{

router.push("/");

},1500);



}else{

setMessage("Something went wrong");

}



}

catch(err){

setMessage("Server error");

}


setLoading(false);


}




return (


<div className="
min-h-screen
bg-black
text-white
flex
items-center
justify-center
p-5
">



<form

onSubmit={submitQuestion}

className="
w-full
max-w-xl
bg-zinc-900
border
border-zinc-800
rounded-3xl
p-6
md:p-10
"



>


<h1 className="
text-3xl
md:text-4xl
font-bold
mb-3
">

Share your problem

</h1>



<p className="
text-zinc-400
mb-8
">

People with experience will help you improve.

</p>





<input

required

name="name"

value={form.name}

onChange={handleChange}

placeholder="Your name"

className="
w-full
bg-black
border
border-zinc-700
rounded-xl
p-4
mb-4
outline-none
"

/>





<input

required

type="email"

name="email"

value={form.email}

onChange={handleChange}

placeholder="Your email"

className="
w-full
bg-black
border
border-zinc-700
rounded-xl
p-4
mb-4
outline-none
"

/>






<input

required

name="title"

value={form.title}

onChange={handleChange}

placeholder="Problem title"

className="
w-full
bg-black
border
border-zinc-700
rounded-xl
p-4
mb-4
outline-none
"

/>






<textarea


required

name="description"

value={form.description}

onChange={handleChange}

placeholder="Explain your problem..."

className="
w-full
h-40
bg-black
border
border-zinc-700
rounded-xl
p-4
mb-5
outline-none
resize-none
"

/>







<button

disabled={loading}

className="
w-full
bg-white
text-black
rounded-xl
p-4
font-bold
hover:scale-[1.02]
transition
"


>


{
loading
?
"Submitting..."
:
"Submit Problem"
}


</button>




{
message &&

<p className="
text-center
mt-5
text-green-400
">

{message}

</p>

}



</form>



</div>


)

}

