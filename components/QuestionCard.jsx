export default function QuestionCard({ title, text }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-600 transition">
      <div className="flex gap-3 items-center mb-5">
        <div className="w-10 h-10 rounded-full bg-zinc-700" />
        <div>
          <p className="font-medium">Founder</p>
          <p className="text-xs text-zinc-500">2 hours ago</p>
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-zinc-400 leading-7">{text}</p>
      <div className="flex gap-4 mt-6">
        <button className="bg-zinc-800 px-4 py-2 rounded-lg">👍 Helpful</button>
        <button className="bg-zinc-800 px-4 py-2 rounded-lg">💬 Reply</button>
      </div>
    </div>
  );
}
