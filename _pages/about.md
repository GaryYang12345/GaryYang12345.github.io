---
permalink: /
redirect_from:
  - /about/
  - /about.html
---

<header class="profile-intro">
  <img class="profile-intro__photo" src="{{ '/images/avatar1.jpg' | relative_url }}" alt="Portrait of Geyi Yang">
  <div class="profile-intro__copy">
    <h1>Geyi Yang <span>杨戈易</span></h1>
    <p>Hi, I am Geyi Yang, also known as Gary. I am an undergraduate researcher in Computer Engineering at <a href="https://www.cuhk.edu.cn/en">The Chinese University of Hong Kong, Shenzhen</a> (CUHK-Shenzhen), and was a GLOBE Program visiting student in Computer Science at <a href="https://www.berkeley.edu/">UC Berkeley</a> in Spring 2026. I am currently advised by <a href="https://daizhongxiang.github.io/index.html">Prof. Zhongxiang Dai</a>.</p>
    <p>I am broadly interested in <strong>LLM-based agents, GUI agents, self-improving agentic systems, harness optimization, and retrieval-augmented generation (RAG)</strong>. My previous work also covers LLM post-training and dataset construction.</p>
    <p>Alongside research, I launched <a href="https://stashdock.app">StashDock</a>, an AI-native, visualized personal context library for any AI. It has earned <a href="https://github.com/StashDock/StashDock">1.2k+ GitHub stars</a> and ranked <a href="https://betterlaunch.app/leaderboard/weekly/2026/48">#2 on BetterLaunch’s weekly leaderboard</a>.</p>
    <nav class="profile-links" aria-label="Profile links">
      <a href="mailto:123090721@link.cuhk.edu.cn"><i class="fas fa-envelope" aria-hidden="true"></i>Email</a>
      <a href="https://github.com/GaryYang12345"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
      <a href="https://huggingface.co/GaryYang123"><img src="{{ '/images/hf-icon.svg' | relative_url }}" alt="">Hugging Face</a>
      <a href="{{ '/files/GeyiYang_CV.pdf' | relative_url }}"><i class="fas fa-file-alt" aria-hidden="true"></i>CV</a>
    </nav>
  </div>
</header>

<section id="research" class="home-section">
  <h2>Research</h2>
  <p>More recently, I have become particularly interested in <strong>self-improving agentic systems</strong>, especially how agents can turn their own execution traces, failures, and feedback into reliable improvements in future behavior. In <a href="{{ '/projects/gui-harvest/' | relative_url }}">GUI-HARVEST</a>, we show how GUI agents can use repeated runs of the same task to identify recurring failures and improve their inference-time harness without changing model weights.</p>
</section>

<section id="news" class="home-section">
  <h2>News</h2>
  <ul class="news-list">
    <li>
      <time datetime="2026-12">Dec 2026</time>
      <span aria-hidden="true">🎉</span>
      <span><a href="https://openreview.net/forum?id=AlV4DfcNd1">GUI-HARVEST</a> was accepted at <strong>ICLR&nbsp;2027</strong>!</span>
    </li>
    <li>
      <time datetime="2026-12-09">Dec 9, 2026</time>
      <span aria-hidden="true">⭐</span>
      <span><a href="https://github.com/StashDock/StashDock">StashDock</a> surpassed <strong>1,000 GitHub stars</strong>!</span>
    </li>
    <li>
      <time datetime="2026-11">Nov 2026</time>
      <span aria-hidden="true">🥈</span>
      <span><a href="https://github.com/StashDock/StashDock">StashDock</a> ranked <strong>#2</strong> on <a href="https://betterlaunch.app/leaderboard/weekly/2026/48">BetterLaunch’s weekly leaderboard</a>.</span>
    </li>
    <li>
      <time datetime="2026-05-08">May 8, 2026</time>
      <span aria-hidden="true">🏆</span>
      <span>Our team earned a <strong>Finalist award (top&nbsp;2%)</strong> in <a href="{{ '/projects/mcm-2026/' | relative_url }}">MCM&nbsp;2026</a>.</span>
    </li>
  </ul>
</section>

<section class="home-section publications-section">
  <h2>Publications</h2>
  <article class="publication-row">
    <a class="publication-row__preview" href="{{ '/projects/gui-harvest/' | relative_url }}">
      <img src="{{ '/images/projects/gui-harvest/workflow.png' | relative_url }}" alt="GUI-HARVEST workflow">
    </a>
    <div class="publication-row__body">
      <h3><a href="{{ '/projects/gui-harvest/' | relative_url }}">GUI-HARVEST: Self-Improving GUI Agents through Evidence-Driven Harness Evolution</a></h3>
      <p class="publication-authors"><strong>Geyi Yang</strong>, Zikun Qu, Xiang Li, Zhiyong Wang, Min Zhang, Shipei Zeng, and Zhongxiang Dai</p>
      <p class="publication-venue"><em>Accepted at ICLR 2027</em></p>
      <div class="publication-links">
        <a href="https://openreview.net/forum?id=AlV4DfcNd1">OpenReview</a>
        <a href="https://arxiv.org/abs/2610.00948">arXiv</a>
        <a href="https://huggingface.co/papers/2610.00948">HF Paper</a>
        <a href="https://github.com/GaryYang12345/GUI-HARVEST">GitHub</a>
        <a href="{{ '/projects/gui-harvest/' | relative_url }}">Project Page</a>
      </div>
    </div>
  </article>
</section>

<section id="experience" class="home-section">
  <h2>Experience</h2>
  <div class="resume-list">
    <article class="resume-row">
      <img src="{{ '/images/bigdata.png' | relative_url }}" alt="Shenzhen Research Institute of Big Data logo" class="institution-logo institution-logo--sribd">
      <div><h3>Shenzhen Research Institute of Big Data</h3><p>Research Assistant · Advisor: <a href="https://daizhongxiang.github.io/index.html">Prof. Zhongxiang Dai</a></p><time>Jun. 2026 – Sep. 2026</time></div>
    </article>
    <article class="resume-row">
      <img src="{{ '/images/cloud-computing-center.png' | relative_url }}" alt="Dongguan Zhongke Institute of Cloud Computing logo" class="institution-logo">
      <div><h3>Dongguan Zhongke Institute of Cloud Computing</h3><p>Domain-specific Agentic RAG for mining-blasting QA</p><time>Mar. 2025 – Jun. 2025</time></div>
    </article>
    <article class="resume-row">
      <img src="{{ '/images/logo-airs.png' | relative_url }}" alt="AIRS logo" class="institution-logo institution-logo--airs">
      <div><h3>Shenzhen Institute of Artificial Intelligence and Robotics for Society</h3><p>Multimodal digital human synthesis for emotional interaction</p><time>Sep. 2023 – Jun. 2024</time></div>
    </article>
  </div>
</section>

<section id="education" class="home-section">
  <h2>Education</h2>
  <div class="resume-list">
    <article class="resume-row">
      <img src="{{ '/images/cuhksz.png' | relative_url }}" alt="CUHK-Shenzhen logo" class="institution-logo">
      <div><h3>The Chinese University of Hong Kong, Shenzhen</h3><p>B.Eng. in Computer Engineering · GPA 3.73/4.00</p><time>Sep. 2023 – Present</time></div>
    </article>
    <article class="resume-row">
      <img src="{{ '/images/berkeley.svg' | relative_url }}" alt="UC Berkeley logo" class="institution-logo">
      <div><h3>University of California, Berkeley</h3><p>GLOBE Program Visiting Student in Computer Science</p><time>Jan. 2026 – Jun. 2026</time></div>
    </article>
  </div>
</section>

<section id="products" class="home-section">
  <h2>Products</h2>
  <article class="publication-row">
    <a class="publication-row__preview publication-row__preview--cover" href="{{ '/projects/stashdock/' | relative_url }}">
      <img src="{{ '/images/projects/stashdock/hero.png' | relative_url }}" alt="StashDock — Your context library for any AI" width="1920" height="1080">
    </a>
    <div class="publication-row__body">
      <div class="product-heading">
        <h3 class="product-title"><a href="{{ '/projects/stashdock/' | relative_url }}"><img src="{{ '/images/projects/stashdock/icon.svg' | relative_url }}" alt="" width="20" height="16"><span>StashDock: Your Context Library for Any AI</span></a></h3>
        <div class="product-badges" aria-label="StashDock milestones">
          <a href="https://github.com/StashDock/StashDock" aria-label="StashDock on GitHub">{% include stashdock-stars.svg %}</a>
          <a href="https://betterlaunch.app/leaderboard/weekly/2026/48" aria-label="StashDock, number 2 of the week on BetterLaunch"><img src="{{ '/images/projects/stashdock/betterlaunch-featured.svg' | relative_url }}" alt="Better Launch: Weekly #2" width="188" height="20"></a>
        </div>
      </div>
      <p>StashDock is an AI-native, visualized personal context library for any AI. It brings scattered links, files, and prompts into a visual collection of reference cards that users can browse, organize, and bring directly into AI conversations.</p>
      <p class="publication-venue">Creator &amp; full-stack developer · Product design, engineering &amp; release · Sep. 2026 – Present</p>
      <div class="publication-links">
        <a href="https://stashdock.app">Website</a>
        <a href="https://github.com/StashDock/StashDock">GitHub</a>
        <a href="https://stashdock.app/video">Film</a>
        <a href="{{ '/projects/stashdock/' | relative_url }}">Product Story</a>
      </div>
    </div>
  </article>
</section>

<section id="projects" class="home-section">
  <h2>Projects</h2>
  <article class="publication-row publication-row--compact">
    <a class="publication-row__preview" href="{{ '/projects/meme-qwen/' | relative_url }}">
      <img src="{{ '/images/Meme-Qwen.png' | relative_url }}" alt="Meme-Qwen project preview">
    </a>
    <div class="publication-row__body">
      <h3><a href="{{ '/projects/meme-qwen/' | relative_url }}">Meme-Qwen-7B-Instruct</a></h3>
      <p>Built the full data-to-model pipeline for a Chinese internet-meme conversational model, including 30,000+ collected pairs, an 8,680-example open SFT dataset, and LoRA plus DPO training.</p>
      <div class="publication-links">
        <a href="https://huggingface.co/GaryYang123/Meme-Qwen-7B-Instruct">Model</a>
        <a href="https://huggingface.co/datasets/GaryYang123/zh-meme-sft-8k">Dataset</a>
        <a href="{{ '/projects/meme-qwen/' | relative_url }}">Project Page</a>
      </div>
    </div>
  </article>

  <article class="publication-row publication-row--compact">
    <a class="publication-row__preview" href="{{ '/projects/mcm-2026/' | relative_url }}">
      <img src="{{ '/images/MCM-flowchart.png' | relative_url }}" alt="MCM lunar logistics workflow">
    </a>
    <div class="publication-row__body">
      <h3><a href="{{ '/projects/mcm-2026/' | relative_url }}">Dynamic Hybrid Lunar Logistics Optimization</a></h3>
      <p>Led modeling and programming for an MCM 2026 Finalist team (top 2%), combining dynamic logistics simulation, Differential Evolution, Monte Carlo analysis, and sensitivity analysis.</p>
      <div class="publication-links">
        <a href="{{ '/files/Paper.pdf' | relative_url }}">Paper</a>
        <a href="{{ '/projects/mcm-2026/' | relative_url }}">Project Page</a>
      </div>
    </div>
  </article>

  <article class="publication-row publication-row--compact">
    <a class="publication-row__preview publication-row__preview--phones" href="{{ '/projects/voice-turing/' | relative_url }}">
      <img src="{{ '/images/turing2.png' | relative_url }}" alt="Voice Turing Test home screen">
      <img src="{{ '/images/turing4.png' | relative_url }}" alt="Voice Turing Test judgment screen">
      <img src="{{ '/images/turing5.png' | relative_url }}" alt="Voice Turing Test result screen">
    </a>
    <div class="publication-row__body">
      <h3><a href="{{ '/projects/voice-turing/' | relative_url }}">Voice Turing Test</a></h3>
      <p>A public WeChat Mini Program game and the data-collection platform for an ICLR 2026 study. I led product design and full-stack development; it reached 1,000+ users and collected 5,000+ valid records in its first month.</p>
      <p class="publication-venue">Full-stack development lead · 2025</p>
      <div class="publication-links">
        <a href="https://openreview.net/forum?id=Pv5l6cvfno">ICLR 2026 Paper</a>
        <a href="{{ '/projects/voice-turing/' | relative_url }}">Project Page</a>
      </div>
    </div>
  </article>

  <article class="publication-row publication-row--compact">
    <a class="publication-row__preview" href="{{ '/projects/telos/' | relative_url }}">
      <img src="{{ '/images/projects/telos/01-landing.png' | relative_url }}" alt="Telos landing page with a course preview" width="2880" height="1652">
    </a>
    <div class="publication-row__body">
      <h3><a href="{{ '/projects/telos/' | relative_url }}">Telos: AI-Generated, Ready-to-Learn Courses</a></h3>
      <p>A goal-conditioned education product that turns fragmented sources into structured, multimodal, ready-to-learn courses.</p>
      <p class="publication-venue">Independent full-stack project · 2026 – Present</p>
      <div class="publication-links">
        <a href="https://github.com/GaryYang12345/Telos">GitHub</a>
        <a href="{{ '/projects/telos/' | relative_url }}">Project Page</a>
      </div>
    </div>
  </article>

  <article class="publication-row publication-row--compact">
    <a class="publication-row__preview" href="{{ '/projects/taskflow/' | relative_url }}">
      <img src="{{ '/images/taskflowai.png' | relative_url }}" alt="TaskFlow AI workspace preview">
    </a>
    <div class="publication-row__body">
      <h3><a href="{{ '/projects/taskflow/' | relative_url }}">TaskFlow AI: Visual Task Orchestration</a></h3>
      <p>A visual workspace for tasks, dependencies, deadlines, and human-in-the-loop agent workflows.</p>
      <p class="publication-venue">Independent full-stack project · 2026</p>
      <div class="publication-links">
        <a href="https://github.com/GaryYang12345/TaskFlowAI">GitHub</a>
        <a href="{{ '/projects/taskflow/' | relative_url }}">Project Page</a>
      </div>
    </div>
  </article>
</section>

<section id="awards" class="home-section simple-list">
  <h2>Selected Awards</h2>
  <ul>
    <li><span>Academic Performance Scholarship, CUHK-Shenzhen (top 8%)</span><time>2023–2024</time></li>
    <li><span>Dean's List, CUHK-Shenzhen</span><time>2023–2026</time></li>
    <li><span>COMAP Mathematical Contest in Modeling, Finalist (top 2%)</span><time>2026</time></li>
    <li><span>China International College Students' Innovation Competition, Bronze Award</span><time>2025</time></li>
  </ul>
</section>

<section id="services" class="home-section simple-list">
  <h2>Services</h2>
  <ul>
    <li><span>Teaching Assistant, MAT1001 Calculus I, CUHK-Shenzhen</span><time>2025</time></li>
  </ul>
</section>
