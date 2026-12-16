(() => {
  const owner = "I-Love-PETs";
  const repo = "i-love-pets.github.io";
  const repoUrl = `https://github.com/${owner}/${repo}`;

  function makeButton(label, href, kind) {
    const button = document.createElement("a");
    button.className = `github-actions__button github-actions__button--${kind}`;
    button.href = href;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
    button.setAttribute("aria-label", `${label} ${owner}/${repo} on GitHub`);
    button.title = `${label} ${owner}/${repo} on GitHub`;
    button.textContent = label;
    return button;
  }

  function mountGitHubActions() {
    if (document.querySelector(".github-actions")) return;

    const actions = document.createElement("nav");
    actions.className = "github-actions";
    actions.setAttribute("aria-label", "GitHub project actions");

    const sponsor = document.createElement("iframe");
    sponsor.className = "github-actions__sponsor";
    sponsor.src = "https://github.com/sponsors/hardlyhuman/button";
    sponsor.title = "Sponsor I ❤️ PETs on GitHub";
    sponsor.width = "114";
    sponsor.height = "32";
    sponsor.loading = "lazy";
    sponsor.referrerPolicy = "no-referrer";

    const repositoryActions = document.createElement("div");
    repositoryActions.className = "github-actions__repository";
    repositoryActions.append(
      makeButton("Star", repoUrl, "star"),
      makeButton("Fork", `${repoUrl}/fork`, "fork")
    );
    actions.append(sponsor, repositoryActions);

    document.body.append(actions);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountGitHubActions);
  } else {
    mountGitHubActions();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(mountGitHubActions);
  }
})();
