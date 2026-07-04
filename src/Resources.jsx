import React from 'react';
import { Link } from 'react-router-dom';

function Resources() {
  const assignmentPdfId = '1ZDv-ZkPWwMvHQDdsBiW49gaOis1EeFIm';
  const assignmentPdfUrl = `https://drive.google.com/file/d/${assignmentPdfId}/view?usp=sharing`;
  const assignmentPdfEmbedUrl = `https://drive.google.com/file/d/${assignmentPdfId}/preview`;

  return (
    <main className="resources-page">
      <section className="section-block resources-hero">
        <div className="section-heading">
          <p className="eyebrow">Resources & Help</p>
          <h2>Find support, learn more, and take action</h2>
        </div>
        <p>
          This page brings together trusted research, practical support options, and a contact guide for anyone affected by phobias.
        </p>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Assignment PDF</p>
          <h2>View your uploaded assignment</h2>
        </div>
        <p>
          Your assignment PDF is embedded here using the Google Drive preview link. If the file does not appear, make sure sharing is set to “Anyone with the link”.
        </p>
        <div className="pdf-actions">
          <a href={assignmentPdfUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Open PDF in Google Drive</a>
        </div>
        <div className="pdf-viewer-card">
          <iframe
            title="Assignment PDF"
            src={assignmentPdfEmbedUrl}
            className="pdf-frame"
            allow="autoplay"
          />
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Trusted sources</p>
          <h2>Further reading from reputable organizations</h2>
        </div>
        <ul className="resource-list">
          <li><a href="https://www.nimh.nih.gov" target="_blank" rel="noreferrer">National Institute of Mental Health (NIMH)</a></li>
          <li><a href="https://www.apa.org/topics/anxiety" target="_blank" rel="noreferrer">American Psychological Association — Anxiety</a></li>
          <li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7013598/" target="_blank" rel="noreferrer">Nomophobia meta-analysis</a></li>
          <li><a href="https://www.psychiatry.org" target="_blank" rel="noreferrer">American Psychiatric Association</a></li>
        </ul>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Help options</p>
          <h2>How to get support</h2>
        </div>
        <ul className="feature-list">
          <li>Seek a licensed therapist or counselor who specializes in anxiety disorders.</li>
          <li>Ask about exposure therapy, cognitive behavioral therapy, or mindfulness-based treatment.</li>
          <li>Use trusted mental health hotlines if you need immediate support.</li>
          <li>Share your experience with a support group or trusted friend to reduce stigma.</li>
        </ul>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Contact</p>
          <h2>Reach out for help</h2>
        </div>
        <div className="contact-card">
          <p>If you or someone you know is struggling with a phobia, contact a local mental health professional or use an online therapy platform.</p>
          <ul>
            <li>Email: <a href="mailto:support@weirdestphobias.com">support@weirdestphobias.com</a></li>
            <li>Help line: <strong>+1 (800) 555-0199</strong></li>
            <li>Website: <a href="https://www.mentalhealth.org" target="_blank" rel="noreferrer">mentalhealth.org</a></li>
          </ul>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Back to site</p>
          <h2>Continue exploring</h2>
        </div>
        <Link to="/" className="btn btn-primary">Return to home</Link>
      </section>
    </main>
  );
}

export default Resources;
