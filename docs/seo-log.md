# SEO 施策ログ（maruji.info）

定期的に SEO 対策を重ねていくための記録。毎回、実施内容と次回候補をここに追記する。
対象キーワードの軸: 「宇都宮 宴会」「宇都宮 大型宴会」「宇都宮 忘年会/新年会」「宇都宮 お祝い（七五三・顔合わせ等）」「宇都宮 おせち」「宇都宮 法事 食事」「宇都宮 会食 個室」「宇都宮 和食」
戦略（語とページの割り当て・季節の予定・ホテルへの確認事項）は [seo-strategy.md](seo-strategy.md)

## 運用ルール

- 施策前に全ページ監査（title/description/canonical/JSON-LD/sitemap 突合）を行う。別端末の並行編集でバグが混入しやすい
- canonical は全ページ「自分自身」を指すこと（コピー元の URL が残る事故が2回発生: food.html→food_august、food_september→food_august、news_osechi→news_sake）
- **URL は拡張子なしで書く**（canonical・og:url・構造化データ・sitemap・_redirects の転送先）。Cloudflare Pages が `xxx.html` を `/xxx` へ 308 で転送するため。例: `https://maruji.info/banquet`。ページ内の相対リンク（`banquet.html`）は転送で届くのでそのままでよい
- 新ページ追加時は sitemap.xml への登録とパンくず（BreadcrumbList）を忘れない
- 画像は 1MB 超を目安に圧縮（quality 85・最大1600px）。参照側の ?v= を上げる
- Search Console の sitemap 送信・インデックス登録リクエストはユーザー側の作業

## 2026-11-11 ラウンド1

### バグ修正（検索順位に直結）
- food_september.html: title/description/canonical/OGP が food_august の複製のままだった → 9月（長月）版に修正
- news_osechi/: canonical と og:url が news_sake を指していた → 自分自身に修正（おせち商戦期の致命傷）

### 実施
- sitemap.xml に celebration 系8ページ + food_october/november の計10 URL を追加（欠落ゼロに）
- celebration 全8ページに BreadcrumbList、celebration.html に ItemList（プラン7件）の JSON-LD を追加
- news_distillery/ に Event 構造化データ（11/14 開催・8,000円・限定80名）→ リッチリザルト対象
- news 全8ページの title から「新着情報 - 」接頭辞を外しキーワードを前置、短すぎた description（23〜30字）を具体的な内容（価格・具材・引き渡し日等）で100字前後に拡充
- images/celebration_shichigosan.jpg を 1.7MB→431KB に圧縮（?v=3）

### 現状の構造化データ
- index: Hotel（geo/amenity/sameAs あり）
- banquet/bounenkai/shinnenkai/shaonkai/sotsudan: FAQPage + BreadcrumbList
- plan: BreadcrumbList + ListItem
- celebration 系: BreadcrumbList（+ハブに ItemList）
- news_distillery: Event

## 2026-12-21 ラウンド2（和食・会食・個室・法事・団体の語）

### 調査
- Google の検索候補で「宇都宮＋法事／宴会／忘年会／会食 個室／接待／和食／団体／同窓会／歓送迎会／仕出し／顔合わせ」の後ろに付く語を収集。上位の顔ぶれも確認（結果は seo-strategy.md の2章）
- 分かったこと：宴会は「人数＋個室」で探される。法事は「法要」より「法事」で探されるが、サイト内に「法事」が0回だった

### 新しいページ
- hoji.html「宇都宮の法事・法要のお食事｜完全個室・送迎あり」：選ばれる理由6つ、人数別のお部屋の表、写真（池上・泉）、料理と価格、当日までの流れ、四十九日・一周忌・三回忌の解説、よくある質問7問（FAQPage）、パンくず
- kaishoku.html「宇都宮の個室で和食の会食・接待｜東武宇都宮駅前」：理由6つ、お昼の個室ランチの表（2,500〜5,000円）、夜の会席、お顔合わせ、利用の場面、よくある質問6問（FAQPage）、パンくず
- どちらも sitemap.xml に priority 0.9 で登録。全35ページのフッターに2つのリンクを追加

### 既存ページ
- banquet.html：題名を「宇都宮の宴会場・会議室｜個室から最大180名の団体宴会まで」に。「ご人数別 宴会場の選び方」の表（着席10・30・45・50・90・150名様まで）と「幹事様へ」の箱（無料見積り・送迎・宿泊・設備）を追加。よくある質問に「20名・30名で個室の宴会」「50名・100名以上の団体宴会」を追加（表示と FAQPage の両方）。法要・会食の欄から新ページへリンク
- food.html：題名を「宇都宮の和食・会席料理｜月替わり3コース4,500円〜」に、説明文に和食・日本料理・会食・法要を入れた
- food_november.html：food.html と本文が完全に同じため、canonical を food.html に向け、sitemap から外した。**food.html が12月以降の献立に替わったら、food_november の canonical を自分に戻して sitemap に戻すこと**
- food の月別ページ4つ：og:title を各ページの題名にそろえた（すべて共通の題名になっていた）
- bento.html：題名を「宇都宮の仕出し弁当・お弁当の配達｜法事・会議・お祝いに」に。用途・価格帯・頼み方の導入文を追加し、法事のページへリンク
- index.html：ご利用シーンの「ご法要・お斎」を hoji.html へ。「個室での会食・接待」「お顔合わせ・お祝いの食事会」を追加（10項目で2列がそろう）。Hotel の構造化データから「駐車場あり」を削除（専用駐車場はない）
- celebration.html：題名が51字と長すぎたので「宇都宮のお祝いの食事会｜七五三・お宮参り・お食い初め・お顔合わせ」に短縮

### バグ修正
- contact.html：`?plan=` でプラン名を本文に自動で入れる処理が、文字列の中に改行がそのまま入った構文エラーで**まったく動いていなかった**。`\n` に直した（全プランのページからの問い合わせに影響していた）

### 技術的な修正（サイト全体）
- Cloudflare Pages は `banquet.html` → `/banquet` のように **.html 付きの URL を 308 で転送**している。ところが全ページの canonical・og:url・構造化データ・sitemap.xml が転送元の `.html` を指していた（正規の URL が転送される、という食い違った合図）。106 か所を転送先の拡張子なしの URL にそろえた
- _redirects の旧プランページの転送先も拡張子なしにして、二段の転送をなくした
- 導入スクリプト（tools/gtm_install.py）のフォーム送信後の移動先も `https://maruji.info/thanks` に

### 点検
- 全35ページ：canonical・sitemap の突合・JSON-LD の解析・インラインのスクリプトの構文（node --check）・内部リンク切れ → 問題なし
- 残りの軽い指摘：news_matsuri・news_sake の説明文が短い（25・30字）。celebration_chouju・hatsuzekku の説明文がやや長い（135字前後）

## 2027-01-02 小さな直し（別端末の1月の献立の作り直しに合わせて）

- food.html と food_january.html（別端末で1月の献立に作り直し）から、ボタン計測の部品 track.js・フッターの法事と個室会食へのリンク・拡張子なしの正規URLが外れていたので戻した
- food.html の題名をラウンド2の「宇都宮の和食・会席料理｜月替わり3コース4,500円〜」に戻し、説明文は1月の料理名を入れた形にした
- 今は food.html と food_january.html の本文が同じなので、food_january の canonical を /food に向け、sitemap から外した。11月は過去の献立になったので canonical を自分に戻し sitemap に戻した
- **毎月の決まり**: 新しい月の献立を food.html に載せたら、同じ中身の food_月.html は canonical を /food に、前の月のページは canonical を自分に戻す。新しいページを作るときは track.js とフッターの2つのリンクを必ず入れる

## 2027-01-02 GTM（GTM-W3ZZWT6Z）を全36ページに設置

- GA4 と Clarity は GTM からの配信に切り替え、直接埋め込みは外した。お問い合わせは送信後に https://maruji.info/thanks へ移る
- 新しいページには直接埋め込みの GA4・Clarity を入れない。`python tools/gtm_install.py GTM-W3ZZWT6Z` で設置する（くわしくは measurement/計測設定手順.md）

## 次回以降のレベルアップ候補（優先順）

1. **news_osechi 本文のテキスト化**: 現在ほぼ画像チラシのみでクロール対象テキストが無い。お品書き・価格・引き渡し日をチラシから正確に転記して本文に追加（恵方巻ページが良い見本）。※実在商品の内容は必ず元データから
2. **celebration 系ページに FAQPage**: 「個室はあるか」「ちゃんちゃんこ貸出」「子ども料金」など。宴会系ページで実績のある型
3. **季節イベントの Event スキーマ運用**: イベント終了後は eventStatus を外す/ページ整理。新イベント告知時に毎回 Event を付ける
4. **食事ページの統廃合検討**: food_august/september など過去月ページが増え続ける。過去月は food.html へ 301 するか「過去の献立」アーカイブ化してキーワード分散を防ぐ（2026-12 時点で food_november は canonical を food.html に向けて暫定対応）
5. **内部リンク強化**: 各プランページ下部に関連プラン相互リンク（忘年会⇔新年会⇔宴会場など）の充実度を点検
6. **PageSpeed 実測**: モバイル実測（Lighthouse）。WebP 化・フォント読み込み最適化の検討
7. **Google ビジネスプロフィール**: 投稿・写真・プラン情報の定期更新（ユーザー側作業。ローカル検索「宇都宮 宴会」に最も効く）
8. **被リンク**: 宇都宮観光系サイト・商工会議所・ぐるなび等への掲載状況確認
9. **歓送迎会のページ**（ラウンド2で追加）: 1月中に公開。需要は2〜4月。プラン内容はホテルから入手
10. **news_matsuri・news_sake の説明文を拡充**（ラウンド2の点検で検出）
11. **ページ内リンクの拡張子なし化**: 相対リンク（`banquet.html`）は毎回 308 を1回はさむ。別端末の編集と食い違わないよう、一度に全ページを直す時期を決めてから行う
