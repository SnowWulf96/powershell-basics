// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "shell-command-cmdlet-and-parameter",
    "title": "Shell, command, cmdlet, and parameter",
    "pattern": "command|cmdlet|shell|parameter",
    "explanation": "A shell is an environment for running commands. A cmdlet is a PowerShell command designed to accept and return structured values. Parameters are named inputs to a command; the value after a parameter supplies its setting.",
    "example": "Get-ChildItem -Path . runs Get-ChildItem with its Path parameter set to the current folder, represented by a dot.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_command_syntax"
  },
  {
    "id": "variables-types-and-the-dollar-sign",
    "title": "Variables, types, and the dollar sign",
    "pattern": "variable|type|\\$",
    "explanation": "A variable is a name for a value. In PowerShell a dollar sign marks that name when you use it. A type describes the kind of value, such as text, a whole number, or an object with properties.",
    "example": "After $count = 3, $count contains the number 3; \"$count\" builds text containing its displayed value.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_variables"
  },
  {
    "id": "single-quotes-and-double-quotes",
    "title": "Single quotes and double quotes",
    "pattern": "quot|interpolat|string",
    "explanation": "Single-quoted strings preserve ordinary text literally. Double-quoted strings expand variable references and recognise PowerShell escape sequences. Use a subexpression, $(...), when you need to evaluate something more complex inside double quotes.",
    "example": "With $name = \"Sam\", 'Hi $name' prints Hi $name, while \"Hi $name\" prints Hi Sam. \"$($item.Name)\" evaluates the Name property.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_quoting_rules"
  },
  {
    "id": "arrays-indexes-and-item-counts",
    "title": "Arrays, indexes, and item counts",
    "pattern": "array|index|zero, one|collection|count",
    "explanation": "An array holds values in order. An index is an item’s numbered position, starting at 0. Count tells you how many items there are, not the index of the final item. @(... ) collects pipeline output into an array, including zero or one result.",
    "example": "For $names = @(\"Sam\", \"Jo\"), $names[0] is Sam, $names[-1] is Jo, and $names.Count is 2.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_arrays"
  },
  {
    "id": "hashtables-keys-and-values",
    "title": "Hashtables, keys, and values",
    "pattern": "hashtable|key|lookup",
    "explanation": "A hashtable looks up values using labels called keys. It differs from an array, which looks up items by numbered position. Keys let you express meanings such as Host and Port instead of remembering positions.",
    "example": "$settings = @{ Host = \"localhost\"; Port = 5432 }; $settings[\"Port\"] retrieves 5432.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_hash_tables"
  },
  {
    "id": "objects-properties-and-methods",
    "title": "Objects, properties, and methods",
    "pattern": "object|propert|method",
    "explanation": "An object bundles information and operations about something. Properties are its named pieces of information; methods are operations it can perform. A PowerShell pipeline usually passes these objects, rather than just the text you see on screen.",
    "example": "A file object can have Name and Length properties. $file.Name reads its name; displaying a formatted table is only one view of that object.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_objects"
  },
  {
    "id": "pipelines-and-the-current-object",
    "title": "Pipelines and the current object $_",
    "pattern": "pipeline|Where-Object|Select-Object|ForEach-Object",
    "explanation": "The pipe symbol | passes one command’s output to the next command. In processing script blocks, $_ refers to the current object being handled. Filtering keeps selected objects; selecting properties keeps selected information from them.",
    "example": "Get-ChildItem | Where-Object { $_.Length -gt 100 } keeps files whose Length is greater than 100.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines"
  },
  {
    "id": "formatting-versus-data",
    "title": "Formatting versus data",
    "pattern": "format|Select-Object",
    "explanation": "Data objects can still be filtered, measured, and exported. Formatting commands prepare display instructions for the screen. Putting a formatting command in the middle of a data pipeline can replace the original objects with formatting records.",
    "example": "Select-Object Name, Length selects fields for later processing. Format-Table Name, Length is normally the final display step.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/format-table"
  },
  {
    "id": "sort-group-and-measure",
    "title": "Sort, group, and measure",
    "pattern": "sort|group|measure",
    "explanation": "Sorting changes the order of items. Grouping puts items with the same selected property together. Measuring calculates a summary such as a count or sum. These operations answer different questions about a collection.",
    "example": "Sort-Object Length orders files; Group-Object Extension gathers matching file types; Measure-Object Length -Sum totals their sizes.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/measure-object"
  },
  {
    "id": "conditions-and-comparison-operators",
    "title": "Conditions and comparison operators",
    "pattern": "condition|comparison|branch|switch",
    "explanation": "A condition is a question used to choose what runs. PowerShell writes comparisons with named operators: -eq means equal, -ne not equal, -gt greater than, and -ge greater than or equal. A branch is one path through if/else or switch.",
    "example": "$count -ge 3 is true when count is at least three. Use = to assign a value, rather than to compare it.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_comparison_operators"
  },
  {
    "id": "loops-foreach-and-while",
    "title": "Loops, foreach, and while",
    "pattern": "loop|foreach|while|repeat",
    "explanation": "A loop repeats instructions. foreach visits each item in a collection; while repeats as long as its condition remains true. The loop body must make progress or a while loop may never end.",
    "example": "foreach ($name in $names) processes every name. foreach is language syntax; ForEach-Object is a command for processing pipeline input.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_foreach"
  },
  {
    "id": "functions-scope-and-output",
    "title": "Functions, scope, and output",
    "pattern": "function|scope|return|output",
    "explanation": "A function gives reusable instructions a name. Scope means where a variable name is visible. PowerShell sends uncaptured expression results into a function’s success output; return does not hide earlier output, and it ends that call when reached.",
    "example": "A stray string such as \"starting\" can become part of a function’s returned data. Use a suitable diagnostic stream when that message is not a result.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions"
  },
  {
    "id": "begin-process-and-end-blocks",
    "title": "begin, process, and end blocks",
    "pattern": "begin|process|pipeline input",
    "explanation": "A pipeline-aware function can prepare once in begin, handle each incoming item in process, and finish once in end. Binding connects incoming values to declared parameters. Without a suitable process block, a function may not handle each input as intended.",
    "example": "Three incoming records should each pass through process; an initial connection can be prepared once in begin.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_methods"
  },
  {
    "id": "terminating-errors-and-try-catch",
    "title": "Terminating errors and try/catch",
    "pattern": "error|try|catch|ErrorAction",
    "explanation": "A terminating error stops the current operation so try/catch can handle it. Some cmdlets instead report a non-terminating error and continue. -ErrorAction Stop asks a supporting cmdlet to turn that reported error into a terminating one.",
    "example": "Get-Item missing.txt -ErrorAction Stop can be caught in catch. Catching an error should lead to a defined response, rather than a misleading success message.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally"
  },
  {
    "id": "parameter-validation",
    "title": "Parameter validation",
    "pattern": "validat|ValidateRange|ValidateSet",
    "explanation": "Validation checks that inputs meet a rule before the main operation runs. Type declarations and validation attributes can reject unsuitable inputs. A validation failure is different from a later runtime failure such as a lost connection.",
    "example": "[ValidateRange(1,10)] on an integer parameter rejects 0 and 11 before the function performs its work.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_parameters"
  },
  {
    "id": "output-streams-and-diagnostics",
    "title": "Output streams and diagnostics",
    "pattern": "stream|diagnostic|Write-Verbose|Write-Error",
    "explanation": "PowerShell has separate channels for successful result objects and messages such as errors, warnings, and verbose diagnostics. Choosing a channel lets callers process data without treating progress messages as records.",
    "example": "Write-Output emits result data. Write-Verbose provides optional detail, while Write-Warning reports a warning.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_output_streams"
  },
  {
    "id": "paths-literal-paths-and-working-folders",
    "title": "Paths, literal paths, and working folders",
    "pattern": "path|folder|LiteralPath",
    "explanation": "A path identifies a file or folder. A relative path starts from the current working folder; an absolute path names its location fully. Some Path parameters interpret wildcard characters, whereas LiteralPath treats the supplied path exactly.",
    "example": "A filename report[1].csv contains brackets. -LiteralPath prevents those brackets from being interpreted as a wildcard pattern.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_path_syntax"
  },
  {
    "id": "csv-and-json",
    "title": "CSV and JSON",
    "pattern": "CSV|JSON|serialis",
    "explanation": "CSV stores rows and fields as text, with quoting rules for separators inside a field. JSON stores nested objects, arrays, and values. Serialisation converts structured values into a portable text representation; reading it back should preserve the needed fields and types.",
    "example": "Use Export-Csv/Import-Csv for tabular rows, and ConvertTo-Json/ConvertFrom-Json for nested data. Set adequate JSON depth for the nested structure.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertto-json"
  },
  {
    "id": "scripts-splatting-and-modules",
    "title": "Scripts, splatting, and modules",
    "pattern": "script|splat|module|import",
    "explanation": "A script is a saved set of commands, commonly a .ps1 file. Splatting supplies a set of arguments from a hashtable using @name. A module packages reusable commands and explicitly controls which ones other code can import.",
    "example": "$options = @{ Path = \".\"; File = $true }; Get-ChildItem @options supplies two named arguments. A .psm1 module is reusable code, rather than a record of terminal output.",
    "reading": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_splatting"
  },
  {
    "id": "whatif-shouldprocess-and-side-effects",
    "title": "WhatIf, ShouldProcess, and side effects",
    "pattern": "WhatIf|ShouldProcess|side effect|guard",
    "explanation": "A side effect changes something outside a calculation, such as a file or database. SupportsShouldProcess provides the WhatIf/Confirm interface, but code must place the actual change behind a ShouldProcess decision. A preview message alone is not a safety guard.",
    "example": "A real -WhatIf run leaves the practice file unchanged. A helper that bypasses the guard can still perform a change, so test the effect rather than the wording.",
    "reading": "https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess"
  }
];
