---
lang: ja
translation_key: methods
title: Tocky・解析手法
nav:
  order: 2
description: Nr4a3-Tockyの原理、Timer AngleとTimer Intensityの読み方、実験と計算をつなぐ五つの解析ツールを紹介します。
---

# Tocky・解析手法

## T細胞受容体シグナルの時間動態を測る
{:#reporter}

Nr4a3-Tockyの出発点は、遺伝子発現データの解析でした。正準対応分析（CCA）を用いて胸腺と末梢のT細胞を比較したところ、どちらでもTCR刺激を受けた細胞と強く相関する遺伝子として、Nr4a3が浮かび上がりました。そこで、Nr4a3の転写に伴って蛍光タイマータンパク質が作られるレポーターを開発しました。

Nr4a3を見いだしたように、データの解析から次の実験で何を測るかが決まることがあります。逆に、蛍光タイマーのように新しい測定法を作ると、そのデータから生物学的な意味を読み取るための解析法も必要になります。当分野では、この両方に取り組んでいます。

### 蛍光の色と強さから何を読み取るのか

蛍光タイマーは、作られた直後は青く光り、成熟すると赤く光ります。転写が続く細胞では、赤が蓄積する一方で新しい青が加わります。転写が止まると赤が残り、再び転写が誘導されると、その赤に新しい青が重なります。したがって、同じ時点で採取した細胞でも、青と赤のバランス（Timer Angle）から、転写開始後の応答の順序や、転写が繰り返される頻度の違いを読み取れます。さらに、同じTimer Angleにある細胞の蛍光強度（Timer Intensity）を比べると、応答の段階をそろえて転写応答の大きさを評価できます。

[最初のTocky論文（Bendingら、2018年）](https://doi.org/10.1083/jcb.201711048) ／ [時間と頻度をどう読み取るか（小野、2024年）](https://doi.org/10.2142/biophysico.bppb-v21.s010)

### Foxp3-Tockyで測る転写応答
{:#foxp3-tocky}

Foxp3-Tockyでは、Foxp3の転写に伴ってタイマーが作られます。新たに転写を始めた細胞と、高い頻度で転写を維持する細胞を見分け、その違いを炎症の経過と対応づけます。[Foxp3とT細胞の活性化]({{ "/research/" | relative_url }}#foxp3)

{% include section.html %}

## 実験と計算をつなぐ解析手法
{:#software}

<nav class="tool-index" aria-label="解析ツール">
{% for project in site.data.projects %}<a href="#{{ project.slug }}">{{ project.title }}</a>{% endfor %}
</nav>

{% include list.html data="projects" component="card" %}
