---
title: Research
lang: en
translation_key: research
nav:
  order: 1
description: We study how individual T cells respond over time and how they work together in infection, tumours, thymic development and inflammation.
---

# Research

<nav class="contents" aria-label="Research topics">
  <a href="#infection-memory">Immunity to infection and T-cell memory</a>
  <a href="#tumour-immunity">Tumour immunity and immune checkpoints</a>
  <a href="#thymic-selection">T-cell development and selection in the thymus</a>
  <a href="#foxp3">What puts the brakes on activated T cells?</a>
</nav>

{% include section.html %}

## Immunity to infection and T-cell memory
{:#infection-memory}

### T-cell responses to SARS-CoV-2 infection

How do virus-specific T cells respond when inflammation in the infected lung is severe? In a collaborative study, we used Nr4a3-Tocky to identify T cells responding to antigen in the lungs and examined when virus-specific T cells appeared in relation to the severity of pneumonia. In older mice, lung inflammation was pronounced, yet the virus-specific T-cell response was slow to begin. We could see this relationship by measuring both the severity of inflammation in the infected tissue and the timing of the T-cell response involved in protection. [Kurokawa et al., PLOS Pathogens, 2026](https://doi.org/10.1371/journal.ppat.1013866)

### T-cell memory after infection

When memory T cells formed during a first infection encounter the same antigen again, how quickly do they respond, and how long does that response last? In a collaborative study in mice that had cleared a viral infection, we used Nr4a3-Tocky to analyse the response of memory CD8 T cells when the antigen was presented again. [Cintron et al., Journal of Immunology meeting abstract, 2026](https://doi.org/10.1093/jimmun/vkag141.456)

### T cells infected with HTLV-1

In our work on human T-cell leukaemia virus type 1 (HTLV-1), we have studied the activation of the infected T cells themselves. Single-cell analysis of blood from people with HTLV-1 showed that expanded clones in adult T-cell leukaemia/lymphoma (ATL) were highly activated. Expression of genes involved in immune regulation increased with the degree of activation. We have also proposed a model in which HTLV-1 exploits the activation machinery of T cells that receive periodic TCR signals in response to self-antigens. [Analysis of infected human T cells (Tan et al., 2021)](https://doi.org/10.1172/JCI150472) · [Periodic TCR signalling and HTLV-1 infection (Ono and Satou, 2024)](https://doi.org/10.1093/discim/kyae006)

{% include section.html %}

## Tumour immunity and immune checkpoints
{:#tumour-immunity}

Which of the T cells that enter a tumour are actually responding to antigen there? In a mouse melanoma study, focusing on conventional CD4 T cells receiving antigen stimulation revealed an association with the suppression of tumour growth. [Bozhanova et al., Journal for ImmunoTherapy of Cancer, 2022](https://doi.org/10.1136/jitc-2021-004410)

In our work on immune checkpoint blockade, we ask at what stage antigen-responsive T cells express PD-1 or CTLA-4 and which cells change the strength or duration of their response when these pathways are blocked. Combining timing information from Nr4a3-Tocky with single-cell RNA sequencing allows us to relate changes in gene expression during treatment to specific stages of the response after TCR stimulation. [Hassan et al., bioRxiv preprint, 2026](https://doi.org/10.64898/2026.03.10.710825)

[How CanonicalTockySeq links single-cell analysis to the timing of a response]({{ "/en/methods/" | relative_url }}#canonicaltockyseq)

{% include section.html %}

## T-cell development and selection in the thymus
{:#thymic-selection}

In the thymus, developing T cells recognise self-antigens and undergo selection. A change in gene expression could be an immediate response to TCR stimulation or could accompany differentiation into the CD4 or CD8 lineage. To distinguish these possibilities, we need to know both how much time has passed since stimulation and what stage of development the cell has reached.

We measure Nr4a3-Tocky fluorescence and markers of differentiation in the same cells to trace the paths they take after recognising self-antigens. For example, by comparing cells with and without Bim, a molecule involved in cell death, we examined when cells are lost through negative selection following TCR stimulation. [Ono and Crompton, Development, 2024](https://doi.org/10.1242/dev.204255)

How do the developmental paths of CD4 and CD8 T cells differ when we compare cells at the same stage of their response?

{% include figure.html class="thymus-figure" image="/images/cd4_cd8_tocky_time.png" alt="Three-dimensional scatter plot of CD4 and CD8 differentiation scores and Tocky Time in thymic T cells. The progression from blue to red shows how the response advances after TCR stimulation." caption="Relating thymic T-cell differentiation to the time course of the response after TCR stimulation. From [Irie et al., bioRxiv preprint, 2026](https://doi.org/10.64898/2026.03.16.711988)." %}

{% include section.html %}

## What puts the brakes on activated T cells?
{:#foxp3}

Foxp3 regulates gene expression in activated T cells by interacting with other transcription factors that respond to TCR stimulation. We think Foxp3 is one of the mechanisms that restrain T-cell responses. We ask when Foxp3 transcription begins in response to TCR stimulation or cytokines, and under what conditions it is sustained.

Foxp3-Tocky distinguishes cells that have just begun to transcribe Foxp3 during inflammation from cells that continue to transcribe it frequently. Measuring only the proportion of Foxp3-positive cells makes it difficult to distinguish the arrival of newly positive cells from sustained transcription in the others. In people with severe COVID-19, strong activation and reduced FOXP3 expression coexisted in lung CD4 T cells. This suggests that negative feedback on activation may be insufficient. [Foxp3 transcriptional dynamics (Bending et al., 2018)](https://doi.org/10.15252/embj.201899013) · [Single-cell analysis of severe COVID-19 (Kalfaoglu et al., 2020)](https://doi.org/10.3389/fimmu.2020.589380)

[How to interpret Foxp3-Tocky]({{ "/en/methods/" | relative_url }}#foxp3-tocky) · [Analysing CNS2 with TockyConvNet]({{ "/en/methods/" | relative_url }}#tockyconvnet)

[See related publications]({{ "/en/publications/" | relative_url }})
