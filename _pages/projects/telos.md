---
permalink: /projects/telos/
title: "Telos"
---

<article class="project-detail">
  <p class="section-kicker">Independent full-stack project · Aug. 2026 – Present</p>
  <p class="paper-meta">Goal-conditioned, ready-to-learn course generation</p>
  <div class="paper-actions">
    <a class="brand-link" href="https://github.com/GaryYang12345/Telos"><i class="fab fa-github" aria-hidden="true"></i>GitHub</a>
    <a class="brand-link" href="{{ '/' | relative_url }}#projects">Back to projects</a>
  </div>

  <p class="article-deck">Telos explores a different role for AI in education: not another answer box or reading-list generator, but a teaching-design system that turns a learning goal and fragmented sources into a course that can be opened and studied immediately.</p>

  <figure class="article-hero">
    <img src="{{ '/images/projects/telos/01-landing.png' | relative_url }}" alt="Telos landing page with a generated course preview" width="2880" height="1652">
    <figcaption>The product promise is a finished learning workspace rather than a collection of links.</figcaption>
  </figure>

  <h2>From information to a learning deliverable</h2>
  <p>Users may begin with a question, saved posts, papers, webpages, or videos. Telos retrieves additional sources, removes overlap, evaluates quality, and sequences the useful material into chapters. Text, figures, code, and video stay inside the resulting course so the learner does not have to keep switching platforms.</p>

  <div class="project-facts" aria-label="Telos pipeline">
    <div><span>Input</span><strong>Goal + trusted sources</strong></div>
    <div><span>Pipeline</span><strong>Retrieve, rank, organize</strong></div>
    <div><span>Output</span><strong>Multimodal course</strong></div>
  </div>

  <h2>Goal-conditioned teaching</h2>
  <p>The same topic should look different for broad exploration, conceptual mastery, interview preparation, or academic research. A goal-configuration layer controls depth, prerequisites, emphasis, examples, and assessment before generation begins.</p>

  <figure class="article-hero">
    <img src="{{ '/images/projects/telos/02-create-task.png' | relative_url }}" alt="Telos course creation with a learning question, objectives, depth, and preferred sources" width="2880" height="1960" loading="lazy">
    <figcaption>Define the learning goal, course depth, preferred sources, and supporting materials.</figcaption>
  </figure>

  <div class="article-gallery article-gallery--wide">
    <figure>
      <img src="{{ '/images/projects/telos/03-workspace.png' | relative_url }}" alt="Telos course library with status filters, search, and learning objectives" width="2880" height="2032" loading="lazy">
      <figcaption>Browse the course library and track generation progress.</figcaption>
    </figure>
    <figure>
      <img src="{{ '/images/projects/telos/04-course-reader.png' | relative_url }}" alt="Telos course reader with chapter navigation, explanations, and code" width="2880" height="1960" loading="lazy">
      <figcaption>Read structured chapters with explanations, examples, and code.</figcaption>
    </figure>
    <figure>
      <img src="{{ '/images/projects/telos/05-embedded-video.png' | relative_url }}" alt="A captioned video embedded in a Telos course chapter" width="2880" height="1960" loading="lazy">
      <figcaption>Watch supporting videos directly inside the course.</figcaption>
    </figure>
    <figure>
      <img src="{{ '/images/projects/telos/06-watch-the-course-get-made.png' | relative_url }}" alt="Telos course generation showing materials, chapters, sources, and writing progress" width="2880" height="1836" loading="lazy">
      <figcaption>Follow how materials and sources become a complete course.</figcaption>
    </figure>
  </div>

  <h2>Current status</h2>
  <p>The end-to-end prototype covers task creation, source ingestion, retrieval, course generation, and a structured learning reader. Editing, tutoring, exercises, flashcards, and broader source connectors remain under active development.</p>
</article>
