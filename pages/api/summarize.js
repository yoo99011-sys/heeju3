export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: '텍스트가 필요합니다.' });
  try {
    const apiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-5-mini',
        messages: [
          { role: 'user',
            content: `다음 소설 텍스트를 분석하여 마크다운 표 형태로 요약해줘.
|구분|내용|
|:---:|:---:|
|주요 화차 내용(요약)| |
|장소| |
|설정 및 메모| |
텍스트:
${text}` }
        ],
      }),
    });
    const data = await apiRes.json();
    const output = data.choices[0].message.content;
    const main = output.match(/\|주요 화차 내용\(요약\)\|([\s\S]*?)\|장소\|/)?.[1].trim();
    const places = output.match(/\|장소\|([\s\S]*?)\|설정 및 메모\|/)?.[1].trim();
    const notes = output.match(/\|설정 및 메모\|([\s\S]*)\|/)?.[1].trim() || '';
    res.status(200).json({ main, places, notes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '요약 실패' });
  }
}