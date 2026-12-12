// Lab 1 interactive parts: the step-by-step walkthrough and the pipeline explorer.
// All lab content lives in the two data arrays below, so editing text is easy.

/* ============================================================
   1. STEPS: what happens, one click at a time
   nodes = which boxes in the flow diagram light up
   git   = state of the branch map (main commits, feature branch)
   ============================================================ */
var STEPS = [
  {
    title: "Write code on your laptop",
    where: "Your laptop",
    nodes: ["laptop"],
    git: { main: 0, pushed: false, feature: null },
    cmds: [
      { c: "ls app", d: "Lists the files you wrote: index.html, style.css, script.js." }
    ],
    happens: [
      "The developer writes the website: HTML, CSS and JavaScript inside an <code>app/</code> folder.",
      "Nothing is shared yet. The code exists only on this laptop, with no history and no backup."
    ],
    equiv: "Same in every tool. Code always starts on a developer machine."
  },
  {
    title: "Create the repository on GitHub",
    where: "GitHub (browser)",
    nodes: ["github"],
    git: { main: 0, pushed: false, feature: null },
    cmds: [],
    happens: [
      "On GitHub click <b>New repository</b>, name it <code>portfolio-devops</code> and choose <b>Public</b>, then <b>Create repository</b>.",
      "A repository (repo) is a shared folder that remembers every change ever made to it.",
      "Public matters here: free GitHub Pages hosting needs a public repo on a free account."
    ],
    equiv: "<b>GitLab:</b> Project (New project). <b>Jenkins:</b> a repo in an SCM such as GitHub or Bitbucket."
  },
  {
    title: "Create a Personal Access Token (classic)",
    where: "GitHub, Settings",
    nodes: ["github"],
    git: { main: 0, pushed: false, feature: null },
    cmds: [],
    happens: [
      "Go to <b>Settings, Developer settings, Personal access tokens, Tokens (classic), Generate new token (classic)</b>.",
      "Note: <code>portfolio-devops</code>. Expiration: 30 days. Tick the scopes <code>repo</code> and <code>workflow</code>. Copy the token once, it is shown only one time.",
      "<b>Use a classic token, not a fine-grained one.</b> A classic token with <code>repo</code> + <code>workflow</code> works for every repo you own, so there is nothing else to configure. A fine-grained token must be limited to chosen repos and given Contents and Workflows write permission one by one. A missing permission shows up as a confusing <code>403</code> error.",
      "GitHub no longer accepts your account password for <code>git push</code>. The token is the password.",
      "Treat it like a password: never paste it into chats, files, screenshots or commits."
    ],
    equiv: "<b>GitLab:</b> Personal access token (Preferences, Access tokens) with <code>write_repository</code>. <b>Jenkins:</b> a credential stored in the Credentials store."
  },
  {
    title: "Clone the repository",
    where: "Your laptop",
    nodes: ["laptop", "github"],
    git: { main: 0, pushed: false, feature: null },
    cmds: [
      { c: "git clone https://github.com/AasifaShaik029/portfolio-devops.git", d: "Copies the GitHub repo to your laptop. The new folder remembers where it came from (a remote named origin)." },
      { c: "cd portfolio-devops", d: "Go into the new folder." }
    ],
    happens: [
      "Git downloads the repo and creates a hidden <code>.git</code> folder that stores the history.",
      "A brand new repo is empty, so you will later see <code>No commits yet</code>. That is normal."
    ],
    equiv: "<b>GitLab:</b> the same <code>git clone</code> command. <b>Jenkins:</b> the <code>checkout scm</code> step does this on the build agent."
  },
  {
    title: "Tell Git who you are",
    where: "Your laptop",
    nodes: ["laptop"],
    git: { main: 0, pushed: false, feature: null },
    cmds: [
      { c: 'git config user.name "Aasifa Shaik"', d: "Sets the name stamped on every commit you make in this repo." },
      { c: 'git config user.email "your-personal-email@example.com"', d: "Sets the email stamped on every commit. Use your personal email, because it becomes public." },
      { c: "git config user.name", d: "Prints the current value, so you can check it." }
    ],
    happens: [
      "Every commit carries an author name and email. GitHub shows them publicly.",
      "Without <code>--global</code> the setting applies to this repo only. Add <code>--global</code> to apply it to all repos on the laptop."
    ],
    equiv: "Same in GitLab and any Git host. This is Git itself, not the platform."
  },
  {
    title: "Copy your code in and check status",
    where: "Your laptop",
    nodes: ["laptop"],
    git: { main: 0, pushed: false, feature: null },
    cmds: [
      { c: "mkdir -p app", d: "Creates the app folder (-p means no error if it already exists)." },
      { c: "rsync -av --exclude 'resume.pdf' /path/to/your/app/ app/", d: "Copies the files and skips the resume PDF, because it contains a phone number." },
      { c: "git status", d: "Shows what Git sees: untracked, changed and staged files." }
    ],
    happens: [
      "<code>git status</code> lists <code>app/</code> as <b>untracked</b>. Git sees the files but is not recording them yet.",
      "Check before you commit: anything pushed to a public repo stays in the history forever, even if you delete it later."
    ],
    equiv: "Same in GitLab. <code>git status</code> is plain Git."
  },
  {
    title: "Make the first commit",
    where: "Your laptop",
    nodes: ["laptop"],
    git: { main: 1, pushed: false, feature: null },
    cmds: [
      { c: "git add app", d: "Stages the files: chooses what goes into the next commit." },
      { c: 'git commit -m "Add portfolio website v1.0.0"', d: "Saves a snapshot with a message describing the change." },
      { c: "git log --oneline", d: "Shows history, one short line per commit: an id and the message." }
    ],
    happens: [
      "A commit is a saved snapshot with an id such as <code>aed0efe</code>. You can always come back to it.",
      "It is still only on your laptop. GitHub does not know about it yet.",
      "Write messages that say what changed. Later they become your release history."
    ],
    equiv: "Same in GitLab. A commit is the unit that every pipeline builds."
  },
  {
    title: "Push main to GitHub",
    where: "Laptop to GitHub",
    nodes: ["laptop", "github"],
    git: { main: 1, pushed: true, feature: null },
    cmds: [
      { c: "git show --stat --oneline HEAD", d: "Last check: lists the files inside the commit. Make sure no PDF or secret is there." },
      { c: "git push -u origin main", d: "Uploads your commit to GitHub. -u links your local main to the remote main." }
    ],
    happens: [
      "At the prompt use your GitHub <b>username</b> (<code>AasifaShaik029</code>), not your email. For the password paste the <b>classic token</b>. Nothing is shown while you paste, which is normal.",
      "A <code>403</code> error means the token is wrong or missing the <code>repo</code> scope.",
      "The message <code>upstream is gone</code> only means GitHub had no main branch yet. The push creates it."
    ],
    equiv: "<b>GitLab:</b> the same <code>git push</code>. <b>origin</b> is just the nickname for the remote URL."
  },
  {
    title: "Create a feature branch",
    where: "Your laptop",
    nodes: ["laptop"],
    git: { main: 1, pushed: true, feature: "local" },
    cmds: [
      { c: "git switch -c feature/pages-deploy", d: "Creates a new branch and moves you onto it (-c means create)." },
      { c: "git branch", d: "Lists branches. The one with a star is where you are." }
    ],
    happens: [
      "A branch is a separate line of work. Your changes stay on it, and <code>main</code> is untouched.",
      "Why: <code>main</code> is the branch that gets deployed. Risky work goes on a branch first, then is reviewed."
    ],
    equiv: "Same in GitLab. Branch names such as <code>feature/*</code>, <code>bugfix/*</code> and <code>hotfix/*</code> are a team convention."
  },
  {
    title: "Write the workflow file",
    where: "Your laptop",
    nodes: ["laptop"],
    git: { main: 1, pushed: true, feature: "local" },
    cmds: [
      { c: "mkdir -p .github/workflows", d: "Creates the folder GitHub scans for pipelines." },
      { c: "head -8 .github/workflows/pages.yml", d: "Prints the first lines to check the file was saved. The whole file is explained in the pipeline section of this page." }
    ],
    happens: [
      "GitHub only looks for workflows in <code>.github/workflows/</code>. A file anywhere else is ignored.",
      "The leading dot only makes it a hidden folder for GitHub settings.",
      "This one YAML file is the entire pipeline. It says when to run and what to do."
    ],
    equiv: "<b>GitHub:</b> <code>.github/workflows/pages.yml</code> = <b>GitLab:</b> <code>.gitlab-ci.yml</code> = <b>Jenkins:</b> <code>Jenkinsfile</code>."
  },
  {
    title: "Commit and push the branch",
    where: "Laptop to GitHub",
    nodes: ["laptop", "github"],
    git: { main: 1, pushed: true, feature: "pushed" },
    cmds: [
      { c: "git add .github", d: "Stages the new workflow folder." },
      { c: 'git commit -m "Add GitHub Pages deploy workflow"', d: "Saves it as one commit on the feature branch." },
      { c: "git push -u origin feature/pages-deploy", d: "Uploads the branch, not main. -u links it to the remote branch." }
    ],
    happens: [
      "The branch now exists on GitHub too, but <code>main</code> has not changed.",
      "If the push fails with a workflow permission error, your token is missing the <code>workflow</code> scope."
    ],
    equiv: "Same in GitLab. Pushing a branch there also offers to create a Merge Request."
  },
  {
    title: "Open a pull request",
    where: "GitHub (browser)",
    nodes: ["github"],
    git: { main: 1, pushed: true, feature: "pushed" },
    cmds: [],
    happens: [
      "Click <b>Compare and pull request</b>. Check <b>base: main</b> and <b>compare: feature/pages-deploy</b>, both in your own repo.",
      "Add a title and a short description (What, How it works, How to test), then <b>Create pull request</b>. Do not merge yet.",
      "You will see <b>Checks 0</b>. That is expected, because this workflow only runs on <code>main</code>. Later labs add checks that run on every pull request."
    ],
    equiv: "<b>GitLab:</b> Merge Request (MR). In GitLab you can run a pipeline on the MR with <code>rules: if: $CI_PIPELINE_SOURCE == \"merge_request_event\"</code>."
  },
  {
    title: "Merge: this triggers the pipeline",
    where: "GitHub (browser)",
    nodes: ["github", "actions"],
    git: { main: 2, pushed: true, feature: "merged" },
    cmds: [],
    happens: [
      "Click <b>Merge pull request</b>, then <b>Confirm merge</b>.",
      "The merge adds a commit to <code>main</code>. That is a push to main, which matches <code>on: push: branches: [main]</code> in the workflow.",
      "GitHub starts a workflow run automatically. Nobody clicks Deploy."
    ],
    equiv: "<b>GitLab:</b> merging the MR creates a pipeline on the main branch. <b>Jenkins:</b> a webhook triggers the job."
  },
  {
    title: "The deploy job runs",
    where: "GitHub Actions",
    nodes: ["actions"],
    git: { main: 2, pushed: true, feature: "merged" },
    cmds: [],
    happens: [
      "Open the <b>Actions</b> tab and click the newest run, <i>Deploy portfolio to GitHub Pages</i>.",
      "GitHub gives the job a temporary Linux machine (a runner). It downloads your code, packages the <code>app</code> folder and publishes it.",
      "Yellow means running, a green tick means success, a red cross means a step failed. Click the failed step to read the log.",
      "Each step is explained in the <b>pipeline</b> section below. Hover or click any line."
    ],
    equiv: "<b>GitLab:</b> CI/CD, Pipelines, then open the job log. <b>Jenkins:</b> Build History, Console Output."
  },
  {
    title: "The site is live",
    where: "GitHub Pages",
    nodes: ["pages", "recruiter"],
    git: { main: 2, pushed: true, feature: "merged" },
    cmds: [
      { c: "https://aasifashaik029.github.io/portfolio-devops/", d: "Your public link: https://username.github.io/repository-name/. Put it on your resume." }
    ],
    happens: [
      "The deploy job prints the live URL. It is also in the repo under <b>Settings, Pages</b>.",
      "From now on every change follows the same route: branch, pull request, merge, automatic redeploy. No one uploads files by hand.",
      "This is the core of CI/CD: a change in git becomes a running change with no manual steps."
    ],
    equiv: "<b>GitLab:</b> GitLab Pages. <b>AWS:</b> S3 static website or CloudFront. <b>Others:</b> Netlify, Vercel."
  }
];

/* ============================================================
   2. PIPELINE EXPLORER: hover or click any part of the workflow
   ============================================================ */
var YAML_BLOCKS = {
  name: {
    title: "name",
    what: "A label for the whole workflow. It appears in the Actions tab so you can recognise the run.",
    gitlab: "No direct line. GitLab shows the pipeline by its commit message (optional <code>workflow: name:</code>)."
  },
  trigger: {
    title: "on: push to main",
    what: "The trigger. The workflow starts when a commit lands on <code>main</code>, which is what a merged pull request does.",
    gitlab: "<code>rules: - if: $CI_COMMIT_BRANCH == \"main\"</code> (or <code>workflow:rules</code>)."
  },
  dispatch: {
    title: "workflow_dispatch",
    what: "Also allows a manual run from the Actions tab (Run workflow button). Handy for redeploying without a code change.",
    gitlab: "The <b>Run pipeline</b> button, or <code>when: manual</code> on a job."
  },
  permissions: {
    title: "permissions",
    what: "The minimum rights the job receives. <code>contents: read</code> lets it download the code, <code>pages: write</code> lets it publish, <code>id-token: write</code> lets GitHub verify the deployment source. Everything else is denied.",
    gitlab: "Job token scope (<code>CI_JOB_TOKEN</code>) and protected branches or environments."
  },
  concurrency: {
    title: "concurrency",
    what: "Only one publish at a time. If two pushes arrive together, the second waits, so two deployments never overwrite each other.",
    gitlab: "<code>resource_group:</code>"
  },
  job: {
    title: "jobs: deploy",
    what: "A job is a group of steps that run on one machine. This workflow has a single job called <code>deploy</code>.",
    gitlab: "A <b>job</b> in <code>.gitlab-ci.yml</code> (for example <code>pages:</code>), placed in a <code>stage:</code>."
  },
  runner: {
    title: "runs-on: ubuntu-latest",
    what: "Which machine runs the job. GitHub provides a fresh temporary Ubuntu Linux machine and throws it away afterwards.",
    gitlab: "A <b>runner</b> picked by <code>tags:</code>, plus <code>image:</code> for the container."
  },
  environment: {
    title: "environment: github-pages",
    what: "Names the target place (an environment). GitHub records each deployment to it and shows the live <code>url</code>, which comes from the deploy step's output.",
    gitlab: "<code>environment:</code> (same keyword) with <code>name:</code> and <code>url:</code>."
  },
  checkout: {
    title: "Step 1: Get the code",
    what: "<code>actions/checkout</code> downloads your repository onto the runner. Without it the machine is empty.",
    gitlab: "Automatic. GitLab clones the repo before every job."
  },
  configure: {
    title: "Step 2: Set up Pages",
    what: "<code>actions/configure-pages</code> prepares GitHub Pages for this deployment and works out the site address.",
    gitlab: "Not needed. It is built into GitLab Pages."
  },
  upload: {
    title: "Step 3: Package the app folder",
    what: "<code>upload-pages-artifact</code> with <code>path: app</code> zips only the <code>app</code> folder into an <b>artifact</b>: the files that will be published. The rest of the repo stays private.",
    gitlab: "<code>artifacts: paths: [public]</code>"
  },
  deploy: {
    title: "Step 4: Publish",
    what: "<code>actions/deploy-pages</code> takes the artifact, publishes it to GitHub Pages and returns the live URL (<code>steps.deployment.outputs.page_url</code>).",
    gitlab: "A job named <code>pages</code> that produces a <code>public</code> folder. GitLab deploys it for you."
  },
  live: {
    title: "Live URL",
    what: "The result: your site at <code>https://username.github.io/repo/</code>. The URL is shown on the deploy job and under Settings, Pages.",
    gitlab: "<code>$CI_PAGES_URL</code>"
  }
};

/* ============================================================
   Rendering code (no need to edit below to change text)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Stepper ---------- */
  var current = 0;
  var listEl = document.getElementById("step-list");
  var detailEl = document.getElementById("step-detail");
  var NODES = ["laptop", "github", "actions", "pages", "recruiter"];

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function renderList() {
    listEl.innerHTML = "";
    STEPS.forEach(function (s, i) {
      var li = document.createElement("li");
      var b = el("button", "", "");
      b.type = "button";
      if (i === current) b.classList.add("active");
      if (i < current) b.classList.add("done");
      b.innerHTML = '<span class="n">' + (i + 1) + "</span><span>" + s.title + "</span>";
      b.addEventListener("click", function () { go(i); });
      if (i === current) b.setAttribute("aria-current", "step");
      li.appendChild(b);
      listEl.appendChild(li);
    });
  }

  function branchSVG(g) {
    var mainY = 28, featY = 84;
    var c = "var(--accent)", dim = "var(--border)", txt = "var(--muted)";
    var parts = [];
    parts.push('<svg viewBox="0 0 460 120" role="img" aria-label="Branch map showing main and the feature branch">');
    // main line
    parts.push('<line x1="20" y1="' + mainY + '" x2="440" y2="' + mainY + '" stroke="' + dim + '" stroke-width="3" stroke-linecap="round"/>');
    parts.push('<text x="20" y="14">main</text>');
    // feature branch lines
    if (g.feature) {
      parts.push('<path d="M110 ' + mainY + ' C 140 ' + mainY + ', 150 ' + featY + ', 215 ' + featY + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-dasharray="' + (g.feature === "local" ? "5 5" : "0") + '"/>');
      parts.push('<text x="20" y="' + (featY + 4) + '">feature/pages-deploy</text>');
      parts.push('<circle cx="215" cy="' + featY + '" r="8" fill="' + (g.feature === "local" ? "var(--bg)" : c) + '" stroke="' + c + '" stroke-width="3"/>');
      parts.push('<text x="185" y="' + (featY + 26) + '">Add workflow</text>');
    }
    if (g.feature === "merged") {
      parts.push('<path d="M215 ' + featY + ' C 290 ' + featY + ', 300 ' + mainY + ', 345 ' + mainY + '" fill="none" stroke="' + c + '" stroke-width="3"/>');
    }
    // main commits
    if (g.main >= 1) {
      parts.push('<circle cx="110" cy="' + mainY + '" r="9" fill="' + (g.pushed ? c : "var(--bg)") + '" stroke="' + c + '" stroke-width="3"/>');
      parts.push('<text x="62" y="' + (mainY + 26) + '">Add portfolio' + (g.pushed ? "" : " (local only)") + "</text>");
    }
    if (g.main >= 2) {
      parts.push('<circle cx="345" cy="' + mainY + '" r="9" fill="' + c + '" stroke="' + c + '" stroke-width="3"/>');
      parts.push('<text x="305" y="' + (mainY + 26) + '">Merge PR #1</text>');
    }
    parts.push("</svg>");
    return parts.join("");
  }

  function renderDetail() {
    var s = STEPS[current];
    detailEl.innerHTML = "";

    var prog = el("div", "progress");
    var bar = el("div");
    bar.style.width = Math.round(((current + 1) / STEPS.length) * 100) + "%";
    prog.appendChild(bar);
    detailEl.appendChild(prog);

    var head = el("div", "step-head");
    head.appendChild(el("h3", "", s.title));
    head.appendChild(el("span", "chip", s.where));
    detailEl.appendChild(head);
    detailEl.appendChild(el("p", "step-count", "Step " + (current + 1) + " of " + STEPS.length));

    // flow diagram
    var flow = el("div", "flow");
    flow.setAttribute("aria-label", "Where this step happens");
    var labels = {
      laptop: ["Your laptop", "code and git"],
      github: ["GitHub repo", "stores code"],
      actions: ["GitHub Actions", "runs the pipeline"],
      pages: ["GitHub Pages", "hosts the site"],
      recruiter: ["Recruiter", "opens the link"]
    };
    NODES.forEach(function (n, i) {
      var node = el("div", "node" + (s.nodes.indexOf(n) >= 0 ? " on" : ""), labels[n][0] + "<small>" + labels[n][1] + "</small>");
      flow.appendChild(node);
      if (i < NODES.length - 1) {
        var both = s.nodes.indexOf(n) >= 0 && s.nodes.indexOf(NODES[i + 1]) >= 0;
        flow.appendChild(el("span", "arrow" + (both ? " on" : ""), "&rarr;"));
      }
    });
    detailEl.appendChild(flow);

    var map = el("div", "branchmap", branchSVG(s.git));
    detailEl.appendChild(map);

    // commands
    if (s.cmds.length) {
      detailEl.appendChild(el("h3", "", "Commands"));
      s.cmds.forEach(function (c) {
        detailEl.appendChild(window.makeCmd(c.c));
        detailEl.appendChild(el("p", "cmd-note", c.d));
      });
    } else {
      detailEl.appendChild(el("p", "cmd-note", "No command here. This step is done in the browser."));
    }

    // what happens
    detailEl.appendChild(el("h3", "", "What happens"));
    var ul = el("ul", "happens");
    s.happens.forEach(function (h) { ul.appendChild(el("li", "", h)); });
    detailEl.appendChild(ul);

    detailEl.appendChild(el("div", "equiv", "<b>Equivalent:</b> " + s.equiv));

    // nav buttons
    var nav = el("div", "step-nav");
    var back = el("button", "btn", "Back");
    back.type = "button";
    back.disabled = current === 0;
    back.addEventListener("click", function () { go(current - 1); });
    var next = el("button", "btn primary", current === STEPS.length - 1 ? "Start again" : "Next");
    next.type = "button";
    next.addEventListener("click", function () { go(current === STEPS.length - 1 ? 0 : current + 1); });
    nav.appendChild(back);
    nav.appendChild(next);
    detailEl.appendChild(nav);
  }

  function go(i) {
    current = Math.max(0, Math.min(STEPS.length - 1, i));
    renderList();
    renderDetail();
    // Keep the active step visible inside the list only. scrollIntoView would
    // also scroll the whole page, which is wrong on first load.
    var active = listEl.querySelector("button.active");
    if (active) {
      listEl.scrollTop = active.offsetTop - listEl.clientHeight / 2 + active.offsetHeight / 2;
      listEl.scrollLeft = active.offsetLeft - listEl.clientWidth / 2 + active.offsetWidth / 2;
    }
  }

  document.getElementById("stepper").addEventListener("keydown", function (e) {
    if (e.target.tagName === "TEXTAREA" || e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight") { go(current + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { go(current - 1); e.preventDefault(); }
  });

  go(0);

  /* ---------- Pipeline explorer ---------- */
  var panel = document.getElementById("yaml-panel");
  var activeKey = null;

  function showBlock(key) {
    var d = YAML_BLOCKS[key];
    if (!d) return;
    activeKey = key;
    panel.innerHTML =
      '<p class="tip">Hover or click any part of the file</p>' +
      "<h3>" + d.title + "</h3>" +
      "<p>" + d.what + "</p>" +
      '<div class="equiv"><b>GitLab equivalent:</b> ' + d.gitlab + "</div>";
    document.querySelectorAll("[data-key]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-key") === key);
    });
  }

  document.querySelectorAll("[data-key]").forEach(function (b) {
    var key = b.getAttribute("data-key");
    b.addEventListener("mouseenter", function () { showBlock(key); });
    b.addEventListener("focus", function () { showBlock(key); });
    b.addEventListener("click", function () { showBlock(key); });
  });
  showBlock("deploy");

  /* ---------- Filter for the tables ---------- */
  document.querySelectorAll("input[data-filter]").forEach(function (input) {
    var table = document.getElementById(input.getAttribute("data-filter"));
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      table.querySelectorAll("tbody tr").forEach(function (tr) {
        tr.style.display = tr.textContent.toLowerCase().indexOf(q) >= 0 ? "" : "none";
      });
    });
  });
})();
