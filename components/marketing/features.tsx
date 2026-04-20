const FEATURES = [
  { t: 'Version history', d: '모든 수정이 새 버전으로 보존됩니다.' },
  { t: 'Test cases', d: '동일 프롬프트를 여러 입력값으로 검증.' },
  { t: 'Diff viewer', d: '버전 간 결과 차이를 텍스트 레벨로.' },
  { t: 'Scoring', d: '정확성·포맷·유용성 3축과 코멘트.' },
  { t: 'Mock provider', d: 'API 키 없이도 결정적 응답으로 개발 가능.' },
  { t: 'Swap provider', d: '환경변수 하나로 OpenAI/Anthropic 교체.' },
]
export function Features() {
  return (
    <section className="max-w-[1440px] mx-auto px-8 py-24 border-t border-border">
      <p className="font-mono text-eyebrow uppercase text-muted-foreground">features</p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map((f, i) => (
          <div key={f.t} className="border border-border rounded-lg p-6">
            <p className="font-mono text-caption text-muted-foreground">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="text-h3 mt-3">{f.t}</h3>
            <p className="text-muted-foreground mt-2">{f.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
