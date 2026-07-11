import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Resources from './Resources';

const imageModules = import.meta.glob('./assets/phobias/*', {
  eager: true,
  import: 'default',
});

function getImageUrl(slug) {
  if (!slug) return null;

  const normalizedSlug = slug.toLowerCase();
  const match = Object.entries(imageModules).find(([assetPath]) => {
    const fileName = assetPath
      .replace(/^\.\/assets\/phobias\//, '')
      .split('.')[0]
      .toLowerCase();
    return fileName === normalizedSlug;
  });

  return match ? match[1] : null;
}

const phobias = [
  {
    title: 'Arachibutyrophobia',
    short: 'Fear of peanut butter sticking to the roof of the mouth',
    emoji: '🥜',
    accent: 'peanut',
    imageSlug: 'arachibutyrophobia',
    imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=900&q=80',
    quote: 'A childhood choking scare made me avoid peanut desserts forever.',
    details:
      'Arachibutyrophobia is an intense fear that peanut butter will stick to the roof of the mouth. Symptoms include avoidance of sticky foods, anxiety at mealtimes, and physiological reactions like sweating.',
    causes: 'Often linked to a traumatic choking incident or a strong gag reflex associated with sticky textures.',
    treatments: 'Gradual exposure therapy, sensory reconditioning, and therapist-guided breathing techniques.',
    source: 'https://www.verywellmind.com/arachibutyrophobia-2671777',
  },
  {
    title: 'Coulrophobia',
    short: 'Fear of clowns',
    emoji: '🤡',
    accent: 'clown',
    imageSlug: 'coulrophobia',
    imageUrl: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=900&q=80',
    quote: 'One circus trip left me unable to watch any clowns on TV.',
    details:
      'Coulrophobia is the fear of clowns and exaggerated faces. It often stems from unsettling encounters or scary media depictions, and it can cause avoidance of parties and performances.',
    causes: 'Traumatic childhood experiences, disturbing images, or the unpredictability of masked expressions.',
    treatments: 'CBT, gradual exposure to friendly clown imagery, and relaxation exercises.',
    source: 'https://my.clevelandclinic.org/health/diseases/21835-coulrophobia-fear-of-clowns',
  },
  {
    title: 'Xanthophobia',
    short: 'Fear of the color yellow',
    emoji: '💛',
    accent: 'yellow',
    imageSlug: 'xanthophobia',
    imageUrl: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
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
    imageSlug: 'nomophobia',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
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
    imageSlug: 'hippopotomonstrosesquipedaliophobia',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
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
    imageSlug: 'acrophobia',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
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
    imageSlug: 'ablutophobia',
    imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    quote: 'After slipping in the bath as a child, I avoided showers for weeks.',
    details:
      'Ablutophobia can lead to avoidance of bathing and severe hygiene issues. It is often rooted in sensory sensitivities or traumatic water-related events.',
    causes: 'Childhood trauma around water, contamination anxiety, or sensory challenges.',
    treatments: 'Gradual exposure, occupational therapy, and CBT.',
    source: 'https://www.mentalhealth.org',
  },
];

const quizQuestions = [
  {
    id: 'cause',
    question: 'What is one common cause of phobias?',
    options: [
      { id: 'a', text: 'A sudden love for danger' },
      { id: 'b', text: 'A frightening experience or learned fear' },
      { id: 'c', text: 'Too much sunlight' },
    ],
    correctAnswer: 'b',
    explanation: 'Phobias often begin after a scary event, repeated exposure, or a learned response from family or culture.',
  },
  {
    id: 'treatment',
    question: 'Which treatment is commonly used for phobias?',
    options: [
      { id: 'a', text: 'Exposure therapy' },
      { id: 'b', text: 'Sleeping all day' },
      { id: 'c', text: 'Ignoring the fear completely' },
    ],
    correctAnswer: 'a',
    explanation: 'Exposure therapy helps people face their fear gradually in a safe and supportive way.',
  },
  {
    id: 'support',
    question: 'What can help someone with a phobia?',
    options: [
      { id: 'a', text: 'Empathy and professional support' },
      { id: 'b', text: 'Making fun of the fear' },
      { id: 'c', text: 'Avoiding all discussion' },
    ],
    correctAnswer: 'a',
    explanation: 'Supportive conversations and evidence-based treatment can reduce fear and improve daily life.',
  },
  {
    id: 'symptoms',
    question: 'Which of these is a common physical symptom of a phobia?',
    options: [
      { id: 'a', text: 'Rapid heartbeat' },
      { id: 'b', text: 'Extra energy' },
      { id: 'c', text: 'Improved focus' },
    ],
    correctAnswer: 'a',
    explanation: 'Phobias can trigger anxiety symptoms such as a racing heart, sweating, or trembling.',
  },
  {
    id: 'modern',
    question: 'What is an example of a modern phobia discussed on this site?',
    options: [
      { id: 'a', text: 'Nomophobia' },
      { id: 'b', text: 'Fear of clocks' },
      { id: 'c', text: 'Fear of snow' },
    ],
    correctAnswer: 'a',
    explanation: 'Nomophobia is the fear of being without a mobile phone or network connection.',
  },
];

const faqItems = [
  {
    question: 'What causes phobias?',
    answer: 'Phobias can be caused by frightening experiences, learned behavior, family patterns, and sometimes genetic predispositions. They are real anxiety conditions rather than simple quirks.',
  },
  {
    question: 'Can phobias be treated?',
    answer: 'Yes. Therapies such as cognitive behavioral therapy and gradual exposure are effective, especially when they are guided by a trained professional.',
  },
  {
    question: 'How can someone help a person with a phobia?',
    answer: 'The best support is patience, empathy, and encouragement to seek professional help. Avoid mocking the fear and focus on safe, gradual coping strategies.',
  },
  {
    question: 'Are phobias the same as being cautious?',
    answer: 'No. A phobia is an intense, persistent fear that can feel overwhelming and lead to avoidance, even when the trigger is not truly dangerous.',
  },
  {
    question: 'Can phobias affect daily life?',
    answer: 'Yes. Some people avoid school, work, travel, social situations, or normal routines because the fear becomes too strong to manage alone.',
  },
  {
    question: 'Is it okay to ask for help?',
    answer: 'Absolutely. Seeking help from a therapist, counselor, or doctor is a healthy and responsible step when a phobia interferes with daily life.',
  },
];

function QuizPage() {
  const [answers, setAnswers] = React.useState({});
  const [submitted, setSubmitted] = React.useState(false);

  const score = React.useMemo(() => {
    return quizQuestions.reduce((total, question) => {
      return total + (answers[question.id] === question.correctAnswer ? 1 : 0);
    }, 0);
  }, [answers]);

  return (
    <section className="resources-page">
      <div className="section-heading">
        <p className="eyebrow">Interactive Quiz</p>
        <h2>Test your knowledge about weird phobias</h2>
      </div>
      <p className="hero-text">
        This short quiz makes learning about phobias simple, clear, and engaging for students and visitors.
      </p>

      <div className="quiz-list">
        {quizQuestions.map((question) => {
          const selectedAnswer = answers[question.id];
          const isCorrect = selectedAnswer === question.correctAnswer;

          return (
            <article key={question.id} className="quiz-card">
              <h3>{question.question}</h3>
              <div className="quiz-options">
                {question.options.map((option) => {
                  const isSelected = selectedAnswer === option.id;
                  return (
                    <button
                      key={option.id}
                      className={`quiz-option ${isSelected ? 'selected' : ''}`}
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [question.id]: option.id }));
                        setSubmitted(false);
                      }}
                    >
                      {option.text}
                    </button>
                  );
                })}
              </div>
              {submitted && selectedAnswer && (
                <p className={`quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
                  {isCorrect ? 'Correct!' : `Not quite. ${question.explanation}`}
                </p>
              )}
            </article>
          );
        })}
      </div>

      <div className="quiz-actions">
        <button className="btn btn-primary" onClick={() => setSubmitted(true)}>Check answers</button>
        <button className="btn btn-secondary" onClick={() => {
          setAnswers({});
          setSubmitted(false);
        }}>Clear answers</button>
      </div>

      {submitted && (
        <div className="quiz-result">
          <h3>Your score: {score} / {quizQuestions.length}</h3>
          <p>{score === quizQuestions.length ? 'Excellent work — you know your phobias well.' : 'Nice effort — keep exploring the site to learn more.'}</p>
          {score === quizQuestions.length && (
            <div className="badge-unlock">
              <div className="badge-icon">🏆</div>
              <h4>Phobia Master Badge Unlocked!</h4>
              <p>You've mastered the research on this site.</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function FaqPage() {
  const [openIndex, setOpenIndex] = React.useState(0);

  return (
    <section className="resources-page">
      <div className="section-heading">
        <p className="eyebrow">Frequently Asked Questions</p>
        <h2>Helpful answers about phobias</h2>
      </div>
      <p className="hero-text">
        These answers cover the most common questions visitors ask about causes, treatment, and support.
      </p>

      <div className="faq-list">
        {faqItems.map((item, index) => (
          <article key={item.question} className="faq-card">
            <button className="faq-question" onClick={() => setOpenIndex(openIndex === index ? -1 : index)}>
              <span>{item.question}</span>
              <span>{openIndex === index ? '−' : '+'}</span>
            </button>
            {openIndex === index && <p className="faq-answer">{item.answer}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

function RelaxationCorner() {
  const [phase, setPhase] = React.useState('Inhale');

  React.useEffect(() => {
    const interval = setInterval(() => {
      setPhase(prev => (prev === 'Inhale' ? 'Exhale' : 'Inhale'));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-block breathing-section">
      <div className="section-heading">
        <p className="eyebrow">Relaxation Corner</p>
        <h2>Mindful Breathing</h2>
      </div>
      <p className="hero-text">
        Take a moment to manage anxiety. Follow the bubble to pace your breathing.
      </p>
      <div className="breathing-container">
        <div className={`breathing-bubble ${phase.toLowerCase()}`}>
          <span className="breathing-text">{phase}</span>
        </div>
      </div>
    </section>
  );
}

function Home() {
  const [selected, setSelected] = React.useState(null);
  const [selectedImage, setSelectedImage] = React.useState(null);
  const [showBackToTop, setShowBackToTop] = React.useState(false);
  const pamNoteImage = getImageUrl('pam note');

  React.useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') {
        setSelected(null);
        setSelectedImage(null);
      }
    }

    function onScroll() {
      setShowBackToTop(window.scrollY > 320);
    }

    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Curious • Strange • Unexpected</p>
          <h1>Weirdest Phobias in the World</h1>
          <p className="hero-text">
            A refined guide to unusual fears, how the brain creates them, and how people can move toward comfort, understanding, and recovery.
          </p>
          <div className="hero-actions">
            <a href="#gallery" className="btn btn-primary">Explore phobias</a>
            <a href="#research" className="btn btn-secondary">Learn the science</a>
          </div>
          <p className="hero-note">
            Phobias are intense, persistent fears tied to specific objects, situations, or experiences. With support and treatment, many people learn to manage them successfully.
          </p>
        </div>

        <div className="hero-card">
          <span className="hero-card-badge">Research overview</span>
          <h2>Psychology, neurology, and lived experience</h2>
          <p>Each phobia is explored through symptoms, causes, and recovery pathways in a clear academic format.</p>
          <div className="hero-visual" aria-hidden="true">
            <span>🧠</span>
            <span>📘</span>
            <span>🩺</span>
          </div>
        </div>
      </header>

      <main>

        <section id="objectives" className="objectives">
          <div className="section-heading">
            <p className="eyebrow">Objectives</p>
            <h2>What this site aims to do</h2>
          </div>
          <p>
            Introduce rare phobias, explain their neurobiology and impacts, and point visitors to help, science-backed treatments, and empathetic understanding.
          </p>
        </section>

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
          <div className="feature-grid">
            <article className="citation-card">
              <strong>Clinical recognition</strong>
              <span>Phobias are recognized as anxiety-related conditions and can significantly affect daily functioning.</span>
            </article>
            <article className="citation-card">
              <strong>Common symptom profile</strong>
              <span>Symptoms often include panic, sweating, trembling, nausea, dizziness, and a strong urge to escape.</span>
            </article>
            <article className="citation-card">
              <strong>Evidence-based treatment</strong>
              <span>Exposure therapy, CBT, and supportive care are widely recommended for helping people manage fear.</span>
            </article>
          </div>
          <ul className="research-list">
            <li><strong>Rodríguez-García et al. (2020)</strong>: systematic review covering objectives, methods, and study variables.
              <a href="https://www.mdpi.com/618812" target="_blank" rel="noreferrer"> Read more</a>
            </li>
            <li><strong>Al-Mamun et al. (2025)</strong>: meta-analysis of 43 studies (n=36,656) with prevalence near 94% for nomophobia.
              <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7013598/" target="_blank" rel="noreferrer"> Read more</a>
            </li>
            <li><strong>Evidence supports treatment</strong>: gradual exposure and cognitive behavioral approaches are effective in reducing avoidance.</li>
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

        <section id="team" className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Team | Group 02</p>
            <h2>Who built this guide</h2>
          </div>
          <div className="group-photos-grid">
            {getImageUrl('group') && (
              <div className="group-photo-container">
                <img src={getImageUrl('group')} alt="Group Project Team" className="group-photo" />
              </div>
            )}
            {getImageUrl('group1') && (
              <div className="group-photo-container group1-container">
                <img src={getImageUrl('group1')} alt="Group Project Collaboration" className="group-photo group1-img" />
              </div>
            )}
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

        <section id="team-members" className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Team Members</p>
            <h2>Meet the contributors</h2>
          </div>
          <div className="team-members-grid">
            <div className="team-member-card">
              <strong>Sasindu Denuwan</strong>
            </div>
            <div className="team-member-card">
              <strong>Kaveesha Adithya</strong>
              
            </div>
            <div className="team-member-card">
              <strong>Tanashi Nawodya</strong>
              
            </div>
            <div className="team-member-card">
              <strong>Lihini Chami</strong>
              
            </div>
            <div className="team-member-card">
              <strong>Vihangi Udara</strong>
              
            </div>
            <div className="team-member-card">
              <strong>Hiruni Pubudika</strong>
              
            </div>
            <div className="team-member-card">
              <strong>Thirandi Tharumila</strong>
              
            </div>
            <div className="team-member-card">
              <strong>Ashan Udara</strong>
              
            </div>
            <div className="team-member-card">
              <strong>Vinuthi Mehansa</strong>
              
            </div>
          </div>
        </section>

        <section className="section-block" id="about">
          <div className="section-heading">
            <p className="eyebrow">Understanding Phobias</p>
            <h2>What a phobia really is</h2>
          </div>
          <div className="about-grid">
            <p>
              A phobia is an intense, persistent fear of a specific object, situation, or experience. What makes it different from ordinary caution is that the fear can feel overwhelming, even when the trigger is not objectively dangerous.
            </p>
            <ul className="feature-list">
              <li>Symptoms can include panic, rapid heartbeat, shaking, sweating, dizziness, nausea, and a strong urge to escape.</li>
              <li>Phobias may begin after a frightening experience, but they can also grow from learned reactions or family patterns.</li>
              <li>Treatment such as CBT and gradual exposure can help people face the fear safely and rebuild confidence.</li>
            </ul>
          </div>
        </section>

        <section className="section-block" id="details">
          <div className="section-heading">
            <p className="eyebrow">More Detail</p>
            <h2>How phobias affect people</h2>
          </div>
          <div className="detail-grid">
            <article className="detail-card">
              <h4>Common symptoms</h4>
              <p>People may feel severe anxiety, trembling, chest tightness, dizziness, nausea, a faster heartbeat, or a strong fear of fainting, losing control, or dying.</p>
            </article>
            <article className="detail-card">
              <h4>Common types</h4>
              <p>Phobias can be about animals, heights, flying, small spaces, blood, injections, social situations, or even everyday modern triggers such as being without a phone.</p>
            </article>
            <article className="detail-card">
              <h4>How support helps</h4>
              <p>Talking therapies such as CBT, gradual exposure, breathing exercises, and trusted support from friends or professionals can reduce avoidance and build confidence.</p>
            </article>
          </div>
          <p className="detail-note">
            If a phobia starts affecting work, school, relationships, or daily routines, it is a good idea to speak with a GP or licensed mental health professional.
          </p>
        </section>

        {pamNoteImage && (
          <section className="section-block" id="pam-note">
            <div className="section-heading">
              <p className="eyebrow">Leaflet</p>
              <h2>Click to view the image in full size</h2>
            </div>
            <div className="pam-note-card">
              <img
                src={pamNoteImage}
                alt="Leaflet"
                className="pam-note-thumb"
                onClick={() => setSelectedImage(pamNoteImage)}
              />
            </div>
          </section>
        )}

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
                <div className="card-icon">
                  {getImageUrl(item.imageSlug) ? (
                    <img src={getImageUrl(item.imageSlug) || item.imageUrl} alt={item.title} className="phobia-image" />
                  ) : (
                    item.emoji
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.short}</p>
                <blockquote>“{item.quote}”</blockquote>
                <div className="card-action">Click here for details</div>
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
            <p className="eyebrow">Explore More</p>
            <h2>Keep learning in a fun way</h2>
          </div>
          <div className="detail-grid">
            <article className="detail-card">
              <h4>Interactive quiz</h4>
              <p>Try a short multiple-choice quiz to test what you know about unusual phobias.</p>
              <NavLink to="/quiz" className="resource-link">Take the quiz →</NavLink>
            </article>
            <article className="detail-card">
              <h4>FAQ guide</h4>
              <p>Find clear answers to common questions about causes, treatments, and support.</p>
              <NavLink to="/faq" className="resource-link">Read the FAQ →</NavLink>
            </article>
            <article className="detail-card">
              <h4>Helpful resources</h4>
              <p>Visit trusted websites and support options for deeper reading and professional help.</p>
              <NavLink to="/resources" className="resource-link">Open resources →</NavLink>
            </article>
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

        <section className="section-block conclusion-section" id="conclusion">
          <div className="section-heading">
            <p className="eyebrow">Conclusion</p>
            <h2>Understanding fear is the first step toward compassion</h2>
          </div>
          <p>
            Phobias may seem unusual, but they are very real experiences that affect thoughts, feelings, and daily life. By learning about them with respect and curiosity, we can reduce stigma and support people who are trying to cope, recover, and feel safe again.
          </p>
        </section>

        <RelaxationCorner />
      </main>

      <footer className="site-footer">
        <p>© Copyright 2026 | ESOFT METRO CAMPUS | WEIRDEST PHOBIAS | GROUP 02</p>
      </footer>

      {showBackToTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          ↑ Top
        </button>
      )}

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
              <div className="card-icon-large">
                {getImageUrl(selected.imageSlug) ? (
                  <img src={getImageUrl(selected.imageSlug) || selected.imageUrl} alt={selected.title} className="phobia-image" />
                ) : (
                  selected.emoji
                )}
              </div>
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

      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedImage(null)} aria-label="Close image">
              ×
            </button>
            <img src={selectedImage} alt="Expanded view" className="image-modal-image" />
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  const [loading, setLoading] = React.useState(true);
  const [showPopup, setShowPopup] = React.useState(false);
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [isDarkMode, setIsDarkMode] = React.useState(() => {
    const saved = localStorage.getItem('dark-mode');
    return saved === 'true' ? true : false;
  });

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      // Show popup after preloader finishes
      setTimeout(() => setShowPopup(true), 500);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('dark-mode', isDarkMode);
  }, [isDarkMode]);

  return (
    <BrowserRouter>
      {loading && (
        <div className="preloader">
          <div className="preloader-content">
            <div className="preloader-visual">
              {getImageUrl('brain') && (
                <img src={getImageUrl('brain')} alt="Brain" className="preloader-brain-img" />
              )}
              <svg viewBox="0 0 100 100" className="neural-overlay-svg">
                <circle cx="50" cy="50" r="48" className="circle-orbit" />
                <circle cx="50" cy="50" r="42" className="circle-orbit-inner" />
              </svg>
            </div>
            <h1 className="preloader-title">Weirdest Phobias</h1>
            <p className="preloader-subtitle">Analyzing Neural Pathways...</p>
            <div className="loading-bar-container">
              <div className="loading-bar"></div>
            </div>
          </div>
        </div>
      )}

      <div className="scroll-progress-container">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }}></div>
      </div>

      {showPopup && getImageUrl('popup') && (
        <div className="image-modal" onClick={() => setShowPopup(false)}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowPopup(false)} aria-label="Close popup">
              ×
            </button>
            <img src={getImageUrl('popup')} alt="Welcome Popup" className="image-modal-image" />
          </div>
        </div>
      )}

      <div className={`page-shell ${loading ? 'hidden' : ''}`}>
        <div className="institution-banner">
          <div>
            <strong>ESOFT Metro Campus</strong>
            <span>Academic Assignment • Group 02</span>
          </div>
          <span>Psychology • Mental Health • Research-Based Learning</span>
        </div>
        <nav className="topbar">
          <div className="brand">
            {getImageUrl('phobia logo') && (
              <img src={getImageUrl('phobia logo')} alt="Logo" className="nav-logo" />
            )}
            Weirdest Phobias
          </div>
          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Home</NavLink>
            <a href="/#objectives">Objectives</a>
            <a href="/#gallery">Phobias</a>
            <a href="/#brain">Fear</a>
            <a href="/#research">Research</a>
            <NavLink to="/quiz" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Quiz</NavLink>
            <NavLink to="/faq" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>FAQ</NavLink>
            <NavLink to="/resources" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Resources</NavLink>
            <button
              className="theme-toggle"
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
