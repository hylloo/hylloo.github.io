---
layout: ../layouts/Tapaus.astro
title: "Agents"
sivuOtsikko: "How I build with AI agents"
lang: en
kuvaus: "AI helpers draft changes in locked workspaces, automated checks test everything, and I decide every release."
faktat:
  - otsikko: "Role"
    arvo: "Designer & release owner"
  - otsikko: "Scale (4 months)"
    arvo: "3,860 changes, 9 projects"
  - otsikko: "Tests"
    arvo: "2,699 test files"
  - otsikko: "Rolled back"
    arvo: "~0.1%"
---

<figure class="kuva">
<img src="/kuvat/card-pipeline.jpg" width="1280" height="720" alt="Illustration of glass task cubes passing through checkpoint gates." />
</figure>

1. **Task card:** clear scope and acceptance rules before starting (1,455 done, 4,712 archived).
2. **Locked workspace:** no passwords, no publish rights, no open internet.
3. **Automated tests:** run against the trusted existing version.
4. **Cross-review and my call:** a second model looks for flaws, and I approve every release.
5. **Circuit breaker:** five distinct failures in a short window pause new runs automatically.

See also: [System v2 Upgrade](/system-v2).
