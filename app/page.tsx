type Recording = {
  title: string;
  eyebrow: string;
  description: string;
  note?: string;
  duration: string;
  video: string;
  poster: string;
  tone: 'control' | 'spatial' | 'social' | 'kinematic';
  badge?: string;
};

const treatments: Recording[] = [
  {
    title: 'Control',
    eyebrow: 'Play environment',
    description: 'Long–Evans partner · three layers · fixed layer heights',
    duration: '20 s',
    video: '/media/treatment-control.mp4',
    poster: '/media/treatment-control.jpg',
    tone: 'control',
  },
  {
    title: 'Spatial',
    eyebrow: 'Reduced spatial complexity',
    description: 'Long–Evans partner · one layer · fixed layer height',
    duration: '20 s',
    video: '/media/treatment-spatial.mp4',
    poster: '/media/treatment-spatial.jpg',
    tone: 'spatial',
  },
  {
    title: 'Social',
    eyebrow: 'Altered social experience',
    description: 'F-344 partner · three layers · fixed layer heights',
    duration: '35 s',
    video: '/media/treatment-social.mp4',
    poster: '/media/treatment-social.jpg',
    tone: 'social',
  },
  {
    title: 'Kinematic',
    eyebrow: 'Altered movement experience',
    description: 'Long–Evans partner · three layers · 2.5 / 3 / 3.5 cm heights',
    duration: '30 s',
    video: '/media/treatment-kinematic.mp4',
    poster: '/media/treatment-kinematic.jpg',
    tone: 'kinematic',
  },
];

const memoryRecordings: Recording[] = [
  {
    title: 'Training',
    eyebrow: 'Hole-board task',
    description: 'Daily training with fixed baited locations.',
    note: 'Red circles identify the four baited locations.',
    duration: '41 s',
    video: '/media/spatial-memory-training.mp4',
    poster: '/media/spatial-memory-training.jpg',
    tone: 'spatial',
    badge: '2× speed',
  },
  {
    title: 'Testing',
    eyebrow: 'Recall / retention',
    description: 'A testing trial after the retention interval.',
    note: 'Red circles identify the same four baited locations.',
    duration: '54 s',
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
    duration: '16 s',
    video: '/media/allogrooming-play.mp4',
    poster: '/media/allogrooming-play.jpg',
    tone: 'social',
  },
  {
    title: 'Fighting',
    eyebrow: 'Social interaction',
    description: 'An example of fighting behaviour during the observation.',
    duration: '10 s',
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
        <div className="badges">
          {recording.badge ? <span className="badge badge--accent">{recording.badge}</span> : null}
          <span className="badge">{recording.duration}</span>
        </div>
      </div>
      <video
        controls
        playsInline
        preload="none"
        poster={recording.poster}
        aria-label={`${recording.title} experiment recording`}
      >
        <source src={recording.video} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      <div className="video-card__copy">
        <p>{recording.description}</p>
        {recording.note ? <p className="recording-note">{recording.note}</p> : null}
      </div>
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
          <p className="eyebrow">Conference poster · Sample recordings</p>
          <h1>
            How rats play matters
            <span className="title-detail">
              <span className="spatial-text">spatial</span>,{' '}
              <span className="social-text">social</span>, and{' '}
              <span className="kinematic-text">kinematic</span> aspects of play
            </span>
          </h1>
          <p className="authors">Quanxiao Liu &amp; Marek Špinka</p>
          <p className="hero__summary">
            Watch short examples from an experiment testing how distinct aspects of play
            experience shape motor, cognitive, and social development in rats.
          </p>

          <div className="hero__actions">
            <a className="primary-link" href="#treatments">
              Explore recordings <span aria-hidden="true">↓</span>
            </a>
            <p><strong>9 silent videos</strong> · tap any image to play</p>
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

      <section className="content-section" id="tasks">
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
              description: 'A representative traversal from the motor-competence assessment.',
              note: 'Watch the hind paws as the rat moves along the beam.',
              duration: '10 s',
              video: '/media/beam-walking-slips.mp4',
              poster: '/media/beam-walking-slips.jpg',
              tone: 'control',
            }}
          />
          <aside className="method-card">
            <p className="section-kicker">Protocol at a glance</p>
            <strong>5 trials</strong>
            <p>Animals crossed the beam repeatedly. Slips per trial and fastest trial time were recorded.</p>
            <div className="beam-line" aria-hidden="true"><span /></div>
          </aside>
        </div>
      </section>

      <section className="content-section content-section--tinted">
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

      <section className="content-section">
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
              <strong>Kinematic</strong> manipulation affected multiple developmental outcomes.
            </p>
            <p className="takeaway takeaway--mixed">
              <strong>Spatial</strong> and <strong>social</strong> manipulations produced domain-specific effects.
            </p>
            <p className="takeaway takeaway--control">
              Male rats were more strongly affected by suboptimal play experience than female rats.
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
