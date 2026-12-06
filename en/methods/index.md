---
title: Tocky & Methods
lang: en
translation_key: methods
nav:
  order: 2
description: How Nr4a3-Tocky records T-cell responses, what Timer Angle and Timer Intensity tell us, and five tools for analysing flow cytometry and single-cell data.
---

# Tocky & Methods

## Measuring the timing of T-cell receptor signalling
{:#reporter}

The idea for Nr4a3-Tocky came from analysing gene expression. We used canonical correspondence analysis (CCA) to compare T cells in the thymus and the periphery. In both settings, expression of *Nr4a3* was strongly associated with T-cell receptor (TCR) stimulation. We developed a reporter in which transcription of *Nr4a3* drives the production of a fluorescent Timer protein.

Finding *Nr4a3* in the expression data suggested what to measure in the next experiment. Once we could measure Timer fluorescence, we needed to work out what each cell’s blue and red signals could tell us about its response. Our division develops both new ways to measure these responses and methods for interpreting the resulting data.

### What do the colour and intensity tell us?

Newly produced Timer protein fluoresces blue and turns red as it matures. While transcription continues, new blue protein appears as red protein accumulates. When transcription stops, red fluorescence persists. If transcription resumes, new blue protein appears alongside the red.

**Timer Angle** describes the balance of blue and red fluorescence. Even in cells collected at the same time, it can help distinguish earlier from later stages of the response and reveal differences in how frequently transcription recurs. **Timer Intensity** measures the strength of the fluorescence signal. Comparing cells at a similar Timer Angle lets us assess the magnitude of transcriptional responses at a comparable stage.

[Introducing Tocky (Bending et al., 2018)](https://doi.org/10.1083/jcb.201711048) · [Interpreting timing and frequency (Ono, 2024)](https://doi.org/10.2142/biophysico.bppb-v21.s010)

### Measuring transcription with Foxp3-Tocky
{:#foxp3-tocky}

In Foxp3-Tocky, transcription of *Foxp3* drives Timer production. We can distinguish cells that have recently begun transcribing *Foxp3* from cells that sustain frequent transcription, and examine how these populations change over the course of inflammation. [Foxp3 and T-cell activation]({{ "/en/research/" | relative_url }}#foxp3)

{% include section.html %}

## Tools for analysing T-cell responses
{:#software}

<nav class="tool-index" aria-label="Analysis tools">
{% for project in site.data.projects %}<a href="#{{ project.slug }}">{{ project.title }}</a>{% endfor %}
</nav>

{% include list.html data="projects" component="card" %}
