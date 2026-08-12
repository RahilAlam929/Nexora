export default function Signup(){

return (

<div className="
min-h-screen
bg-black
text-white
flex
items-center
justify-center
">


<form className="
bg-zinc-900
p-8
rounded-2xl
w-96
">


<h1 className="text-3xl font-bold">
Create Account
</h1>


<input className="input" placeholder="Name"/>

<input className="input" placeholder="Email"/>

<input className="input" placeholder="Password"/>


<button className="
bg-white
text-black
w-full
p-3
rounded-xl
">

Signup

</button>


</form>


</div>

)

}