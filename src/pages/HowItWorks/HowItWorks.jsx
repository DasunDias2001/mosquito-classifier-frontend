import React from 'react';
import { Link } from 'react-router-dom';
import './HowItWorks.css';

const workflowSteps = [
  {
    number: '01',
    title: 'Capture a clear specimen image',
    body:
      'Users upload a focused image of an adult mosquito or larva. The app is designed for field and lab use, so the image can come from a desktop camera, phone, or saved local file.',
    details: ['JPG and PNG images', 'Adult mosquito route', 'Larvae identification route'],
  },
  {
    number: '02',
    title: 'Send the image to the FastAPI backend',
    body:
      'The React frontend wraps the selected file in FormData and sends it to the correct inference endpoint through Axios.',
    details: ['/predict for adult mosquitoes', '/larvae/identify for larvae', 'Multipart image upload'],
  },
  {
    number: '03',
    title: 'Prepare the image for model inference',
    body:
      'The backend normalizes the image into the model input format, then runs the trained classifier. Adult prediction separates Aedes aegypti from Aedes albopictus, while the larvae flow separates Aedes aegypti from Culex quinquefasciatus.',
    details: ['CNN-based image classification', 'Morphological feature learning', 'Confidence scoring'],
  },
  {
    number: '04',
    title: 'Return an interpretable result',
    body:
      'The frontend displays the predicted class, confidence value, probability bars, and species notes so users can understand both the answer and the strength of the prediction.',
    details: ['Predicted species', 'Probability distribution', 'Low-confidence warning'],
  },
  {
    number: '05',
    title: 'Support validation and improvement',
    body:
      'Verified samples and expert feedback can be used as ground truth for future model improvement, creating a practical surveillance workflow for Sri Lankan dengue vector control.',
    details: ['Expert review', 'Annotated samples', 'Model retraining loop'],
  },
];

const adultSpecies = [
  {
    name: 'Aedes aegypti',
    label: 'Adult mosquito',
    traits: ['Lyre-shaped thorax pattern', 'Primary dengue vector', 'Often found near homes'],
  },
  {
    name: 'Aedes albopictus',
    label: 'Adult mosquito',
    traits: ['Single central white stripe', 'Secondary dengue vector', 'Common in outdoor breeding sites'],
  },
];

const larvaeSpecies = [
  {
    name: 'Aedes aegypti',
    label: 'Larvae',
    traits: ['Shorter siphon', 'Clean artificial containers', 'Early warning for dengue risk'],
  },
  {
    name: 'Culex quinquefasciatus',
    label: 'Larvae',
    traits: ['Longer slender siphon', 'Stagnant or polluted water', 'Vector for other diseases'],
  },
];

const stackItems = [
  {
    title: 'Frontend',
    body: 'React, React Router, Axios, reusable upload and result components, and responsive CSS.',
  },
  {
    title: 'Backend API',
    body: 'FastAPI service expected at localhost:8000 with health, model info, adult prediction, and larvae endpoints.',
  },
  {
    title: 'AI Model',
    body: 'Image classification model using convolutional neural network concepts for visual feature extraction.',
  },
  {
    title: 'Public Health Use',
    body: 'Designed to help researchers, lab staff, and field officers identify target vectors quickly.',
  },
];

function HowItWorks() {
  return (
    <div className="how-it-works-page">
      <section className="how-hero">
        <div className="how-hero-content">
          <p className="eyebrow">Dengue vector identification workflow</p>
          <h1>How MosquitoAI classifies mosquito and larvae images</h1>
          <p className="how-hero-copy">
            This page explains the complete project flow: image upload, FastAPI transfer,
            CNN-based classification, result display, and expert validation for improving
            dengue mosquito surveillance in Sri Lanka.
          </p>
          <div className="how-hero-actions">
            <Link to="/predict" className="btn btn-primary">
              Adult prediction
            </Link>
            <Link to="/larvae" className="btn btn-secondary">
              Larvae identification
            </Link>
          </div>
        </div>

        <div className="hero-summary-panel" aria-label="Project summary">
          <div>
            <span className="summary-value">2</span>
            <span className="summary-label">adult Aedes species</span>
          </div>
          <div>
            <span className="summary-value">2</span>
            <span className="summary-label">larvae classes</span>
          </div>
          <div>
            <span className="summary-value">API</span>
            <span className="summary-label">FastAPI inference layer</span>
          </div>
        </div>
      </section>

      <section className="diagram-section">
        <div className="section-heading">
          <p className="eyebrow">System diagram</p>
          <h2>End-to-end classification pipeline</h2>
          <p>
            The diagram summarizes the practical workflow: target species, user-uploaded
            images, backend inference, CNN analysis, result validation, and deployment for
            field or laboratory use.
          </p>
        </div>
        <figure className="diagram-frame">
          <img
            src="/how-it-works-diagram.png"
            alt="Dengue mosquito species identification workflow using AI"
          />
        </figure>
      </section>

      <section className="workflow-section">
        <div className="section-heading">
          <p className="eyebrow">Workflow</p>
          <h2>What happens after a user uploads an image</h2>
        </div>

        <div className="workflow-list">
          {workflowSteps.map((step) => (
            <article className="workflow-card" key={step.number}>
              <div className="workflow-number">{step.number}</div>
              <div className="workflow-content">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <ul>
                  {step.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="species-section">
        <div className="section-heading">
          <p className="eyebrow">Classification targets</p>
          <h2>Species and life stages covered by the app</h2>
        </div>

        <div className="species-columns">
          <div className="species-group">
            <div className="group-header">
              <span>Adult mosquito model</span>
              <Link to="/predict">Open adult tool</Link>
            </div>
            {adultSpecies.map((species) => (
              <article className="species-detail-card" key={species.name}>
                <p>{species.label}</p>
                <h3>{species.name}</h3>
                <ul>
                  {species.traits.map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="species-group">
            <div className="group-header">
              <span>Larvae identification model</span>
              <Link to="/larvae">Open larvae tool</Link>
            </div>
            {larvaeSpecies.map((species) => (
              <article className="species-detail-card" key={species.name}>
                <p>{species.label}</p>
                <h3>{species.name}</h3>
                <ul>
                  {species.traits.map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="architecture-section">
        <div className="section-heading">
          <p className="eyebrow">Architecture</p>
          <h2>Project structure behind this page</h2>
        </div>

        <div className="architecture-grid">
          {stackItems.map((item) => (
            <article className="architecture-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>

        <div className="endpoint-panel">
          <h3>API endpoints used by the frontend</h3>
          <div className="endpoint-grid">
            <code>GET /</code>
            <span>Backend health check</span>
            <code>POST /predict</code>
            <span>Adult mosquito species prediction</span>
            <code>POST /larvae/identify</code>
            <span>Larvae species identification</span>
            <code>GET /model-info</code>
            <span>Adult model metadata</span>
            <code>GET /larvae/model-info</code>
            <span>Larvae model metadata</span>
            <code>GET /larvae/classes</code>
            <span>Larvae class information</span>
          </div>
        </div>
      </section>

      <section className="quality-section">
        <div className="quality-content">
          <p className="eyebrow">Result quality</p>
          <h2>How to get reliable predictions</h2>
          <p>
            The model can only classify what the image makes visible. Clear lighting,
            close framing, and visible body markings or larvae siphon structure matter more
            than decorative backgrounds.
          </p>
        </div>
        <div className="quality-checklist">
          <span>Use a sharp, well-lit image</span>
          <span>Keep the specimen centered and in focus</span>
          <span>Show thorax markings for adult mosquitoes</span>
          <span>Show siphon and body shape for larvae</span>
          <span>Upload another image if confidence is low</span>
        </div>
      </section>

      <section className="how-cta">
        <h2>Ready to test the workflow?</h2>
        <p>Choose the correct tool for your specimen and upload a clear image.</p>
        <div className="how-cta-actions">
          <Link to="/predict" className="btn btn-primary">
            Classify adult mosquito
          </Link>
          <Link to="/larvae" className="btn btn-secondary">
            Identify larvae
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HowItWorks;
