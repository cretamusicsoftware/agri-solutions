// Shared layout components

function getActivePage() {
  return location.pathname.split("/").pop() || "index.html";
}

function renderHeader() {
  const current = getActivePage();
  const nav = [
    { href: "index.html", label: "Home" },
    { href: "blog.html", label: "Services" },
    { href: "calculator.html", label: "Calculator" },
    { href: "contact.html", label: "Contact" },
  ];

  const navLinks = nav
    .map(({ href, label }) => {
      const isBlog =
        href === "blog.html" &&
        (current === "blog.html" || current === "post.html");
      const isActive = isBlog || current === href;
      return `<a href="${href}" class="${
        isActive ? "active" : ""
      }">${label}</a>`;
    })
    .join("");

  return `
<header class="site-header">
  <div class="container nav-wrap">
    <a class="brand" href="index.html">
      <span class="brand-mark">🌿</span>
      <span class="brand-name">Mwololu & Sons <small> Agricultural Solutions &amp; Consulting</small></span>
    </a>
    <button class="nav-toggle" aria-label="Toggle navigation" onclick="document.getElementById('primary-nav').classList.toggle('open')">☰</button>
    <nav id="primary-nav" class="primary-nav">
      ${navLinks}
    </nav>
  </div>
</header>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `
  <footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <h4>Mwololu & Sons | Agricultural Solutions</h4>
      <p>Bridging the gap between traditional farming wisdom and cutting-edge technology.</p>
    </div>
    <div>
      <h4>Explore</h4>
      <ul>
        <li><a href="index.php">Home</a></li>
        <li><a href="blog.php">Field Notes</a></li>
        <li><a href="calculator.php">Yield Estimator</a></li>
        <li><a href="contact.php">Contact</a></li>
      </ul>
    </div>
    <div>
      <h4>Contact</h4>
      <p>mwololuagrisolutions@gmail.com<br>+ (254) 114203806/ + (254) 792512862 / (254) 729979212</p>
    </div>
  </div>
  <div class="container footer-bottom">
    <small>&copy; <?= date('Y') ?> Mwololu & Sons. All rights reserved.</small>
  </div>
</footer>`;
}

function mountLayout(titleOverride, descOverride) {
  // Title & meta
  if (titleOverride) document.title = titleOverride;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && descOverride) metaDesc.setAttribute("content", descOverride);

  // Inject header before <main>
  const main = document.querySelector("main");
  if (main) main.insertAdjacentHTML("beforebegin", renderHeader());

  // Inject footer after <main>
  if (main) main.insertAdjacentHTML("afterend", renderFooter());
}

// Blog post data (replaces posts.php)
const POSTS = [
  {
    id: 1,
    title: "Irrigation Systems",
    author: "Mwololu & Sons",
    date: "2025-03-12",
    excerpt: "Drip irrigation system design and installation.",
    tags: ["Irrigation", "Systems"],
    image:
      '<img src="./includes/imgs/irrigation1.jpg" alt="Description of image">',
    content: `<p>Water is the lifeblood of any farm, but managing it efficiently requires precision. Modern irrigation is no longer just about watering crops; 
    it is about delivering the exact amount of moisture directly to the root zone at the right time.</p>
    <h3> Quick wins</h3>
    <ul><li>Drip Irrigation Design & Installation.</li><li>Pipeline & Network Setup.</li><li>System Troubleshooting & Optimization.</li><li>Routine Repair & Maintenance.</li></ul>
    <p>A well-optimized irrigation network can reduce water wastage by up to 50% while noticeably boosting crop uniformity and final yield..</p>`,
  },
  {
    id: 2,
    title: "Water Storage Solutions",
    author: "Mwololu & Sons",
    date: "2025-04-02",
    excerpt: "Water tank installation (plastic, concrete, and steel tanks).",
    tags: ["Storage", "water"],
    image:
      '<img src="./includes/imgs/waterstorage.jpg" alt="Description of image">',
    content: `<p>Climate variability means relying solely on rainfall is a gamble. Strategic water storage acts as an insurance policy for your farm, ensuring you have the reserves necessary to carry your crops through dry spells and heatwaves.</p>
    <h3>A simple 4-year framework</h3>
    <ol><li>Multi-Material Tank Installation</li><li>Structural Support & Positioning</li><li>System Upgrades & Automation</li><li>Tank Maintenance & Waterproofing</li></ol>
    <p>Advanced Water Storage Solutions: Securing Your Farm Against Drought.</p>`,
  },
  {
    id: 3,
    title: "Dam & Reservoir Works",
    author: "Mwololu & Sons",
    date: "2025-04-22",
    excerpt:
      "For high-volume agricultural operations, dams and reservoirs are the ultimate tools for sustainability.",
    tags: ["Dam", "Reservoir"],
    image: '<img src="./includes/imgs/damreso.jpg" alt="Description of image">',
    content: `<p>For high-volume agricultural operations, dams and reservoirs are the ultimate tools for sustainability. By capturing surface runoff and harvesting rainwater during the wet season, you create a massive, reliable reserve that safeguards your farm year-round.</p>
    <p>Keep a simple field journal: morning dew patterns, frost pockets, and where standing water lingers after rain. After two seasons you'll predict spray windows better than any app.</p>`,
  },
  {
    id: 4,
    title: "Robust Farm Plumbing",
    author: "Mwololu & Sons",
    date: "2025-05-10",
    excerpt: "Water Supply Line Installation.",
    tags: ["Plumbing", "Farm"],
    image:
      '<img src="./includes/imgs/plumbing.jpg" alt="Description of image">',
    content: `<p>Behind every thriving field and hydrated livestock herd is a network of reliable pipes. Farm plumbing demands a higher level of durability than residential plumbing; it must withstand high pressures, shifting soils, heavy machinery traffic, and unpredictable weather elements.</p>
    <p>Don't let a faulty fitting stall your day. Secure, professional pipe installation keeps your farm running without interruption.</p>`,
  },
];

function formatDate(dateStr, long = false) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString(
    "en-US",
    long
      ? { year: "numeric", month: "long", day: "numeric" }
      : { year: "numeric", month: "short", day: "numeric" }
  );
}
