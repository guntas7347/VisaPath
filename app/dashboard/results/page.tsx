"use client";

const testHistory = [
  {
    id: "MOCK004",
    date: "2024-07-15",
    overall: "7.5",
    listening: "8.5",
    reading: "8.0",
    writing: "7.0",
    speaking: "7.5",
  },
  {
    id: "MOCK003",
    date: "2024-06-30",
    overall: "7.0",
    listening: "7.5",
    reading: "7.0",
    writing: "6.5",
    speaking: "7.0",
  },
  {
    id: "MOCK002",
    date: "2024-06-15",
    overall: "7.0",
    listening: "7.0",
    reading: "7.5",
    writing: "6.5",
    speaking: "7.0",
  },
  {
    id: "MOCK001",
    date: "2024-05-30",
    overall: "6.5",
    listening: "6.5",
    reading: "7.0",
    writing: "6.0",
    speaking: "6.5",
  },
];

const latestScores = [
  { section: "Listening", score: 8.5 },
  { section: "Reading", score: 8.0 },
  { section: "Writing", score: 7.0 },
  { section: "Speaking", score: 7.5 },
];

export default function ResultsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">My IELTS Results</h1>
        <p className="text-gray-500">
          Track your mock test performance over time.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-1">
          Latest Mock Test: Overall 7.5
        </h2>
        <p className="text-sm text-gray-500 mb-6">Test Date: 15th July 2024</p>
        <div className="space-y-4">
          {latestScores.map((item) => (
            <div key={item.section}>
              <div className="flex justify-between mb-1 text-sm font-medium">
                <span>{item.section}</span>
                <span>{item.score} / 9.0</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${(item.score / 9.0) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow max-w-screen">
        <div className="p-6">
          <h2 className="text-xl font-bold">Test History</h2>
          <p className="text-sm text-gray-500">
            Your past mock test performance.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 font-semibold">Test ID</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold text-right">Overall</th>
                <th className="p-4 font-semibold text-right">Listening</th>
                <th className="p-4 font-semibold text-right">Reading</th>
                <th className="p-4 font-semibold text-right">Writing</th>
                <th className="p-4 font-semibold text-right">Speaking</th>
              </tr>
            </thead>
            <tbody>
              {testHistory.map((test, index) => (
                <tr key={test.id} className="border-b last:border-0">
                  <td className="p-4 font-medium">{test.id}</td>
                  <td className="p-4">{test.date}</td>
                  <td className="p-4 text-right font-bold text-blue-600">
                    {test.overall}
                  </td>
                  <td className="p-4 text-right">{test.listening}</td>
                  <td className="p-4 text-right">{test.reading}</td>
                  <td className="p-4 text-right">{test.writing}</td>
                  <td className="p-4 text-right">{test.speaking}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
