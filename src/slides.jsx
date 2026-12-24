/* スライドのコンテンツ定義。文言を直したいときはこのファイルだけ編集すればOK。
   前回: muse-grokbot（Muse × Grok Bot 活用ガイド）の続編。 */

const ACCENTS = {
  muse: { text: 'text-muse', border: 'border-muse/40', softBg: 'bg-muse/10' },
  grok: { text: 'text-grok', border: 'border-grok/40', softBg: 'bg-grok/10' },
}

function Kicker({ accent, no, children }) {
  return (
    <p className={`kicker ${ACCENTS[accent]?.text ?? 'text-slate-400'}`}>
      <span className="mr-3 text-slate-500">{no}</span>
      {children}
    </p>
  )
}

function SlideHead({ accent, no, kicker, title, sub }) {
  return (
    <header className="stagger">
      <Kicker accent={accent} no={no}>{kicker}</Kicker>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-base text-slate-400 sm:text-lg">{sub}</p>}
    </header>
  )
}

function Card({ accent, title, icon, children }) {
  const a = ACCENTS[accent] ?? {}
  return (
    <div className={`rounded-2xl border border-line bg-panel/80 p-6 text-left shadow-xl shadow-black/30 ${accent ? `border-t-2 ${a.border}` : ''}`}>
      {icon && <div className="mb-3 text-2xl">{icon}</div>}
      <h3 className={`text-lg font-semibold text-slate-100 ${a.text ?? ''}`}>{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-slate-400">{children}</div>
    </div>
  )
}

function Chip({ accent, children }) {
  const a = ACCENTS[accent] ?? {}
  return (
    <span className={`inline-flex items-center rounded-full border border-line px-4 py-1.5 text-sm text-slate-300 ${a.softBg ?? 'bg-white/5'}`}>
      {children}
    </span>
  )
}

function Stat({ accent, value, label }) {
  const a = ACCENTS[accent] ?? {}
  return (
    <div className="rounded-2xl border border-line bg-panel/80 p-5 text-center">
      <p className={`text-3xl font-black md:text-4xl ${a.text ?? 'text-slate-100'}`}>{value}</p>
      <p className="mt-2 text-xs leading-relaxed text-slate-500 md:text-sm">{label}</p>
    </div>
  )
}

function Flow({ steps }) {
  return (
    <div className="flex flex-wrap items-stretch justify-center gap-2">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className="rounded-xl border border-line bg-panel/80 px-4 py-3 text-center text-sm font-semibold text-slate-200">{s}</div>
          {i < steps.length - 1 && <span className="text-xl text-muse">→</span>}
        </div>
      ))}
    </div>
  )
}

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-panel/80">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-line text-slate-300">
            {head.map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody className="text-slate-400">
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-line/50 last:border-0">
              {r.map((c, j) => <td key={j} className={`px-4 py-3 ${j === 0 ? 'font-semibold text-slate-200' : ''}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const S = (id, section, title, content) => ({ id, section, title, content })

export const slides = [
  S('title', 'はじめに', '「秘書ではなく運用担当」のその後', (
    <div className="stagger flex flex-col items-center text-center">
      <p className="kicker text-slate-500">Muse Operations Report</p>
      <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-50 sm:text-5xl md:text-6xl">
        「秘書ではなく<span className="bg-gradient-to-r from-muse-deep via-muse to-muse bg-clip-text text-transparent">運用担当</span>」のその後
      </h1>
      <p className="mt-6 max-w-2xl text-xl text-slate-300">Museに定期実行とダッシュボードを任せた2週間の実運用レポート</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Chip accent="muse">定期実行・監視</Chip>
        <Chip accent="grok">ダッシュボード運用</Chip>
        <Chip>メール → GitHub Issue</Chip>
        <Chip>GitHub → Zenn</Chip>
        <Chip>Chrome拡張</Chip>
      </div>
      <p className="mt-10 text-sm text-slate-400">
        発表: <a href="https://x.com/morimoli_777" target="_blank" rel="noreferrer" className="text-slate-300 underline underline-offset-4">X: @morimoli_777</a>
        <span className="mx-2 text-slate-700">/</span>非公式MuseMeetup「Meet Muse, Meet the Future」
      </p>
      <p className="mt-8 text-sm text-slate-500">
        <kbd className="rounded border border-line bg-white/5 px-2 py-0.5">←</kbd>{' '}
        <kbd className="rounded border border-line bg-white/5 px-2 py-0.5">→</kbd> で移動
        <span className="mx-2 text-slate-700">/</span>
        <kbd className="rounded border border-line bg-white/5 px-2 py-0.5">O</kbd> で一覧
      </p>
    </div>
  )),

  S('summary', 'まずこれだけ', '結論は5つ', (
    <div className="stagger">
      <SlideHead accent="muse" no="01" kicker="Summary" title="まずこれだけ" sub="2週間運用して分かったこと" />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Card accent="muse" icon="🔁" title="強みは継続運用">1回の回答より、定期実行＋記憶を持った継続運用。地味で毎週発生する仕事ほど効く。</Card>
        <Card accent="grok" icon="📊" title="成果物はダッシュボードに">チャットの文章ではなく、開いて使える形で残す。「前回から何が変わったか」から始められる。</Card>
        <Card icon="🛑" title="止まる場所を先に決める">送信・申込・支払い・削除は必ず事前承認。任せる範囲と止まる場所の設計が前提。</Card>
        <Card icon="🔗" title="入口と出口を連携でつなぐ">メール→Issue、GitHub→Zenn、Chrome拡張。単発作業が「流れ」になると任せられる範囲が広がる。</Card>
      </div>
      <p className="mt-6 rounded-2xl border border-muse/40 bg-muse/10 p-5 text-center text-slate-200">
        失敗も運用の一部として記録する。未確認は未確認と書く。
      </p>
    </div>
  )),

  S('overview', '全体像', '運用の全体像', (
    <div className="stagger">
      <SlideHead accent="muse" no="02" kicker="Overview" title="運用の全体像" sub="入口 → 判断 → 成果物 → 承認、の流れで設計する" />
      <div className="mt-10"><Flow steps={['📥 入口\nメール / X / Web', '🧠 Muse\n整理・監視・下書き', '📊 成果物\nダッシュボード / Issue / 記事', '✋ 承認\n送信・申込・公開は人間']} /></div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card accent="muse" title="自動で回すもの">監視の定期実行、ダッシュボード更新、集計、棚卸しの提案。</Card>
        <Card accent="grok" title="対話でやるもの">ログイン済み画面の確認（Chrome拡張）、調査の深掘り、申込の下書き。</Card>
        <Card title="人間がやるもの">最終送信、支払い、削除、公開の判断。取り消しにくい操作すべて。</Card>
      </div>
    </div>
  )),

  S('migration', '変化', 'Grok Botから全部移行した', (
    <div className="stagger">
      <SlideHead accent="grok" no="03" kicker="Migration" title="Grok Botのダッシュボードを全部Museへ" sub="12月20日に「Grok Botはもう使わない」と決定" />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Card title="移行したもの" icon="📦">日経トレード／AIニュース／国際情勢／マクロ経済など、定期更新型のダッシュボード群。</Card>
        <Card accent="muse" title="移行のやり方" icon="🛠️">画面のコピーではなく、定期更新（cron）と前回分アーカイブを付け直す。</Card>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat accent="muse" value="31件" label="スペース規模" />
        <Stat value="175件" label="イベント管理" />
        <Stat accent="grok" value="37制度" label="顧問先向け補助金の週次確認" />
        <Stat value="247件" label="GitHub棚卸し（削除は未実行）" />
      </div>
      <p className="mt-6 text-center text-slate-300">ダッシュボードの価値は見た目より、<b className="text-slate-50">更新が止まらないこと</b>と<b className="text-slate-50">過去と比較できること</b>。</p>
    </div>
  )),

  S('watch', '活用例', '監視は通知条件を絞る', (
    <div className="stagger">
      <SlideHead accent="muse" no="04" kicker="Monitoring" title="監視の定期実行を任せる" sub="人がやると面倒で、見逃すと困る確認を任せる" />
      <div className="mt-8">
        <Table head={['監視対象', '間隔', '通知の条件']} rows={[
          ['Codexリセット予告', '30分ごと', '新しい予告／実施の遷移のときだけ'],
          ['JAL・ANA・新幹線セール', '1時間ごと', '裏取りできた変化だけ'],
          ['個人事業主向け補助金', '週2回', '自分の条件に合う新規公募だけ'],
          ['イベント・ハッカソン', '6時間ごと等', '対象になる新規掲載だけ'],
          ['顧問先向け補助金37制度', '週1回', '公式情報に変化があった週だけ'],
        ]} />
      </div>
      <p className="mt-6 rounded-2xl border border-line bg-panel/80 p-5 text-slate-300">
        肝は<b className="text-slate-50">通知条件を絞る</b>こと。確率変動や終了済みセールの再報道では知らせない。
        頻度もコストなので、補助金監視は週2回に削減した。
      </p>
    </div>
  )),

  S('dashboards', '活用例', '調べものは使える形で残す', (
    <div className="stagger">
      <SlideHead accent="grok" no="05" kicker="Artifacts" title="調べものは「使える形」で残す" sub="チャットで終わらせず、次も使える状態にする" />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat accent="muse" value="145件" label="IT学習サイト（比較・CSVまで）" />
        <Stat value="247件" label="GitHub棚卸し提案" />
        <Stat accent="grok" value="51件" label="店舗Instagram投稿台帳" />
        <Stat value="26種" label="カメラ撮影パターン" />
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card accent="muse" title="ルール: データ保持" icon="💾">改修しても既存データと件数を保持し、前後で件数を確認する。</Card>
        <Card title="ルール: 結論先行" icon="📌">冒頭に「まずこれだけ」。専門用語は平易に、詳細は後段・折りたたみへ。</Card>
      </div>
      <p className="mt-6 text-center text-slate-400">件数だけ増えて状態が分からなくなったら、それは運用ではなく在庫。</p>
    </div>
  )),

  S('limits', '活用例', 'AIの利用枠そのものを管理する', (
    <div className="stagger">
      <SlideHead accent="muse" no="06" kicker="Usage Limits" title="他のAIの利用枠も管理する" sub="Claude / ChatGPT・Codex の5時間枠・週次枠・リセット権" />
      <div className="mt-10"><Flow steps={['Chrome拡張で残量確認', 'ダッシュボードへ反映', '使うタイミングを提案', '実行は人間が承認']} /></div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card accent="muse" title="線引き" icon="✋">リセットの実行自体は本人の確認なしにしない。確認・整理・提案までが担当。</Card>
        <Card title="正直な表示" icon="🏷️">自動取得できない残高は「手動更新」と明記。自動で取れているように見せない。</Card>
      </div>
    </div>
  )),

  S('apply', '活用例', '申込・手続きの補助', (
    <div className="stagger">
      <SlideHead accent="grok" no="07" kicker="Application" title="申込・手続きの補助" sub="今回のMeetup申込そのものも手伝ってもらった" />
      <div className="mt-10"><Flow steps={['X投稿リンクを渡す', '申込先・条件を確認', '自己紹介を下書き', '本人が承認', 'Luma＋Muse Mail送信']} /></div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card accent="grok" title="記憶が効く" icon="🧠">前回LTの記事・スライドを正確に思い出して、自己紹介に組み込む。</Card>
        <Card title="最終確認は人間" icon="🔍">実績の誇張や先取りが混ざっていないか、送信前に必ず目を通す。</Card>
      </div>
    </div>
  )),

  S('mail-issue', '連携', 'メール → GitHub Issue', (
    <div className="stagger">
      <SlideHead accent="muse" no="08" kicker="Mail to Issue" title="メールで来た依頼をIssueに変換する" sub="人間向けの文章を、開発の入口に変える" />
      <div className="mt-10"><Flow steps={['📧 修正依頼メール', '要点・確認事項を抽出', 'Issue下書き', '承認して作成', '🤖 コーディングエージェントへ']} /></div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card accent="muse" title="抽出するもの">対象機能、現状の問題、期待する状態、完了条件。</Card>
        <Card title="勝手に決めない">曖昧な部分は「確認事項」として切り分ける。</Card>
        <Card accent="grok" title="逆向きも">対応後はIssueの結果から返信文を下書き。送信は承認後。</Card>
      </div>
      <p className="mt-6 rounded-2xl border border-line bg-panel/80 p-5 text-slate-300">
        注意: メール原文をそのままIssueに貼らない。個人情報や社外秘の数字を除き、要点だけを抽出する。
      </p>
    </div>
  )),

  S('zenn', '連携', 'GitHub → Zenn 記事連携', (
    <div className="stagger">
      <SlideHead accent="grok" no="09" kicker="GitHub to Zenn" title="記事はGitHubからZennへ同期" sub="この発表の記事自体がその運用で作られている" />
      <div className="mt-10"><Flow steps={['published: false でpush', 'Zenn下書き同期を確認', '内容レビュー', 'published: true でpush', '公開']} /></div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card accent="grok" title="Git管理の利点" icon="🌿">修正履歴が残る。AIが下書き、人間がレビュー、という開発と同じ流れ。</Card>
        <Card title="運用ルール" icon="📏">顧客名・個人メール・残高は書かない。未確認は未確認と明記。</Card>
      </div>
    </div>
  )),

  S('zenn-limit', '連携', '連携上限2件の落とし穴', (
    <div className="stagger">
      <SlideHead accent="muse" no="10" kicker="Pitfall" title="落とし穴: 連携は最大2リポジトリまで" sub="3件目を追加したら、Zennが連携を認識しなくなった" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <Card title="① 発生" icon="💥">既存2件＋新規1件＝3件をGitHub側で選択。Zenn側は未連携画面に。</Card>
        <Card accent="muse" title="② 対処" icon="🧩">既存記事を同じslugのまま1リポジトリへ集約。公開済み記事は維持。</Card>
        <Card accent="grok" title="③ 結果" icon="✅">連携は1件だけに絞って再連携、手動デプロイで同期確認。運用がシンプルに。</Card>
      </div>
      <p className="mt-6 text-center text-slate-300">連携の上限・仕様は「つないでから気づく」ことが多い。出典は最後のスライドに。</p>
    </div>
  )),

  S('chrome', '連携', 'Chrome拡張はログイン済みの目', (
    <div className="stagger">
      <SlideHead accent="grok" no="11" kicker="Chrome Extension" title="Chrome拡張 = ログイン済みの目" sub="自分のログイン済みChromeの状態から確認する" />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Card accent="grok" title="使いどころ" icon="👀">
          Xの投稿・検索、AIサービスの利用枠、請求・申込ページ、連携権限でできない操作（リポジトリ作成など）。
        </Card>
        <Card title="利点" icon="🔐">認証情報を渡す経路を増やさない。普段見ている画面そのものを読めるので前提のずれがない。</Card>
      </div>
      <p className="mt-6 rounded-2xl border border-muse/40 bg-muse/10 p-5 text-slate-200">
        ⚠️ ただし定期実行の環境からはChrome拡張に接続できない。無人の定期更新には使えない。
      </p>
    </div>
  )),

  S('boundary', '設計', '対話中と定期実行は違う', (
    <div className="stagger">
      <SlideHead accent="muse" no="12" kicker="Boundary" title="「対話中はできる」と「定期実行でできる」は違う" sub="この2週間の大きな学び" />
      <div className="mt-8">
        <Table head={['', '対話中', '定期実行']} rows={[
          ['Chrome拡張（ログイン済み画面）', '✅ 使える', '❌ 接続できない'],
          ['Xの情報収集', '✅ 拡張経由で可能', '❌ 403になる'],
          ['連携（コネクタ）', '✅ 使える', '⚠️ 一部は定期実行で使えない'],
          ['公開情報の監視', '✅', '✅ 主戦場'],
        ]} />
      </div>
      <p className="mt-6 text-center text-slate-300">定期実行で必要な情報は、公開情報か連携で取れるものに限定する。</p>
    </div>
  )),

  S('failures', '失敗と限界', '失敗台帳', (
    <div className="stagger">
      <SlideHead accent="grok" no="13" kicker="Failures" title="失敗と限界も正直に" sub="うまくいかなかったことも同じくらい重要" />
      <div className="mt-8">
        <Table head={['失敗', '原因', '対処']} rows={[
          ['定期更新でXが403', '定期実行ではChrome拡張に接続不可', '定期更新ではXを試さない運用に'],
          ['宿泊価格の週次更新停止', '連携が定期実行で使えない', '「未更新」と明記、依頼時のみ取得'],
          ['リセット通知が漏れた', '同じIDのまま状態遷移を検知できず', '状態の遷移でも検知するよう修正'],
          ['Zenn連携が認識されない', '連携上限は最大2リポジトリ', '記事を1リポジトリへ集約'],
          ['特典クレジットが受け取れない', '一覧掲載 ≠ 受け取れる', '請求先で確認して台帳化'],
        ]} />
      </div>
    </div>
  )),

  S('rules', '運用ルール', '固まってきた5つのルール', (
    <div className="stagger">
      <SlideHead accent="muse" no="14" kicker="Rules" title="運用ルールまとめ" sub="この5つを守れば、監視・集計・下書き・整理はかなり任せられる" />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Card accent="muse" icon="📌" title="1. 結論先行">成果物も報告も冒頭に「まずこれだけ」。</Card>
        <Card icon="💾" title="2. データ保持">改修しても既存データと件数を保持し、前後で確認。</Card>
        <Card accent="grok" icon="🏷️" title="3. 未確認の明記">確認できていないことは、できていないと書く。</Card>
        <Card icon="🧊" title="4. 止める決定の尊重">「止めて」「pending」は凍結。勝手に再開しない。</Card>
      </div>
      <p className="mt-6 rounded-2xl border border-muse/40 bg-muse/10 p-5 text-center text-slate-200">
        ✋ 5. 承認の線引き — 送信・申込・支払い・削除は、事前に内容を見せて承認を取る。
      </p>
    </div>
  )),

  S('closing', 'まとめ', '賢さより仕組み', (
    <div className="stagger flex flex-col items-center text-center">
      <p className="kicker text-muse">Closing</p>
      <h2 className="mt-6 text-4xl font-black leading-tight text-slate-50 md:text-5xl">
        運用担当に必要なのは<br />賢さより<span className="bg-gradient-to-r from-muse-deep via-muse to-muse bg-clip-text text-transparent">仕組み</span>
      </h2>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Chip accent="muse">定期実行で更新が止まらない</Chip>
        <Chip accent="grok">通知条件を絞る</Chip>
        <Chip>失敗と未確認を記録する</Chip>
        <Chip>取り消しにくい操作の前で止まる</Chip>
      </div>
      <p className="mt-10 max-w-2xl text-lg text-slate-300">
        任せる範囲と止まる場所を、人間がどれだけ具体的に決められるか。
        次は承認の線引きを保ちながら、定期実行の範囲をどこまで広げられるかを試します。
      </p>
      <p className="mt-8 text-slate-400">ありがとうございました</p>
    </div>
  )),

  S('sources', '出典', '出典・参考リンク', (
    <div className="stagger">
      <SlideHead accent="muse" no="15" kicker="Sources" title="出典・参考リンク" sub="仕様は一次情報、実運用の数字・経緯は筆者の実測" />
      <div className="mt-8 grid gap-4 md:grid-cols-2 text-sm">
        <Card title="前回LT・記事">
          <ul className="space-y-2">
            <li><a className="text-muse underline underline-offset-4" href="https://zenn.dev/mmmot/articles/83a7275e9e2de8" target="_blank" rel="noreferrer">Muse×Grok Bot 活用ガイド（Zenn）</a></li>
            <li><a className="text-muse underline underline-offset-4" href="https://mori-tt.github.io/muse-grokbot/" target="_blank" rel="noreferrer">前回スライド（GitHub Pages）</a></li>
            <li><a className="text-muse underline underline-offset-4" href="https://github.com/mori-tt/muse-grokbot" target="_blank" rel="noreferrer">mori-tt/muse-grokbot</a></li>
          </ul>
        </Card>
        <Card title="Zenn公式">
          <ul className="space-y-2">
            <li><a className="text-grok underline underline-offset-4" href="https://zenn.dev/zenn/articles/markdown-guide" target="_blank" rel="noreferrer">ZennのMarkdown記法一覧</a></li>
            <li><a className="text-grok underline underline-offset-4" href="https://info.zenn.dev/2021-04-01" target="_blank" rel="noreferrer">GitHubリポジトリを2つまで連携可能に</a></li>
          </ul>
        </Card>
        <Card title="Meta公式">
          <ul className="space-y-2">
            <li><a className="text-muse underline underline-offset-4" href="https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent-launches-in-japan/" target="_blank" rel="noreferrer">Museを日本で提供開始（Meta）</a></li>
            <li><a className="text-muse underline underline-offset-4" href="https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/" target="_blank" rel="noreferrer">Introducing Muse（Meta）</a></li>
          </ul>
        </Card>
        <Card title="本資料">
          <ul className="space-y-2">
            <li>記事原稿: mori-tt/muse-articles（Private、GitHub→Zenn同期）</li>
            <li>数字（31件・175件・37制度など）は2026年12月24日時点の筆者の実運用</li>
          </ul>
        </Card>
      </div>
    </div>
  )),
]
