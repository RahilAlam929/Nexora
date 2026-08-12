"use client";


import {Menu} from "lucide-react";
import {useState} from "react";
import Sidebar from "./Sidebar";


export default function MobileHeader(){


const [open,setOpen]=useState(false);


<>


<div className="
md:hidden
flex
justify-between
p-5
border-b
border-zinc-800
">


<h1 className="text-2xl font-bold">
Nexora
</h1>


<button
onClick={()=>setOpen(true)}
className="bg-zinc-900 p-3 rounded-xl"
>

<Menu/>

</button>


</div>




{
open &&
<div className="md:hidden">

<Sidebar/>

</div>
}


</>

)

}