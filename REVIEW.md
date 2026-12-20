# Review and verification

## Executed checks

- 24 authored lessons with examples, solutions, unfinished starters, and quiz metadata.
- 99 execution checks passed using native PowerShell 7.
- 8 engine and metadata tests passed.
- Runnable counterexamples exercise wrong boundary, filtering, scope, or failure behaviour where specified.
- Reference examples are included in execution checks. SQL scripts share one parser between browser and native checks, including quoted semicolons, comments, and trigger bodies.
- Metadata validation checks unique routes, fixtures, diagrams, supported runtimes, and complete external-lab labels.

## Review boundaries

PowerShell examples and solutions are tested in real PowerShell 7. The website does not execute PowerShell. It lets you edit and download scripts, run them in an empty local practice folder, and compare pasted output. A matching pasted result is a practice aid, not proof that the script is correct.

0 external-tool labs are present. Their platform examples are documented and labelled; they were not executed against real vendor services. Native/Pyodide checks cannot establish production performance, distributed guarantees, cloud permissions, or full DAX/M equivalence.

Core-concept review checks the distinctions relevant to this course: PowerShell, scripting, automation, pipelines, objects, functions, files, errors. The central hub records cross-course coverage and final release status.

## Shared fixes

The learning engine preserves output when answering quizzes, ignores stale worker events, validates stored progress, handles cancellation, packages imported assets, and keeps local-only tool practice separate from browser execution. Progress is keyed by stable lesson IDs.
