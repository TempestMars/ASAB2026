type Recording = {
  title: string;
  eyebrow: string;
  description?: string;
  video: string;
  poster: string;
  tone: 'control' | 'spatial' | 'social' | 'kinematic';
  badge?: string;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

function publicAsset(path: string) {
  return `${basePath}${path}`;
}

const treatments: Recording[] = [
  {
    title: 'Control',
    eyebrow: 'Control play environment',
    description: 'Long–Evans partner · three layers · unlimited layer height',
    video: '/media/treatment-control.mp4',
    poster: '/media/treatment-control.jpg',
    tone: 'control',
  },
  {
    title: 'Spatial-',
    eyebrow: 'Reduced spatial complexity',
    description: 'Long–Evans partner · one layer · unlimited layer height',
    video: '/media/treatment-spatial.mp4',
    poster: '/media/treatment-spatial.jpg',
    tone: 'spatial',
  },
  {
    title: 'social-',
    eyebrow: 'Altered social experience',
    description: 'F-344 partner · three layers · unlimited layer height',
    video: '/media/treatment-social.mp4',
    poster: '/media/treatment-social.jpg',
    tone: 'social',
  },
  {
    title: 'Kinematic-',
    eyebrow: 'Altered play repertoire',
    description: 'Long–Evans partner · three layers · 2.5 / 3 / 3.5 cm heights',
    video: '/media/treatment-kinematic.mp4',
    poster: '/media/treatment-kinematic.jpg',
    tone: 'kinematic',
  },
];

const memoryRecordings: Recording[] = [
  {
    title: 'Training',
    eyebrow: 'Hole-board task',
    description: 'Daily training with fixed baited locations. Red circles identify the four baited locations.',
    video: '/media/spatial-memory-training.mp4',
    poster: '/media/spatial-memory-training.jpg',
    tone: 'spatial',
    badge: '2× speed',
  },
  {
    title: 'Testing',
    eyebrow: 'Recall / retention',
    description: 'A testing trial after the retention interval. Red circles identify the same four baited locations.',
    video: '/media/spatial-memory-testing.mp4',
    poster: '/media/spatial-memory-testing.jpg',
    tone: 'kinematic',
    badge: '4× speed',
  },
];

const socialRecordings: Recording[] = [
  {
    title: 'Play',
    eyebrow: 'Social interaction',
    description: 'An example of play behaviour during the observation.',
    video: '/media/allogrooming-play.mp4',
    poster: '/media/allogrooming-play.jpg',
    tone: 'social',
  },
  {
    title: 'Fighting',
    eyebrow: 'Social interaction',
    description: 'An example of fighting behaviour during the observation.',
    video: '/media/allogrooming-fighting.mp4',
    poster: '/media/allogrooming-fighting.jpg',
    tone: 'kinematic',
  },
];

function RecordingCard({ recording }: { recording: Recording }) {
  return (
    <article className={`video-card video-card--${recording.tone}`}>
      <div className="video-card__header">
        <div>
          <p className="video-card__type">{recording.eyebrow}</p>
          <h3>{recording.title}</h3>
        </div>
        {recording.badge ? (
          <div className="badges">
            <span className="badge badge--accent">{recording.badge}</span>
          </div>
        ) : null}
      </div>
      <video
        controls
        playsInline
        preload="none"
        poster={publicAsset(recording.poster)}
        aria-label={`${recording.title} experiment recording`}
      >
        <source src={publicAsset(recording.video)} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      {recording.description ? (
        <div className="video-card__copy">
          <p>{recording.description}</p>
        </div>
      ) : null}
    </article>
  );
}

function SectionHeading({
  number,
  kicker,
  title,
  note,
}: {
  number: string;
  kicker: string;
  title: string;
  note: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      <p className="section-note">{note}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="hero">
        <nav className="topbar" aria-label="Page sections">
          <span className="topbar__brand">Play &amp; development</span>
          <div className="topbar__links">
            <a href="#treatments">Treatments</a>
            <a href="#tasks">Tasks</a>
            <a href="#takeaways">Takeaways</a>
          </div>
        </nav>

        <div className="hero__inner">
          <p className="eyebrow">ASAB/ECBB 2026 Poster · Sample recordings</p>
          <h1>
            How to play matters:
            <span className="title-detail">
              <span className="spatial-text">spatial</span>,{' '}
              <span className="social-text">social</span>, and{' '}
              <span className="kinematic-text">kinematic</span> aspects of play in rat development
            </span>
          </h1>
          <p className="authors">Quanxiao Liu &amp; Marek Špinka</p>

          <div className="hero__actions">
            <a className="primary-link" href="#treatments">
              Explore recordings <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="color-rail" aria-hidden="true">
          <span className="color-rail__control" />
          <span className="color-rail__spatial" />
          <span className="color-rail__social" />
          <span className="color-rail__kinematic" />
        </div>
      </header>

      <section className="content-section" id="treatments">
        <SectionHeading
          number="01"
          kicker="Treatment"
          title="Four play environments"
          note="The poster’s color key is used throughout this page."
        />

        <div className="treatment-key" aria-label="Treatment color key">
          {treatments.map((treatment) => (
            <span className={`key-chip key-chip--${treatment.tone}`} key={treatment.title}>
              <i aria-hidden="true" /> {treatment.title}
            </span>
          ))}
        </div>

        <div className="video-grid">
          {treatments.map((recording) => <RecordingCard recording={recording} key={recording.title} />)}
        </div>
      </section>

      <div className="paper-divider" aria-hidden="true" />

      <section className="content-section content-section--black" id="tasks">
        <SectionHeading
          number="02"
          kicker="Motor competence"
          title="Beam walking"
          note="A short trial showing foot slips while crossing the beam."
        />

        <div className="feature-layout">
          <RecordingCard
            recording={{
              title: 'Trial with slips',
              eyebrow: 'Beam-walking test',
              video: '/media/beam-walking-slips.mp4',
              poster: '/media/beam-walking-slips.jpg',
              tone: 'control',
            }}
          />
        </div>
      </section>

      <section className="content-section content-section--tinted content-section--black">
        <SectionHeading
          number="03"
          kicker="Spatial memory"
          title="Training and testing"
          note="Long trials are accelerated; playback speed is shown on each card."
        />

        <div className="annotation-key">
          <span aria-hidden="true" />
          <p><strong>Baited locations</strong> are outlined in red throughout both recordings.</p>
        </div>

        <div className="video-grid">
          {memoryRecordings.map((recording) => <RecordingCard recording={recording} key={recording.title} />)}
        </div>
      </section>

      <section className="content-section content-section--black">
        <SectionHeading
          number="04"
          kicker="Social behaviour"
          title="Play and fighting"
          note="Examples from the social-interaction observation."
        />

        <div className="video-grid">
          {socialRecordings.map((recording) => <RecordingCard recording={recording} key={recording.title} />)}
        </div>
      </section>

      <section className="takeaways" id="takeaways">
        <div className="takeaways__inner">
          <p className="eyebrow">Discussion</p>
          <h2>What the experiment suggests</h2>
          <div className="takeaway-grid">
            <p className="takeaway takeaway--kinematic">
              <strong>Kinematic-</strong> has a general effect on development.
            </p>
            <p className="takeaway takeaway--mixed">
              <strong>Spatial-</strong> and <strong>social-</strong> have domain-specific effects.
            </p>
            <p className="takeaway takeaway--control">
              Males are more affected by suboptimal play experience than females.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <div>
          <strong>Quanxiao Liu</strong>
          <span>Charles University · Czech University of Life Sciences Prague</span>
        </div>
        <a href="mailto:quanxiao.liu@outlook.com">quanxiao.liu@outlook.com</a>
      </footer>
    </main>
  );
}
