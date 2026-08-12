"use client";

import {Menu,X} from "lucide-react";
import {useState} from "react";


export default function MobileNav(){


const [open,setOpen]=useState(false);
const [active ,setActive ]=useState('Dashboard')

return (

<>

<div className="
md:hidden
flex
justify-between
items-center
p-5
border-b
border-zinc-800
">


<h1 className="text-2xl font-bold">
Nexora
</h1>


<button
onClick={()=>setOpen(!open)}
className="
bg-zinc-900
p-3
rounded-xl
">

{
open ?
<X/>
:
<Menu/>
}

</button>


</div>





{
open && (

<div className="
md:hidden
absolute
top-20
left-0
right-0
bg-zinc-950
p-6
z-50
">


<div className="space-y-5 text-zinc-300">


<p>Dashboard</p>
<p>Explore</p>
<p>Questions</p>
<p>Community</p>
<p>Profile</p>


</div>


</div>

)

}



</>

)

}