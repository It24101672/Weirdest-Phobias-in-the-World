import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Resources from './Resources';

const phobias = [
  {
    title: 'Arachibutyrophobia',
    short: 'Fear of peanut butter sticking to the roof of the mouth',
    emoji: '🥜',
    accent: 'peanut',
    quote: 'A childhood choking scare made me avoid peanut desserts forever.',
    details:
      'Arachibutyrophobia is an intense fear that peanut butter will stick to the roof of the mouth. Symptoms include avoidance of sticky foods, anxiety at mealtimes, and physiological reactions like sweating.',
    causes: 'Often linked to a traumatic choking incident or a strong gag reflex associated with sticky textures.',
    treatments: 'Gradual exposure therapy, sensory reconditioning, and therapist-guided breathing techniques.',
    source: 'https://www.example.com/arachibutyrophobia',
  },
  {
    title: 'Coulrophobia',
    short: 'Fear of clowns',
    emoji: '🤡',
    accent: 'clown',
    quote: 'One circus trip left me unable to watch any clowns on TV.',
    details:
      'Coulrophobia is the fear of clowns and exaggerated faces. It often stems from unsettling encounters or scary media depictions, and it can cause avoidance of parties and performances.',
    causes: 'Traumatic childhood experiences, disturbing images, or the unpredictability of masked expressions.',
    treatments: 'CBT, gradual exposure to friendly clown imagery, and relaxation exercises.',
    source: 'https://www.apa.org/topics/anxiety',
  },
  {
    title: 'Xanthophobia',
    short: 'Fear of the color yellow',
    emoji: '💛',
    accent: 'yellow',
    quote: 'After a paint accident, yellow objects felt unsafe and disturbing.',
    details:
      'Xanthophobia is a fear of yellow. It can be triggered by specific objects or cultural meanings and leads to strong avoidance of yellow environments.',
    causes: 'Associations with traumatic events or learned reactions to symbolic color meanings.',
    treatments: 'Exposure in controlled settings, cognitive reframing, and sensory relaxation.',
    source: 'https://www.nimh.nih.gov',
  },
  {
    title: 'Nomophobia',
    short: 'Anxiety from being without a mobile phone',
    emoji: '📱',
    accent: 'phone',
    quote: 'I panic when my phone battery drops below 20% because I feel cut off from everything.',
    details:
      'Nomophobia is anxiety experienced when separated from a mobile phone or network. It can cause panic attacks, restlessness, and a constant need to check the device.',
    causes: 'Modern dependence on phones for social connection, information, and security.',
    treatments: 'Digital hygiene planning, CBT for anxiety, and scheduled phone-free time.',
    source: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7013598/',
  },
  {
    title: 'Hippopotomonstrosesquipedaliophobia',
    short: 'Fear of long words',
    emoji: '📝',
    accent: 'word',
    quote: 'Long medical terms still make my brain freeze during exams.',
    details:
      'This phobia is a fear of long words, often linked to anxiety about reading or public speaking. Despite its ironic length, it is a real source of discomfort for some people.',
    causes: 'Learning challenges, social anxiety, or distressing reading experiences.',
    treatments: 'Supportive practice with long words, CBT, and confidence-building methods.',
    source: 'https://www.ncbi.nlm.nih.gov',
  },
  {
    title: 'Acrophobia',
    short: 'Fear of heights',
    emoji: '🧗',
    accent: 'height',
    quote: 'Standing on a balcony makes my body freeze and my heart race.',
    details:
      'Acrophobia is a fear of heights that can lead to dizziness, panic, and avoidance of tall buildings or bridges.',
    causes: 'A combination of genetics and past traumatic height experiences.',
    treatments: 'Exposure therapy, virtual reality desensitization, and balance training.',
    source: 'https://www.psychiatry.org',
  },
  {
    title: 'Ablutophobia',
    short: 'Fear of bathing or washing',
    emoji: '🛁',
    accent: 'wash',
    quote: 'After slipping in the bath as a child, I avoided showers for weeks.',
    details:
      'Ablutophobia can lead to avoidance of bathing and severe hygiene issues. It is often rooted in sensory sensitivities or traumatic water-related events.',
    causes: 'Childhood trauma around water, contamination anxiety, or sensory challenges.',
    treatments: 'Gradual exposure, occupational therapy, and CBT.',
    source: 'https://www.mentalhealth.org',
  },
];

function Home() {
  const [selected, setSelected] = React.useState(null);

  React.useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setSelected(null);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Curious • Strange • Unexpected</p>
          <h1>Weirdest Phobias in the World</h1>
          <p className="hero-text">
            A compelling guide to unusual fears, how the brain creates them, and how people move toward recovery.
          </p>
          <div className="hero-actions">
            <a href="#gallery" className="btn btn-primary">Explore phobias</a>
            <a href="#research" className="btn btn-secondary">Learn the science</a>
          </div>
        </div>

        <div className="hero-card" aria-label="Featured phobia preview">
          <div className="hero-card-badge">Featured</div>
          <h2>Arachibutyrophobia</h2>
          <p>Fear of peanut butter sticking to the roof of the mouth, a vivid example of how everyday sensations can become overwhelming.</p>
          <div className="hero-visual">
            <span>🥜</span>
            <span>🛑</span>
            <span>😬</span>
          </div>
        </div>
      </header>

      <main>
        <section className="info-block" id="brain">
          <div className="section-heading">
            <p className="eyebrow">Brain Science</p>
            <h2>How Does the Brain Create Fear?</h2>
          </div>
          <p>
            Fear is controlled mainly by the brain's emotional system. The amygdala detects possible danger, activates the fear response, and sends signals that trigger physical reactions.
          </p>
          <ul className="feature-list">
            <li><strong>Amygdala</strong> — Detects threats and triggers the fear response.</li>
            <li><strong>Emotion system</strong> — Shapes how fear is formed and stored.</li>
            <li><strong>Learning</strong> — Even rare fears follow the same neurobiological pathway as common ones.</li>
          </ul>
        </section>

        <section className="section-block" id="research">
          <div className="section-heading">
            <p className="eyebrow">Research Highlights</p>
            <h2>What science says about weird phobias</h2>
          </div>
          <ul className="research-list">
            <li><strong>Nomophobia</strong> — Most studied weird phobia today.</li>
            <li>
              <strong>Rodríguez-García et al. (2020)</strong>: systematic review covering objectives, methods, and study variables.
              <a href="https://www.mdpi.com/618812" target="_blank" rel="noreferrer">Read more</a>
            </li>
            <li>
              <strong>Al-Mamun et al. (2025)</strong>: meta-analysis of 43 studies (n=36,656) with prevalence near 94%.
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7013598/" target="_blank" rel="noreferrer">Read more</a>
            </li>
            <li>
              <strong>Fear conditioning</strong> — the amygdala is central to how specific phobias form and persist.
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7013598/" target="_blank" rel="noreferrer">Read study</a>
            </li>
            <li>Rare phobias often rely on case reports and are linked to trauma or learned associations.</li>
            <li>Key insight: unusual phobias are built on the same neural systems as everyday fears.</li>
          </ul>
        </section>

        <section className="stats" id="facts">
          <article>
            <strong>100+</strong>
            <span>Recognized phobias</span>
          </article>
          <article>
            <strong>94%</strong>
            <span>Nomophobia prevalence in some samples</span>
          </article>
          <article>
            <strong>3</strong>
            <span>Core treatments: Exposure, CBT, medication</span>
          </article>
        </section>

        <section id="objectives" className="objectives">
          <div className="section-heading">
            <p className="eyebrow">Objectives</p>
            <h2>What this site aims to do</h2>
          </div>
          <p>
            Introduce rare phobias, explain their neurobiology and impacts, and point visitors to help, science-backed treatments, and empathetic understanding.
          </p>
        </section>

        <section id="team" className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Team</p>
            <h2>Who built this guide</h2>
          </div>
          <p>
            This site was created by a small team of storytellers, designers, and mental health advocates who wanted to explain unusual fears with empathy and evidence.
          </p>
          <ul className="feature-list">
            <li><strong>Research lead:</strong> collected phobia case studies and science-backed resources.</li>
            <li><strong>Design lead:</strong> built a calm, readable layout for sensitive content.</li>
            <li><strong>Content lead:</strong> wrote accessible explanations and practical guidance.</li>
          </ul>
        </section>

        <section id="gallery" className="gallery-section">
          <div className="section-heading">
            <p className="eyebrow">Gallery</p>
            <h2>Strange fears, humanized</h2>
          </div>

          <div className="card-grid">
            {phobias.map((item) => (
              <article
                className={`phobia-card ${item.accent}`}
                key={item.title}
                onClick={() => setSelected(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelected(item)}
              >
                <div className="card-icon">{item.emoji}</div>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
                <blockquote>“{item.quote}”</blockquote>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Causes, Impacts & Treatments</p>
            <h2>Why these phobias matter</h2>
          </div>
          <div className="feature-grid">
            <div>
              <h4>Causes</h4>
              <ul>
                <li>Trauma, such as a choking incident for arachibutyrophobia.</li>
                <li>Genetics and family history.</li>
                <li>Learned behavior and modern influences like smartphone dependency.</li>
              </ul>
            </div>
            <div>
              <h4>Impacts</h4>
              <ul>
                <li>Social isolation and avoidance of daily activities.</li>
                <li>Physical symptoms like panic, sweating, and racing heart.</li>
                <li>Lowered quality of life, school/work issues, and hygiene struggles.</li>
              </ul>
            </div>
            <div>
              <h4>Treatments</h4>
              <ul>
                <li>Exposure Therapy: gradual, controlled confrontation with the fear.</li>
                <li>CBT: challenge irrational thoughts and replace them with healthier beliefs.</li>
                <li>Medication in severe cases, alongside professional support.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Real-Life Stories</p>
            <h2>Case studies and examples</h2>
          </div>
          <div className="story-grid">
            <article>
              <h4>Arachibutyrophobia</h4>
              <p>A person avoids peanut products after a choking scare, causing anxiety around shared meals.</p>
            </article>
            <article>
              <h4>Omphalophobia</h4>
              <p>An individual covers their belly button and avoids beaches due to intense disgust and fear.</p>
            </article>
            <article>
              <h4>Nomophobia</h4>
              <p>A student panics when the phone battery drops below 20%, impacting sleep and studies.</p>
            </article>
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Societal Context</p>
            <h2>Modern phobias and empathy</h2>
          </div>
          <ul className="research-list">
            <li>Technology creates new fears: nomophobia is linked to constant connectivity and FOMO.</li>
            <li>Social media amplifies awareness, especially among younger generations.</li>
            <li>Reducing stigma helps normalize mental health and validates phobias as disorders.</li>
            <li>Call to action: promote empathy, education, and support for those seeking help.</li>
          </ul>
        </section>
      </main>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close">
              ×
            </button>
            <div className="modal-header">
              <div className="card-icon-large">{selected.emoji}</div>
              <div>
                <h2>{selected.title}</h2>
                <p className="modal-sub">{selected.quote}</p>
              </div>
            </div>
            <div className="modal-body">
              <p>{selected.details}</p>
              <h4>Causes</h4>
              <p>{selected.causes}</p>
              <h4>Treatments</h4>
              <p>{selected.treatments}</p>
              <p className="source-link">
                Learn more: <a href={selected.source} target="_blank" rel="noreferrer">Source</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="page-shell">
        <nav className="topbar">
          <div className="brand">Weirdest Phobias</div>
          <div className="nav-links">
            <a href="/#objectives">Objectives</a>
            <a href="/#gallery">Phobias</a>
            <a href="/#brain">Fear</a>
            <a href="/#research">Research</a>
            <a href="/#team">Team</a>
            <NavLink to="/resources" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Resources</NavLink>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
