import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const swiftCollection = '/docs/category/swift-language-notes';
// Add new notes here to keep the homepage's reading order intentional.
const notes = [
  {title: 'Variables & constants', path: 'variables-and-data-types', description: 'Start with var and let. Give values a name and make your first Swift declarations.', tag: 'Start here', icon: 'variable', color: 'peach'},
  {title: 'Swift data types', path: 'swift-data-types', description: 'Explore numbers, strings, booleans, and the types that bring your data to life.', tag: 'Fundamentals', icon: 'types', color: 'blue'},
  {title: 'Arrays', path: 'Arrays', description: 'Keep things together. Create, update, and loop through ordered collections.', tag: 'Collections', icon: 'array', color: 'purple'},
  {title: 'Array slices', path: 'array-slices', description: 'Take a closer look at a part of an array, without losing sight of its indices.', tag: 'Collections', icon: 'slice', color: 'green'},
  {title: 'Functions', path: 'Functions', description: 'Write it once, use it again. Build reusable code with parameters and return values.', tag: 'Building blocks', icon: 'code', color: 'pink'},
];
const highlights = [
  {title: 'Start simple', text: 'Build a strong foundation', icon: 'variable', color: 'peach', to: '/docs/tutorial-basics/variables-and-data-types'},
  {title: 'Make it click', text: 'Understand the types', icon: 'types', color: 'blue', to: '/docs/tutorial-basics/swift-data-types'},
  {title: 'Connect the dots', text: 'Explore collections', icon: 'array', color: 'purple', to: '/docs/tutorial-basics/Arrays'},
  {title: 'Put it to work', text: 'Turn ideas into functions', icon: 'code', color: 'green', to: '/docs/tutorial-basics/Functions'},
];

function Icon({name, className}) {
  const paths = {
    variable: <><path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18" /></>,
    types: <><rect x="3" y="3" width="7" height="7" rx="2" /><circle cx="17.5" cy="6.5" r="3.5" /><path d="m6.5 14 4.5 7H2z" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
    array: <><path d="M6 3H3v18h3M18 3h3v18h-3" /><rect x="7" y="8" width="3" height="8" rx="1" /><rect x="14" y="8" width="3" height="8" rx="1" /></>,
    slice: <><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M9 5v14m7-14v14M5 12h1m6 0h1m6 0h1" /></>,
    code: <><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" /></>,
    book: <><path d="M12 5v16M3 3c4-1 7 0 9 2 2-2 5-3 9-2v16c-4-1-7 0-9 2-2-2-5-3-9-2z" /></>,
    arrow: <><path d="M4 12h16m-6-6 6 6-6 6" /></>,
  };
  return <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.code}</svg>;
}

export default function Home() {
  return (
    <Layout wrapperClassName={styles.layout} title="Make room for your next big idea" description="Explore practical technology notes, clear explanations, and Swift code examples. Learn one concept at a time with Tech Notes.">
      <main className={styles.home}>
        <header className={styles.hero}>
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.badge}><span /> A little curiosity goes a long way</p>
                <Heading as="h1">Big concepts.<br />Clear explanations.<br /><span>More aha! moments.</span></Heading>
                <p className={styles.intro}>Make sense of the technology you’re learning. Explore practical notes and code examples that turn “how does this work?” into “I’ve got this.”</p>
                <div className={styles.actions}>
                  <Link className={styles.primaryButton} to="#topics">Explore the notes <Icon name="arrow" /></Link>
                  <Link className={styles.outlineButton} to={swiftCollection}>Discover Swift</Link>
                </div>
                <div className={styles.heroFootnote}><span className={styles.miniIcon}><Icon name="book" /></span><span>Made for curious minds.<br /><strong>One concept at a time.</strong></span></div>
              </div>
              <div className={styles.heroVisual}>
                <div className={styles.visualHeader}><span className={styles.sparkle} aria-hidden="true">✦</span><span>Your next breakthrough<br /><strong>starts with the basics.</strong></span></div>
                <div className={styles.highlightGrid}>
                  {highlights.map(item => <Link to={item.to} key={item.title} className={`${styles.highlightCard} ${styles[item.color]}`}><span className={styles.highlightIcon}><Icon name={item.icon} /></span><Heading as="h2">{item.title}</Heading><p>{item.text}</p><span className={styles.highlightArrow}><Icon name="arrow" /></span></Link>)}
                </div>
                <div className={styles.visualFooter}><span className={styles.liveDot} /> Less guesswork. More understanding.</div>
              </div>
            </div>
          </div>
        </header>

        <div className={styles.topicStrip} aria-label="Topics covered"><div className={styles.container}><span>SMALL NOTES. SOLID FOUNDATIONS.</span><div><span>Swift</span><span aria-hidden="true">✦</span><span>Fundamentals</span><span aria-hidden="true">✦</span><span>Collections</span><span aria-hidden="true">✦</span><span>Functions</span></div></div></div>

        <section className={`${styles.container} ${styles.collectionSection}`} aria-labelledby="topics">
          <div className={styles.sectionHeading}><p className={styles.eyebrow}>A WORLD OF THINGS TO LEARN</p><Heading as="h2" id="topics">Follow your <span>curiosity.</span></Heading><p>Pick a collection. Find your footing. See where it takes you.</p></div>
          <Link className={styles.featured} to={swiftCollection}>
            <div className={styles.swiftArt} aria-hidden="true"><span className={styles.orbitOne} /><span className={styles.orbitTwo} /><span className={styles.swiftTile}>Sw<span>↗</span></span><span className={styles.artLabel}>let’s learn Swift</span><span className={styles.artSpark}>✦</span></div>
            <div className={styles.featuredCopy}><span className={styles.collectionBadge}>FEATURED COLLECTION <span>5 notes</span></span><Heading as="h3">Small steps.<br />Confident Swift.</Heading><p>Get comfortable with the building blocks of Swift, from your first variable to your own reusable functions.</p><div className={styles.tags}><span>Beginner friendly</span><span>Code examples</span></div><span className={styles.collectionAction}>Explore Swift notes <Icon name="arrow" /></span></div>
          </Link>
        </section>

        <section className={styles.notesSection} aria-labelledby="notes-title"><div className={styles.container}>
          <div className={styles.notesHeading}><div><p className={styles.eyebrow}>LESS SCROLLING. MORE LEARNING.</p><Heading as="h2" id="notes-title">Your next “aha!” is right here.</Heading></div><Link to={swiftCollection}>View all Swift notes <Icon name="arrow" /></Link></div>
          <div className={styles.notesGrid}>
            {notes.map((note, i) => <Link className={`${styles.noteCard} ${styles[note.color]}`} to={`/docs/tutorial-basics/${note.path}`} key={note.path}><div className={styles.cardTop}><span className={styles.noteIcon}><Icon name={note.icon} /></span><span className={styles.noteNumber}>0{i + 1}</span></div><span className={styles.noteTag}>{note.tag}</span><Heading as="h3">{note.title}</Heading><p>{note.description}</p><span className={styles.readNote}>Let’s explore <Icon name="arrow" /></span></Link>)}
            <div className={styles.growingCard}><span className={styles.growingSpark} aria-hidden="true">✦</span><Heading as="h3">Curiosity doesn’t<br />have a finish line.</Heading><p>New ideas, new experiments, new notes. There’s always something more to discover.</p><span className={styles.growingLabel}><span className={styles.liveDot} /> THE NOTEBOOK KEEPS GROWING</span></div>
          </div>
        </div></section>

        <section className={styles.bottomSection} aria-labelledby="start-title"><div className={styles.bottomCta}><span className={styles.ctaSpark} aria-hidden="true">✦</span><div><p className={styles.eyebrow}>READY WHEN YOU ARE</p><Heading as="h2" id="start-title">Every big idea starts<br />with a little understanding.</Heading><p>Start small. Stay curious. Build something great.</p></div><Link className={styles.primaryButton} to="/docs/tutorial-basics/variables-and-data-types">Read your first note <Icon name="arrow" /></Link></div></section>
      </main>
    </Layout>
  );
}
