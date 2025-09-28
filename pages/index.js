import { useState } from 'react';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    setSummary(null);
    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });
      const data = await res.json();
      setSummary(data);
    } catch (err) {
      console.error(err);
      alert('요약 중 오류가 발생했습니다.');
    }
    setLoading(false);
  };

  return (
    <div className='min-h-screen flex flex-col items-center p-6'>
      <h1 className='text-3xl font-bold mb-6'>소설 요약 웹앱</h1>
      <textarea
        className='w-full max-w-5xl h-96 p-4 border rounded-lg mb-4 resize-y text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400'
        placeholder='여기에 소설 텍스트를 붙여넣으세요...'
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />
      <button
        className='bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 mb-6'
        onClick={handleSummarize}
        disabled={loading}
      >
        {loading ? '요약 중...' : '요약하기'}
      </button>

      {summary && (
        <table className='w-full max-w-5xl border-collapse border border-gray-300 shadow-md'>
          <tbody>
            <tr className='border border-gray-300 bg-gray-100'>
              <th className='border border-gray-300 px-4 py-2 text-left'>주요 화차 내용(요약)</th>
              <td className='border border-gray-300 px-4 py-2'>{summary.main}</td>
            </tr>
            <tr className='border border-gray-300 bg-gray-50'>
              <th className='border border-gray-300 px-4 py-2 text-left'>장소</th>
              <td className='border border-gray-300 px-4 py-2'>{summary.places}</td>
            </tr>
            <tr className='border border-gray-300 bg-gray-100'>
              <th className='border border-gray-300 px-4 py-2 text-left'>설정 및 메모</th>
              <td className='border border-gray-300 px-4 py-2'>{summary.notes}</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}