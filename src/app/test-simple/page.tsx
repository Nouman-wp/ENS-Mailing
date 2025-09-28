export default function TestSimple() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-4">Test Page</h1>
      <p className="text-lg mb-4">This is a simple test page to check if the basic styling works.</p>
      <div className="bg-blue-600 p-4 rounded-lg">
        <p>This is a blue box to test colors.</p>
      </div>
      <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
        Test Button
      </button>
    </div>
  )
}
