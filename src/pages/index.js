import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

// Keep the reading order and topic links together as the notebook grows.
const notes = [
  {title: 'Variables & constants', path: 'variables-and-data-types', description: 'Give your data a name. Learn when to use var, let, and type annotations.', tag: 'The essentials', icon: 'let'},
  {title: 'Swift data types', path: 'swift-data-types', description: 'Get familiar with numbers, text, booleans, and the types behind them.', tag: 'The essentials', icon: 'Int'},
  {title: 'Arrays', path: 'Arrays', description: 'Store, access, and update ordered collections of values.', tag: 'Collections', icon: '[ ]'},
  {title: 'Array slices', path: 'array-slices', description: 'Work with a portion of an array and understand how its indices behave.', tag: 'Collections', icon: '…'},
  {title: 'Functions', path: 'Functions', description: 'Turn an idea into reusable code with parameters and return values.', tag: 'Building blocks', icon: 'ƒ'},
];
const swiftCollection = '/docs/category/swift-language-notes';

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <Layout title="A little clarity, one concept at a time" description="A growing collection of practical technology notes. Explore Swift fundamentals, code examples, and bite-sized explanations.">
      <main className={styles.home}>
        <div className={styles.container}>
          <header className={styles.hero}>
            <div>
              <p className={styles.eyebrow}><span className={styles.statusDot} /> A DEVELOPER’S OPEN NOTEBOOK</p>
              <Heading as="h1">Big ideas.<br />Small notes.<br /><span>A little more clarity.</span></Heading>
              <p className={styles.intro}>A growing collection of things I learn while building.<br className={styles.desktopBreak} /> Practical explanations, useful examples, and a place to come back to.</p>
              <div className={styles.actions}>
                <Link className={styles.primaryButton} to="#topics">Explore the notes <span aria-hidden="true">↓</span></Link>
                <Link className={styles.secondaryLink} to="/docs/tutorial-basics/variables-and-data-types">Start with Swift <span aria-hidden="true">→</span></Link>
              </div>
            </div>
            <div className={styles.notebook} aria-label="A Swift code example declaring a constant and printing a greeting">
              <div className={styles.notebookTop}><span><span className={styles.codeDot} /> field-notes.swift</span><span>01 / SWIFT</span></div>
              <div className={styles.codeBody}>
                <p className={styles.codeComment}>// A little learning, every day.</p>
                <pre><code><span className={styles.keyword}>let</span> curiosity = <span className={styles.codeString}>"never stop"</span>{'\n\n'}<span className={styles.keyword}>func</span> <span className={styles.functionName}>learn</span>(topic: <span className={styles.typeName}>String</span>) {'{'}{'\n'}  <span className={styles.functionName}>print</span>(<span className={styles.codeString}>{'"Hello, \\(topic)!"'}</span>){'\n'}{'}'}{'\n\n'}<span className={styles.functionName}>learn</span>(topic: <span className={styles.codeString}>"Swift"</span>)</code></pre>
                <div className={styles.codeOutput}><span aria-hidden="true">↳</span> Hello, Swift!</div>
              </div>
              <div className={styles.notebookBottom}><span>Understand it. Try it. Keep it.</span><span aria-hidden="true">✳</span></div>
            </div>
          </header>

          <section className={styles.topics} aria-labelledby="topics">
            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>THE COLLECTION</p><Heading as="h2" id="topics">Find your next rabbit hole.</Heading></div><span className={styles.sectionAside}>One concept at a time.</span></div>
            <Link to={swiftCollection} className={styles.featured}>
              <div className={styles.swiftMark} aria-hidden="true">Sw<span>↗</span></div>
              <div className={styles.featuredContent}><span className={styles.collectionLabel}>LANGUAGE NOTES <span>5 notes</span></span><Heading as="h3">A closer look at Swift.</Heading><p>From your first variable to reusable functions. Build a solid foundation with focused notes and hands-on examples.</p><span className={styles.featuredTags}>Fundamentals <span>·</span> Collections <span>·</span> Functions</span></div>
              <span className={styles.collectionAction}>Open collection <Arrow /></span>
            </Link>
          </section>

          <section className={styles.notesSection} aria-labelledby="notes-title">
            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>PICK A STARTING POINT</p><Heading as="h2" id="notes-title">Straight to the good stuff.</Heading></div><Link className={styles.secondaryLink} to={swiftCollection}>All Swift notes <span aria-hidden="true">→</span></Link></div>
            <div className={styles.notesGrid}>
              {notes.map((note, index) => (
                <Link key={note.path} className={styles.noteCard} to={`/docs/tutorial-basics/${note.path}`}>
                  <div className={styles.cardTop}><span className={styles.noteIcon} aria-hidden="true">{note.icon}</span><span className={styles.noteNumber}>0{index + 1}</span></div>
                  <span className={styles.noteTag}>{note.tag}</span><Heading as="h3">{note.title}</Heading><p>{note.description}</p><span className={styles.readNote}>Read note <Arrow /></span>
                </Link>
              ))}
              <div className={styles.growingCard}><span className={styles.growingIcon} aria-hidden="true">✳</span><Heading as="h3">Always a work in progress.</Heading><p>This notebook grows with every new idea, experiment, and “aha!” moment. More topics will find a home here.</p><span className={styles.growingLabel}><span className={styles.statusDot} /> STILL LEARNING. ALWAYS.</span></div>
            </div>
          </section>
          <div className={styles.signoff}><span aria-hidden="true">{'{ }'}</span><p>Less noise. More understanding.<br /><span>Notes worth keeping, shared along the way.</span></p><Link to="#topics">Back to the notes <span aria-hidden="true">↑</span></Link></div>
        </div>
      </main>
    </Layout>
  );
}
