import Image from 'next/image';
import Link from 'next/link';
import styles from './IamVectorLanding.module.css';

const TRENDING_TAGS = ['Fitness', 'Religion', 'Kids', 'Work', 'TV'];

const SPOTLIGHTS = [
  { label: 'Icon Of The Day', title: 'On Top of the World!', text: "I'm getting all the attention today and couldn't be more excited!", category: 'Game' },
  { label: 'Most Viewed', title: "Spotlight's On Me!", text: "Guess what? I'm the trending icon of the day!", category: 'Security' },
  { label: 'Most Downloaded', title: "I'm On Fire!", text: "I'm getting all the attention today and couldn't be more excited!", category: 'Technology' },
  { label: 'Most Copied', title: 'Feeling the Love!', text: "You've all made me the happiest icon today by interacting with me the most!", category: 'App' },
];

const STYLE_CARDS = [
  { title: 'Filled Icons', count: '20K+', desc: 'Dense, confident icon packs for bold interfaces and app surfaces.' },
  { title: 'Color Icons', count: 'Showcase', desc: 'Multi-tone SVG assets for product marketing, education, and storytelling.' },
  { title: 'Outlined Icons', count: '15K+', desc: 'Lightweight line icons for dashboards, websites, and product systems.' },
];

const TOOL_CARDS = [
  { title: 'Image Converter', desc: 'Convert SVG assets into clean PNG exports in a few clicks.' },
  { title: 'SVG Editor', desc: 'Write or tweak SVG code with a live preview and instant feedback.' },
  { title: 'Image Compressor', desc: 'Compress visual assets without sacrificing the crisp look of your icons.' },
];

const BLOGS = [
  { title: '7 Figma Plugins Every Icon Designer Needs in 2026', date: 'May 16, 2026' },
  { title: 'SVG vs Lottie Animation: Which is Better for UI Icons? (2026 Guide)', date: 'Apr 28, 2026' },
  { title: 'The One Design Decision That Quietly Kills Your App’s Credibility', date: 'Apr 04, 2026' },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7Z" />
    </svg>
  );
}

function WandIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m4 20 10-10" />
      <path d="m13 5 1.5-3L16 5l3 1.5L16 8l-1.5 3L13 8l-3-1.5Z" />
      <path d="m16 12 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z" />
    </svg>
  );
}

function CollectionIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="6" width="16" height="12" rx="2.5" />
      <path d="M8 4.5h8" />
      <path d="M8 10h8M8 14h5" />
    </svg>
  );
}

export default function IamVectorLanding() {
  return (
    <div className={styles.page}>
      <header className={styles.navbar}>
        <div className={styles.navInner}>
          <Link href="/products/iamvector" className={styles.brand} aria-label="IamVector home">
            <Image
              src="/assets/product-logos/iamvector-logo-v2.png"
              alt="IamVector"
              width={210}
              height={48}
              className={styles.brandImage}
              priority
            />
          </Link>

          <nav className={styles.navLinks} aria-label="Primary">
            <a href="#icons">Icons</a>
            <a href="#tools">Tools</a>
            <a href="#blogs">Blogs</a>
          </nav>

          <div className={styles.navActions}>
            <a href="https://iamvector.com/login" target="_blank" rel="noopener noreferrer" className={styles.navGhost}>Login</a>
            <a href="https://iamvector.com/register" target="_blank" rel="noopener noreferrer" className={styles.navCta}>Sign Up</a>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroGlow} />
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>Open-source design assets</span>
              <h1>Open Source Vector Icons</h1>
              <p>
                Download a wide range of SVG, PNG or WEBP icons for free.
              </p>

              <div className={styles.searchShell}>
                <div className={styles.searchIcon}><SearchIcon /></div>
                <input
                  aria-label="Search icons"
                  defaultValue=""
                  placeholder="Search for icons, tags or categories"
                />
                <button type="button">Explore</button>
              </div>

              <div className={styles.trending}>
                <span>Trending:</span>
                {TRENDING_TAGS.map((tag) => (
                  <a key={tag} href="https://iamvector.com" target="_blank" rel="noopener noreferrer">
                    {tag}
                  </a>
                ))}
              </div>
            </div>

            <div className={styles.heroPanel}>
              <div className={styles.panelHeader}>
                <span>Discover faster</span>
                <span>SVG, PNG, WEBP</span>
              </div>
              <div className={styles.panelCanvas}>
                <div className={styles.panelOrbit} />
                <div className={styles.panelCard}>
                  <SparkIcon />
                  <strong>20K+ icons</strong>
                  <span>Free assets organized for product, web, and marketing teams.</span>
                </div>
                <div className={`${styles.miniTile} ${styles.tileA}`}>
                  <span>Collections</span>
                  <strong>Save & share</strong>
                </div>
                <div className={`${styles.miniTile} ${styles.tileB}`}>
                  <span>Plugin</span>
                  <strong>Works in Figma</strong>
                </div>
                <div className={`${styles.miniTile} ${styles.tileC}`}>
                  <span>Tools</span>
                  <strong>Edit & convert</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Trending now</span>
            <h2>Today&apos;s icon spotlight</h2>
          </div>
          <div className={styles.spotlightGrid}>
            {SPOTLIGHTS.map((item, index) => (
              <article key={item.label} className={styles.spotlightCard}>
                <div className={styles.spotlightVisual} data-tone={index % 4}>
                  <div />
                </div>
                <span className={styles.cardEyebrow}>{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <strong>{item.category}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.mutedSection}`} id="icons">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Icon styles</span>
            <h2>Choose a visual language that fits your UI</h2>
          </div>
          <div className={styles.styleGrid}>
            {STYLE_CARDS.map((card) => (
              <article key={card.title} className={styles.styleCard}>
                <span>{card.count}</span>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="tools">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Our tools</span>
            <h2>Editing utilities built around SVG workflows</h2>
          </div>
          <div className={styles.toolGrid}>
            {TOOL_CARDS.map((tool) => (
              <article key={tool.title} className={styles.toolCard}>
                <div className={styles.toolIcon}><WandIcon /></div>
                <h3>{tool.title}</h3>
                <p>{tool.desc}</p>
                <a href="https://iamvector.com" target="_blank" rel="noopener noreferrer">Open tool</a>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.pluginSection}`}>
          <div className={styles.pluginCopy}>
            <span className={styles.sectionKicker}>Figma plugin</span>
            <h2>Download plugin for Figma</h2>
            <p>
              Our icon library is now accessible in Figma. No need to jump to a third-party site for SVG assets.
              Use the official plugin and speed up the way your team explores, saves, and places icons.
            </p>
            <a href="https://www.figma.com/community/plugin/1088778952265792882" target="_blank" rel="noopener noreferrer" className={styles.pluginCta}>
              Try now
            </a>
            <div className={styles.statsRow}>
              <div>
                <strong>385,956+</strong>
                <span>Total Searches</span>
              </div>
              <div>
                <strong>36,649+</strong>
                <span>Total Users</span>
              </div>
            </div>
          </div>

          <div className={styles.pluginVisual}>
            <div className={styles.pluginWindow}>
              <div className={styles.windowBar}>
                <span />
                <span />
                <span />
              </div>
              <div className={styles.windowBody}>
                <aside>
                  <div className={styles.sidebarBadge}>IamVector</div>
                  <div className={styles.sidebarLine} />
                  <div className={styles.sidebarLine} />
                  <div className={styles.sidebarLine} />
                </aside>
                <div className={styles.previewPane}>
                  <div className={styles.previewTop}>
                    <div className={styles.previewSearch} />
                    <div className={styles.previewAction}>Insert SVG</div>
                  </div>
                  <div className={styles.previewGrid}>
                    {Array.from({ length: 8 }).map((_, index) => (
                      <div key={index} className={styles.previewIcon}>
                        <SparkIcon />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="blogs">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>Our blog</span>
            <h2>Thoughtful content for icon and interface teams</h2>
          </div>
          <div className={styles.blogGrid}>
            {BLOGS.map((blog) => (
              <article key={blog.title} className={styles.blogCard}>
                <span>Admin • {blog.date}</span>
                <h3>{blog.title}</h3>
                <a href="https://iamvector.com/blog" target="_blank" rel="noopener noreferrer">Read article</a>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.collectionsSection}`}>
          <div className={styles.collectionsCard}>
            <div className={styles.collectionsCopy}>
              <span className={styles.sectionKicker}>Collections</span>
              <h2>Create and share your icon collections</h2>
              <p>
                Create and manage your own icon collections with ease. Organize by project, theme, or style, then share
                them with teammates or clients whenever a design system needs a reliable visual kit.
              </p>
              <a href="https://iamvector.com/login" target="_blank" rel="noopener noreferrer" className={styles.pluginCta}>
                Sign in now
              </a>
            </div>

            <div className={styles.collectionsVisual}>
              <div className={styles.collectionShell}>
                <div className={styles.collectionHeader}>
                  <CollectionIcon />
                  <strong>Workspace Collections</strong>
                </div>
                <div className={styles.collectionList}>
                  {['Product UI', 'Marketing Campaigns', 'Dashboard Set', 'Client Review'].map((name, index) => (
                    <div key={name} className={styles.collectionRow}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{name}</strong>
                      <em>{8 + index * 4} icons</em>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div>
            <Image
              src="/assets/product-logos/iamvector-logo-v2.png"
              alt="IamVector"
              width={180}
              height={42}
              className={styles.footerBrand}
            />
            <p>Did we mention all icons can be downloaded in SVG, PNG or WEBP formats.</p>
          </div>
          <div>
            <h3>Company</h3>
            <a href="https://iamvector.com/blog" target="_blank" rel="noopener noreferrer">Blog</a>
            <a href="https://iamvector.com/about" target="_blank" rel="noopener noreferrer">About Us</a>
          </div>
          <div>
            <h3>Legal</h3>
            <a href="https://iamvector.com/terms-and-conditions" target="_blank" rel="noopener noreferrer">Terms and conditions</a>
            <a href="https://iamvector.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            <a href="https://iamvector.com/faqs" target="_blank" rel="noopener noreferrer">FAQs</a>
          </div>
          <div>
            <h3>Quick Links</h3>
            <a href="#icons">Icons</a>
            <a href="https://iamvector.com/categories" target="_blank" rel="noopener noreferrer">Categories</a>
            <a href="https://iamvector.com/tags" target="_blank" rel="noopener noreferrer">Tags</a>
            <a href="https://iamvector.com/contact-us" target="_blank" rel="noopener noreferrer">Contact Us</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>Follow us on social media</span>
          <span>© 2016-26. All rights reserved by Zasya Solutions.</span>
        </div>
      </footer>
    </div>
  );
}
