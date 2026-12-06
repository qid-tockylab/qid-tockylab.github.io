---
lang: ja
translation_key: research
title: 研究内容
nav:
  order: 1
description: 感染、腫瘍、胸腺、炎症を通じて、個々のT細胞の応答と集団の働きを時間軸に沿って調べます。
---

# 研究内容

<nav class="contents" aria-label="研究テーマ">
  <a href="#infection-memory">感染免疫とT細胞記憶</a>
  <a href="#tumour-immunity">腫瘍免疫と免疫チェックポイント</a>
  <a href="#thymic-selection">胸腺におけるT細胞の分化と選択</a>
  <a href="#foxp3">活性化したT細胞にブレーキがかかる仕組み</a>
</nav>

{% include section.html %}

## 感染免疫とT細胞記憶
{:#infection-memory}

### SARS-CoV-2感染に応答するT細胞

感染した肺で強い炎症が起きているとき、ウイルスを認識するT細胞はどのように応答しているのでしょうか。Nr4a3-Tockyを用いた共同研究では、肺で抗原に応答しているT細胞を捉え、ウイルス特異的なT細胞の出現時期と肺炎の重症度を調べました。高齢マウスの肺では強い炎症がみられる一方、ウイルス特異的なT細胞応答の立ち上がりは遅れていました。感染組織の炎症の強さと、感染防御に関わるT細胞が応答するタイミングを、それぞれ測ることで見えてきた関係です。[Kurokawaら、PLOS Pathogens、2026年](https://doi.org/10.1371/journal.ppat.1013866)

### 感染後のT細胞記憶

初回感染で形成された記憶T細胞が再び同じ抗原に出会ったとき、その応答がどれほど速く始まり、どの程度持続するかも、私たちの研究課題です。ウイルス排除後のマウスを対象とした共同研究では、抗原の再提示を受けた記憶CD8 T細胞の応答を、Nr4a3-Tockyで解析しました。[Cintronら、Journal of Immunology 学会抄録、2026年](https://doi.org/10.1093/jimmun/vkag141.456)

### HTLV-1に感染したT細胞

ヒトT細胞白血病ウイルス1型（HTLV-1）の研究では、ウイルスに感染したT細胞自身の活性化を調べてきました。感染者の血液を用いた単一細胞解析では、成人T細胞白血病・リンパ腫（ATL）で拡大したクローンが強い活性化状態にあり、その活性化の程度に応じて免疫制御に関わる遺伝子群の発現も高まることを示しました。さらに、自己抗原に対して周期的にTCRシグナルを受けるT細胞に着目し、HTLV-1がこうした細胞の活性化機構を利用するというモデルを提唱しています。[ヒト感染細胞の解析（Tanら、2021年）](https://doi.org/10.1172/JCI150472) ／ [TCRシグナルの周期性とHTLV-1感染（小野・佐藤、2024年）](https://doi.org/10.1093/discim/kyae006)

{% include section.html %}

## 腫瘍免疫と免疫チェックポイント
{:#tumour-immunity}

腫瘍に浸潤しているT細胞のうち、実際にその場で抗原に応答しているのはどの細胞でしょうか。マウスメラノーマの研究では、通常型CD4 T細胞の中でも、抗原刺激を受けている細胞に着目することで、腫瘍の増殖抑制との相関が見えてきました。[Bozhanovaら、Journal for ImmunoTherapy of Cancer、2022年](https://doi.org/10.1136/jitc-2021-004410)

免疫チェックポイント阻害については、抗原に応答したT細胞がどの段階でPD-1やCTLA-4を発現するのか、これらの経路を阻害すると、どの細胞で応答の強さや持続が変わるのかを調べています。Nr4a3-Tockyの時間情報と単一細胞RNAシーケンスを組み合わせることで、治療に伴う遺伝子発現の変化を、TCR刺激後の応答の各段階に対応づけて解析します。[Hassanら、bioRxivプレプリント、2026年](https://doi.org/10.64898/2026.03.10.710825)

[単一細胞解析と時間軸をつなぐCanonicalTockySeq]({{ "/methods/" | relative_url }}#canonicaltockyseq)

{% include section.html %}

## 胸腺におけるT細胞の分化と選択
{:#thymic-selection}

胸腺では、発生途上のT細胞が自己抗原を認識し、選択を受けます。ある遺伝子の発現が変わったとき、それがTCR刺激直後の応答なのか、CD4・CD8系譜への分化に伴う変化なのかを知るには、刺激を受けてからの時間と細胞の発達段階を同時に捉える必要があります。

私たちは、Nr4a3-Tockyの蛍光と分化マーカーを同じ細胞で測り、自己抗原を認識した細胞がどのような経路をたどるのかを解析しています。たとえば、細胞死に関わる分子Bimの有無を比較することで、負の選択によって細胞が失われる段階を、TCR刺激後の時間軸に沿って調べました。[小野・Crompton、Development、2024年](https://doi.org/10.1242/dev.204255)

同じ応答段階にある細胞でも、CD4とCD8の発達経路にはどのような違いがあるのでしょうか。

{% include figure.html class="thymus-figure" image="/images/cd4_cd8_tocky_time.png" alt="胸腺T細胞のCD4・CD8分化スコアとTocky Timeを重ねた三次元散布図。青から赤への色の変化がTCR刺激後の応答の進行を示す。" caption="TCR刺激後の時間経過と胸腺T細胞の分化を重ねて解析した例。[Irieら、bioRxivプレプリント、2026年](https://doi.org/10.64898/2026.03.16.711988)より。" %}

{% include section.html %}

## 活性化したT細胞にブレーキがかかる仕組み
{:#foxp3}

転写因子Foxp3は、TCR刺激に応答して働く転写因子と相互作用し、活性化したT細胞の遺伝子発現を調節します。私たちは、Foxp3がT細胞応答にブレーキをかける仕組みの一つと考え、TCR刺激やサイトカインに応じてFoxp3の転写がいつ始まり、どのような条件で維持されるのかを調べています。

Foxp3-Tockyを用いると、炎症の過程で新たにFoxp3の転写を始めた細胞と、高い頻度で転写を続けている細胞を区別できます。前者が新たに加わることと、後者で転写が維持されることは、Foxp3陽性細胞の割合だけを測ると区別しにくい現象です。ヒトの重症COVID-19でも、肺のCD4 T細胞で強い活性化とFOXP3の発現低下が併存しており、活性化に対する負のフィードバックが十分に働いていない可能性が示されました。[Foxp3の転写動態（Bendingら、2018年）](https://doi.org/10.15252/embj.201899013) ／ [重症COVID-19の単一細胞解析（Kalfaogluら、2020年）](https://doi.org/10.3389/fimmu.2020.589380)

[Foxp3-Tockyの読み方]({{ "/methods/" | relative_url }}#foxp3-tocky) ／ [TockyConvNetによるCNS2の解析]({{ "/methods/" | relative_url }}#tockyconvnet)

[関連する研究業績を見る]({{ "/publications/" | relative_url }})
