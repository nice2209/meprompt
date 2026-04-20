const STEPS = [
  { num: '01', head: 'Write', body: '시스템/유저 프롬프트를 분리하고 버전으로 저장합니다.' },
  { num: '02', head: 'Test',  body: '여러 입력값으로 한 번에 실행합니다.' },
  { num: '03', head: 'Compare', body: '버전 간 결과 차이를 나란히 확인합니다.' },
  { num: '04', head: 'Improve', body: '점수와 피드백으로 다음 버전을 만듭니다.' },
]

export function Manifesto() {
  return (
    <section className="max-w-[1440px] mx-auto px-8 py-24 border-t border-border">
      <p className="font-mono text-eyebrow uppercase text-muted-foreground">the loop</p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        {STEPS.map(s => (
          <div key={s.num}>
            <p className="font-mono text-display leading-none">{s.num}</p>
            <h3 className="text-h2 mt-4">{s.head}</h3>
            <p className="text-muted-foreground mt-3">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
