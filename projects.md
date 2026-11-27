---
layout: page
title: Projects
---
<script data-goatcounter="https://linhkid.goatcounter.com/count"
        async src="//gc.zgo.at/count.js"></script>
<link rel="stylesheet" href="/assets/css/carousel.css">
<script src="/assets/js/carousel.js" defer></script>
<script src="/assets/js/projects-filter.js" defer></script>
<style>
.project-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 24px;
}

.project-filters[hidden],
.project-card[hidden] { display: none; }

.project-filters button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 14px;
    border: 1px solid #e1e4e8;
    border-radius: 999px;
    background: #f6f8fa;
    color: #631919;
    font: inherit;
    font-size: 14px;
    cursor: pointer;
}

.project-filters button:hover { border-color: #631919; }

.project-filters button.is-active {
    background: #631919;
    border-color: #631919;
    color: white;
}

.project-filter-count {
    min-width: 20px;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(99, 25, 25, 0.1);
    font-size: 12px;
    line-height: 20px;
    text-align: center;
}

.project-filters button.is-active .project-filter-count { background: rgba(255, 255, 255, 0.25); }

.project-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
    font-size: 13px;
    color: #666;
}

.project-tag {
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
}

.project-tag--technical { background: #f3e6e6; color: #631919; }
.project-tag--community { background: #fdf0e1; color: #8a4b0f; }

.project-card {
    border: 1px solid #e1e4e8;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 30px;
    background: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.project-card img {
    max-width: 100%;
    height: auto;
    border-radius: 6px;
    margin-bottom: 15px;
}

.project-header {
    display: flex;
    align-items: flex-start;
    margin-bottom: 15px;
}

.project-logo {
    width: 60px;
    height: 60px;
    margin-right: 15px;
    border-radius: 8px;
}

.project-title {
    color: #631919;
    margin: 0;
}

.project-links {
    margin: 15px 0;
}

.project-links a {
    display: inline-block;
    padding: 6px 12px;
    margin-right: 10px;
    border-radius: 4px;
    background-color: #f6f8fa;
    color: #631919;
    text-decoration: none;
    font-size: 14px;
    border: 1px solid #e1e4e8;
}

.project-links a:hover {
    background-color: #631919;
    color: white;
}

h1, h2 { color: #631919; }
h3 { color: #7d3f3f; }
</style>

<div class="project-filters" role="group" aria-label="Filter projects" hidden>
    <button type="button" data-filter="all">All</button>
    <button type="button" data-filter="technical">Technical</button>
    <button type="button" data-filter="community">Community</button>
</div>

<!--
  All projects live in one list and are shown newest first.
  On each card set: data-category="technical" or "community", and data-date="YYYY-MM".
  Add data-since="true" for ongoing work (label reads "Since Aug 2024").
  Order in this file doesn't matter: the page sorts by data-date.
-->
<div class="project-list">

<div class="project-card" data-category="technical" data-date="2026-07">
    <div class="project-header">
        <h3 class="project-title">Repairing Layouts After Design Changes: A Source-Conditioned Benchmark</h3>
    </div>
    <img src="/assets/img/icml26_layout_repair.jpg" alt="Repairing Graphic Design Layouts: ICML 2026 Poster" style="max-width: 100%; max-height: 750px; width: auto; height: auto; display: block; margin: 0 auto 15px auto;">
    <p>Our research paper, <strong>"Repairing Layouts After Design Changes: A Source-Conditioned Benchmark"</strong> (full title: <em>"Repairing Graphic Design Layouts After Content, Asset, and Canvas Updates: A Source-Conditioned Benchmark"</em>), has been officially accepted to the <strong>GenAICreativity Workshop at ICML 2026</strong> in Seoul, South Korea!</p>
    <p>Most layout benchmarks today focus entirely on one-shot generation from scratch. But in real-world design workflows, layouts already exist and constantly need to be adapted when text changes, asset sizes shift, or canvas formats alter. Rather than redrawing the whole canvas — which discards valuable brand styling and element placement — layouts should be <em>repaired</em>, fixing only affected regions while preserving the stable rest.</p>
    <p>To address this, our paper introduces a comprehensive benchmark and evaluation framework for <strong>post-instantiation layout adaptation</strong>:</p>
    <ul>
        <li><strong>Large-Scale Dataset & Taxonomy</strong>: 117,318 instances across 23,302 source layouts covering six core modification types (<em>copy</em>, <em>asset</em>, <em>emphasis</em>, <em>structural</em>, <em>resize</em>, and <em>mixed</em>), plus a curated subset of 59 difficult, human-verified cases.</li>
        <li><strong>Four Separately-Reported Metrics</strong>: Evaluates repairs across four distinct, uncollapsed dimensions — <em>Fidelity</em> (satisfies request & geometric validity), <em>Preservation</em> (retains unaffected structural relations), <em>Repair Quality</em> (measurably improves over the unrepaired layout), and <em>Locality</em> (prevents unaffected element drift).</li>
        <li><strong>Leakage-Resistant Splits</strong>: Employs source-holdout and style-cluster holdout splits to avoid train-test contamination from reused templates and visual twins.</li>
        <li><strong>Source-Conditioned Superiority</strong>: Demonstrates that source-aware repair methods significantly outperform traditional source-agnostic redrawing and general generators, establishing a foundation for smarter, more seamless design automation.</li>
    </ul>
    <div class="project-links">
        <a href="https://github.com/ZaloAITryAgain/Multimodal-Program-Synthesis-For-Layout-Generation">💻 GitHub</a>
        <a href="https://genaicreativity.org/icml2026/files/77/77_paper.pdf">📄 Paper (PDF)</a>
        <a href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=cOQ7XW4AAAAJ&citation_for_view=cOQ7XW4AAAAJ:qjMakFHDy7sC">🎓 Google Scholar</a>
        <a href="https://genaicreativity.org/">🌐 Workshop</a>
    </div>
</div>

<div class="project-card" data-category="technical" data-date="2026-04">
    <div class="project-header">
        <h3 class="project-title">Pallas-Forge: Auto-tuning Framework for Pallas Kernels on Google TPU</h3>
    </div>
    <img src="/assets/img/pallas-forge.png" alt="Pallas-Forge">
    <p>A lightweight auto-tuning framework for <a href="https://jax.readthedocs.io/en/latest/pallas/index.html">Pallas</a> kernels on Google TPU. Pallas-Forge helps systematically find the right block-size configuration for a Pallas kernel — and honestly answer the question "is my custom kernel actually beating XLA?". It ships three reference kernels (Tiled MatMul, Fused RMSNorm + Residual, Fused SwiGLU/GeGLU), a kernel-agnostic auto-tuner with proper warmup and timing discipline, plus performance heatmaps, roofline charts, and XProf trace capture as first-class outputs.</p>
    <p>Measured on TPU v5e: the Fused RMSNorm + Residual kernel achieves a <strong>3.44× speedup over XLA</strong> by eliminating HBM round-trips, while the block-size sweep reveals a 3.56× spread between worst and best configs — the exact case for systematic tuning instead of guess-and-check.</p>
    <div class="project-links">
        <a href="https://github.com/linhkid/pallas-forge">💻 GitHub</a>
        <a href="https://neuropurrfectai.substack.com/p/part-1-why-pallas-googles-tpu-needs">📄 Blog</a>
    </div>
</div>

<div class="project-card" data-category="technical" data-date="2024-08" data-since="true">
    <div class="project-header">
        <h3 class="project-title">LLM & GenAI Projects at Obello</h3>
    </div>
    <img src="/assets/img/obello_banner.png" alt="Obello Banner">
    <p>As Head of AI at Obello, I lead the development of state-of-the-art generative AI models for graphic design and content creation. Our platform enables design and marketing teams to create on-brand content 10 times faster than traditional methods. Key achievements include implementing advanced prompt engineering techniques, developing custom fine-tuning pipelines for design-specific tasks, and creating robust evaluation metrics for generated content.</p>
    <div class="project-links">
        <a href="https://www.obello.com">🌐 Website</a>
    </div>
</div>


<div class="project-card" data-category="technical" data-date="2024-11">
    <div class="project-header">
        <h3 class="project-title">Crafting Resilient AI: A Hands-on Workshop on Attacks, Defenses, and Alignment
</h3>
    </div>
    <img src="/assets/img/resilient ai.jpg" alt="Crafting Resilient AI">
    <p>This project delves into the critical field of AI Alignment and Safety, exploring the challenges and opportunities surrounding the development of responsible, robust, and beneficial artificial intelligence. Using Keras and TensorFlow, audiences will learn firsthand how to implement the Fast Gradient Sign Method (FSGM) to launch attacks on image recognition models. Then,  they will dive into practical solutions with Gemma and Shield Gemma, powerful tools designed to safeguard AI systems and ensure their ethical deployment.</p>
    <div class="project-links">
        <a href="https://github.com/linhkid/GDG-DevFest-Codelab-24">💻 GitHub</a>
        <a href="https://neuropurrfectai.substack.com/p/crafting-resilient-ai-a-hands-on">📄 Blog</a>
    </div>
</div>

<div class="project-card" data-category="technical" data-date="2024-09">
    <div class="project-header">
        <h3 class="project-title">AI Alignment & Safety Research - Project Pressure-Sense</h3>
    </div>
    <img src="/assets/img/ai_alignment_24.jpg" alt="Pressure-Sense Architecture">
    <p>Developed as part of the AI Safety Fundamentals course at BlueDot Impact, this research project investigates how AI systems understand and respond to pressure, both in terms of performance and ethical considerations. The project includes implementation of novel testing frameworks, development of pressure-resistant architectures, and comprehensive documentation of ethical implications in AI system responses under various pressure scenarios.</p>
    <div class="project-links">
        <a href="https://github.com/linhkid/project-pressure-sense">💻 GitHub</a>
        <a href="https://neuropurrfectai.substack.com/p/navigating-the-complexities-of-ai">📄 Blog</a>
    </div>
</div>

<div class="project-card" data-category="technical" data-date="2024-07">
    <div class="project-header">
        <h3 class="project-title">Gemini’s Open-Source Twin and The Rise of Small Language Model for Everyone</h3>
    </div>
    <img src="/assets/img/gemma_twin.jpg" alt="Gemma Twin">
    <p>The world of Large Language Models (LLMs) is often perceived as a playground for tech giants, with complex models requiring vast resources. But what about making these powerful tools accessible to everyone (hint: making Large Language Models smaller, so we can call it SLM or MLM)? Enter Gemma, Google's open-source family of lightweight LLMs (for these I call them Small Language Model for their 2B version, and Medium Language Models for their 7B/9B versions), designed to bring the power of Gemini to a wider audience. Libraries/tools used: Gemma, Unsloth, LoRA, PEFT, FlashAttention.</p>
    <div class="project-links">
        <a href="https://github.com/linhkid/GDG-DevFest-Codelab-24">💻 GitHub</a>
        <a href="https://neuropurrfectai.substack.com/p/crafting-resilient-ai-a-hands-on">📄 Blog</a>
    </div>
</div>

<div class="project-card" data-category="community" data-date="2026-10">
    <div class="project-header">
        <h3 class="project-title">Judge and Speaker at AI Collusion Research Sprint (Apart Research x AE Studio x Poseidon Research)</h3>
    </div>
    <img src="/assets/img/linh_sprintcollusion26.png" alt="AI Collusion Research Sprint - Judge and Speaker">
    <p>I led a session giving an overview of AI collusion research, focused on the topics most useful for participants of the AI Collusion Research Sprint (October 23–25, 2026), and served as a judge for the sprint.</p>
    <p>The session drew on my work on <a href="https://arxiv.org/abs/2604.03968"><strong>TraceGuard: Structured Multi-Dimensional Monitoring as a Collusion-Resistant Control Protocol</strong></a>, which explores methods to prevent AI monitors from colluding with the agents they observe.</p>
    <div class="project-links">
        <a href="https://luma.com/ai-collusion-research-sprint-khanh-linh-nguyen">🎤 Session</a>
        <a href="https://apartresearch.com/sprints/ai-collusion-research-sprint-2026-10-23-to-2026-10-25">🌐 Research Sprint</a>
        <a href="https://arxiv.org/abs/2604.03968">📄 TraceGuard Paper</a>
    </div>
</div>

<div class="project-card" data-category="community" data-date="2025-07">
    <div class="project-header">
        <h3 class="project-title">AI Safety Vietnam - Fall Research Fellowship 2025</h3>
    </div>
    <img src="/assets/img/antoan.ai-fellowship.png" alt="AI Safety Vietnam Fellowship">
    <p>Advanced AI systems are coming, and leading AI experts have warned about catastrophic, even existential, risks that may potentially arise from these systems.</p>
    <p>We (antoan.ai - AI Safety Vietnam) are partnering with Hanoi AI Safety Network to offer a Summer Research Fellowship focused on the technical aspects of AI safety. Previous participants have published research at ICLR, ICML, and AAAI. Projects span safety evaluations, interpretability, AI control, adversarial robustness, and more.</p>
    <p>We review applications on a rolling basis, with the deadline to apply being Monday July 28th 23:59 AOE.</p>
    <div class="project-links">
        <a href="https://lnkd.in/gYd4rUxY">📝 Apply Now</a>
        <a href="https://antoan.ai">🌐 AI Safety Vietnam</a>
    </div>
</div>

<div class="project-card" data-category="community" data-date="2024-03">
    <div class="project-header">
        <h3 class="project-title">ArXiv Digest Extra - Version 2</h3>
    </div>
    <img src="/assets/img/main_banner.png" alt="ArXiv">
    <p>Personalized arXiv Paper Recommendations with Multiple AI Models

This repository provides an enhanced daily digest for newly published arXiv papers based on your research interests, leveraging multiple AI models including OpenAI GPT, Google Gemini, and Anthropic Claude to provide relevancy ratings, detailed analysis, and topic clustering.</p>
    <div class="project-links">
       <a href="https://github.com/linhkid/ArxivDigest-extra">💻 GitHub</a>
       <a href="https://huggingface.co/spaces/linhkid91/ArxivDigest-extra">🤗 Huggingface Space</a>
    </div>
</div>

<div class="project-card" data-category="community">
    <div class="project-header">
        <h3 class="project-title">NeuroPurrfect AI</h3>
    </div>
    <img src="/assets/img/NPA.png" alt="NeuroPurrfect AI">
    <p>Established a community-focused technical blog and service platform providing affordable AI/ML consulting and educational resources. The platform features in-depth technical articles, tutorials, and case studies focused on practical applications of AI technologies. Regular contributions include implementation guides for emerging AI technologies and best practices for responsible AI development.</p>
    <div class="project-links">
        <a href="https://neuropurrfectai.substack.com/">🌐 Website</a>
    </div>
</div>


<div class="project-card" data-category="community" data-date="2015" data-since="true">
    <div class="project-header">
        <h3 class="project-title">Beautiful Mind Vietnam</h3>
    </div>
    <img src="/assets/img/bmvn.webp" alt="Beautiful Mind VN">
    <p>I founded Beautiful Mind Vietnam (BMVN) in 2015 and it is still currently Vietnam's first non-profit organization dedicated to mental health support, reaching over 200,000 followers across social media platforms. The organization provides free mental health services, including psychological first-aid and peer support, educational resources, and community support programs. We've also supported and even rescued more than 1000 anonymous people with mental health & abuse issues. Beautiful Mind Vietnam won <a href="http://2017.wechoice.vn/de-cu-hang-muc-doi-song-gioi-tre.htm"> 2017 WECHOICE AWARD </a> for its outstanding social impact, and also being featured on <a href="https://www.wannatalkaboutit.com/vn/">Netflix's resource page </a> for mental health. </p>
    <div class="project-links">
        <a href="https://beautifulmindvn.com/">🌐 Website</a>
        <a href="https://www.facebook.com/bemind.bmvn">🌐 Facebook Page</a>
    </div>
</div>

</div>

---

<style>
@media (max-width: 768px) {
    .project-card {
        padding: 15px;
    }
    
    .project-logo {
        width: 40px;
        height: 40px;
    }
    
    .project-links a {
        margin-bottom: 8px;
    }
}
</style>
