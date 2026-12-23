# PowerShell

[Open the course](https://snowwulf96.github.io/powershell-basics/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Objects, pipelines, functions, errors, files, and reusable administration scripts.

24 focused lessons in 8 modules, with 20 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

You can start here; the hub also has suggested role-based paths.

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | Find your feet | Find commands and read their help; Store values and understand their types; Build messages with the right quotes |
| 2 | Keep related values together | Handle zero, one, or many values; Look up values by key; Work with objects and properties |
| 3 | Build an object pipeline | Filter objects with a condition; Select data before formatting it; Sort, group, and measure a collection |
| 4 | Choose and repeat | Choose a branch with comparisons; Process every item with foreach; Repeat a condition and map a status |
| 5 | Reusable commands | Give a reusable job a name; Return useful output without surprises; Accept pipeline input one object at a time |
| 6 | Make failures understandable | Catch an expected command failure; Reject invalid parameters early; Separate data from diagnostics |
| 7 | Read and write small data | Use explicit paths and literal names; Export and import structured CSV; Round-trip nested JSON |
| 8 | Put the pieces together | Create a small script with parameters; Package reusable functions in a module; Add a real WhatIf guard to a change |

## Practice environment

The website does not execute PowerShell. It supports editing, downloading, and comparing reported output from local PowerShell 7 practice. The native curriculum checks separately execute the authored PowerShell examples. A matching pasted result is not proof of a learner’s script.

0 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and PowerShell 7. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:powershell
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 99 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).
