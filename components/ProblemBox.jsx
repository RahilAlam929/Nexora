import Link from "next/link";


export default function ProblemBox(){


return (

<div className="
bg-gradient-to-br
from-zinc-900
to-black
border
border-zinc-800
rounded-3xl
p-6
mb-10
">


<h2 className="
text-2xl
font-bold
">

What problem are you solving?

</h2>


<p className="
text-zinc-400
mt-2
">

Share your problem and get opinions from community.

</p>



<Link

href="/ask"

className="
inline-block
mt-5
bg-white
text-black
px-6
py-3
rounded-xl
font-semibold
"

>

Submit Problem

</Link>



</div>


)

}