import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import QuestionCard from "@/components/QuestionCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="p-8">
          <div className="grid md:grid-cols-3 gap-5 mb-10">
            <div className="box">
              <h3>Ideas</h3>
              <p>240</p>
            </div>
            <div className="box">
              <h3>Reviews</h3>
              <p>850</p>
            </div>
            <div className="box">
              <h3>Members</h3>
              <p>1200</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-6">Trending Discussions</h2>
          <div className="grid gap-6">
            <QuestionCard
              title="How to validate my startup idea?"
              text="I want to launch a product but need real feedback from experienced people."
            />
            <QuestionCard
              title="Best way to get first users?"
              text="Looking for practical experience from founders."
            />
            <QuestionCard
              title="How can I improve my product?"
              text="Users are leaving after signup."
            />
          </div>
        </main>
      </div>
    </div>
  );
}
