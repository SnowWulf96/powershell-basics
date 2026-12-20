# PowerShell

[Open the course](https://snowwulf96.github.io/powershell-basics/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Objects, pipelines, functions, errors, files, and reusable administration scripts.

24 lessons across 8 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

You can start with this course. See the hub for suggested routes.

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | Find your feet | 3 | Find commands and read their help; Store values and understand their types; Build messages with the right quotes |
| 2 | Keep related values together | 3 | Handle zero, one, or many values; Look up values by key; Work with objects and properties |
| 3 | Build an object pipeline | 3 | Filter objects with a condition; Select data before formatting it; Sort, group, and measure a collection |
| 4 | Choose and repeat | 3 | Choose a branch with comparisons; Process every item with foreach; Repeat a condition and map a status |
| 5 | Reusable commands | 3 | Give a reusable job a name; Return useful output without surprises; Accept pipeline input one object at a time |
| 6 | Make failures understandable | 3 | Catch an expected command failure; Reject invalid parameters early; Separate data from diagnostics |
| 7 | Read and write small data | 3 | Use explicit paths and literal names; Export and import structured CSV; Round-trip nested JSON |
| 8 | Put the pieces together | 3 | Create a small script with parameters; Package reusable functions in a module; Add a real WhatIf guard to a change |

## Practice environment

PowerShell examples and solutions are tested in real PowerShell 7. The website does not execute PowerShell. It lets you edit and download scripts, run them in an empty local practice folder, and compare pasted output. A matching pasted result is a practice aid, not proof that the script is correct.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and PowerShell 7. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:powershell
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 99 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [Get-Command](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-command?view=powershell-7.5)
- [Variables](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_variables?view=powershell-7.5)
- [Quoting rules](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_quoting_rules?view=powershell-7.5)
- [Arrays](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_arrays?view=powershell-7.5)
- [Hashtables](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_hash_tables?view=powershell-7.5)
- [Get-Member](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-member?view=powershell-7.5)
- [Where-Object](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/where-object?view=powershell-7.5)
- [Select-Object](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/select-object?view=powershell-7.5)
- [Measure-Object](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/measure-object?view=powershell-7.5)
- [Comparison operators](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_comparison_operators?view=powershell-7.5)
- [foreach](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_foreach?view=powershell-7.5)
- [switch](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_switch?view=powershell-7.5)
- [Functions](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions?view=powershell-7.5)
- [return and pipeline output](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_return?view=powershell-7.5)
- [Parameter validation attributes](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_parameters?view=powershell-7.5)
- [try, catch, finally](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally?view=powershell-7.5)
- [Output streams](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_output_streams?view=powershell-7.5)
- [Get-Content](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-content?view=powershell-7.5)
- [Import-Csv](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/import-csv?view=powershell-7.5)
- [ConvertFrom-Json](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertfrom-json?view=powershell-7.5)
- [Splatting](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_splatting?view=powershell-7.5)
- [Modules](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_modules?view=powershell-7.5)
- [ShouldProcess and WhatIf](https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess?view=powershell-7.5)
