// Original teaching material for PowerShell 7. Code runs locally, not in this web page.
const about = topic => `https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/${topic}?view=powershell-7.5`;
const command = (module, name) => `https://learn.microsoft.com/en-us/powershell/module/${module}/${name}?view=powershell-7.5`;
const source = (label,url) => [[label,url]];
function lesson(config) {
  return {
    id:config.id,title:config.title,minutes:config.minutes || 10,intro:config.takeaways[0],
    paragraphs:config.paragraphs,analogy:config.analogy,takeaways:config.takeaways,gotcha:config.gotcha,
    example:config.example,
    steps:config.steps || ['Read the code and predict the success output.','Copy it into a local PowerShell 7 session in a practice folder and run it.','Change one value, run again, and explain the difference.'],
    exercise:{prompt:config.prompt,starter:config.starter,solution:config.solution,tests:config.tests,hints:config.hints,expectedOutput:config.expectedOutput},
    quiz:{question:config.question,options:config.options,correct:config.correct || 0,explanation:config.explanation},
    language:'powershell',sources:config.sources
  };
}
const module = (id,title,tagline,color,lessons) => ({id,title,tagline,color,lessons});
const people = `$people = @(\n    [pscustomobject]@{ Name='Sam'; Score=7; Team='A' }\n    [pscustomobject]@{ Name='Alex'; Score=4; Team='B' }\n    [pscustomobject]@{ Name='Jo'; Score=9; Team='A' }\n)\n`;

export const modules = [
  module('first-steps','Find your feet','Commands, values, and messages.','#88c3ec',[
    lesson({id:'command-discovery',title:'Find commands and read their help',
      paragraphs:[
        'PowerShell is a shell and an automation language. Commands often use Verb-Noun names such as Get-Item. Get-Command discovers commands; Get-Help explains their parameters and examples. Use full command names in shared scripts so a reader does not need to know your aliases.',
        'This course targets PowerShell 7. The website lets you edit and copy code, then compare output you paste back; it does not execute PowerShell in your browser. Open a local PowerShell 7 session in a practice folder. The examples use made-up data and local practice files. Help detail depends on the help installed on your machine.'
      ],analogy:'Get-Command is the tool catalogue; Get-Help is the instruction sheet for a particular tool.',
      takeaways:['Discover commands instead of guessing their spelling.','Verb-Noun names make command purpose easier to read.','Use a local PowerShell 7 session for these exercises.'],
      gotcha:'Windows PowerShell 5.1 and PowerShell 7 are different editions. Some commands and features vary by platform and installed modules.',
      example:"$command = Get-Command -Name Get-ChildItem\n$command.Name\n# Explore locally: Get-Help Get-ChildItem -Examples\n",
      prompt:'Use Get-Command to find Get-Date. Store the command in $found, store its Name property in $commandName, and output $commandName.',
      starter:"$found = $null\n$commandName = ''\n$commandName\n",
      solution:"$found = Get-Command -Name Get-Date\n$commandName = $found.Name\n$commandName\n",
      tests:"if ($null -eq $found -or $found.Name -ne 'Get-Date') { throw 'Find Get-Date with Get-Command.' }\nif ($commandName -ne 'Get-Date') { throw 'Read the command Name property.' }",
      expectedOutput:'Get-Date',hints:['Use Get-Command -Name Get-Date.','A property is read with a dot: $found.Name.'],
      question:'Which command explains how another command is used?',options:['Get-Help','Get-Date','Write-Output'],explanation:'Get-Help describes a command and its parameters; Get-Command helps you discover it.',
      sources:source('Get-Command',command('microsoft.powershell.core','get-command'))}),

    lesson({id:'variables-types',title:'Store values and understand their types',
      paragraphs:[
        'Variables start with a dollar sign. An assignment such as $count = 3 stores a value; using $count reads it. PowerShell values have types, including integers, strings, Booleans, arrays, and objects. $true, $false, and $null are built-in values.',
        'Text and numbers behave differently. Converting with [int] makes the intention explicit when a string contains a whole number. A variable can normally be reassigned to another type; a type constraint such as [int]$count restricts later assignments. Choose names that explain the value’s purpose.'
      ],analogy:'A variable is a labelled place to keep a value; its type describes what kind of thing is inside.',
      takeaways:['Use $name to assign and read a variable.','Text that looks numeric is still text until converted.','Use explicit conversion when calculation needs a number.'],
      gotcha:'PowerShell can convert types implicitly. Do not rely on a surprising conversion when your code needs a clear numeric contract.',
      example:"$text = '12'\n$number = [int]$text\n$number + 2\n$number.GetType().Name\n",
      prompt:'Set $text to the string 12. Convert it to an integer in $number. Store $number + 2 in $total, then output $total.',
      starter:"$text = '12'\n$number = $text\n$total = 0\n$total\n",
      solution:"$text = '12'\n$number = [int]$text\n$total = $number + 2\n$total\n",
      tests:"if ($number -isnot [int]) { throw 'Convert the text with [int].' }\nif ($number -ne 12 -or $total -ne 14) { throw 'Add 2 to the converted number.' }",
      expectedOutput:'14',hints:['Use [int]$text.','Assignments do not automatically display a value; output $total on its own line.'],
      question:'Which value is a Boolean?',options:["'True'",'$true','12'],correct:1,explanation:'$true is a Boolean; quoted True is a string.',
      sources:source('Variables',about('about_variables'))}),

    lesson({id:'strings-quoting',title:'Build messages with the right quotes',
      paragraphs:[
        'Single-quoted strings preserve most characters literally. Double-quoted strings expand variables. If $name is Sam, "Hello, $name!" includes that value, while \'Hello, $name!\' includes the variable name as text.',
        'Use a subexpression such as $($person.Name) when an expandable string needs a property or calculation. The format operator is another option: "{0}: {1}" -f $name, $score. Interactive Read-Host returns input at the terminal; the runnable examples here use assigned demonstration values so they never wait for a response.'
      ],analogy:'An expandable string is a message template with labelled spaces for your values.',
      takeaways:['Single quotes are literal; double quotes expand variables.','Use $() around a property or calculation inside an expandable string.','Keep interactive input separate from reusable calculation code.'],
      gotcha:'"$person.Name" does not expand the Name property as intended. Use "$($person.Name)".',
      example:"$name = 'Sam'\n\"Hello, $name!\"\n'Hello, $name!'\n",
      prompt:'Set $name to Sam. Create $greeting equal to Hello, Sam! using $name, and $literal equal to the literal text Hello, $name! Output $greeting.',
      starter:"$name = 'Sam'\n$greeting = ''\n$literal = ''\n$greeting\n",
      solution:"$name = 'Sam'\n$greeting = \"Hello, $name!\"\n$literal = 'Hello, $name!'\n$greeting\n",
      tests:"if ($greeting -cne 'Hello, Sam!') { throw 'Expand the name in the greeting.' }\nif ($literal -cne 'Hello, $name!') { throw 'Preserve the variable name in the literal string.' }",
      expectedOutput:'Hello, Sam!',hints:['Use double quotes for $greeting.','Use single quotes for $literal.'],
      question:'Which string expands a property correctly?',options:['"$person.Name"','"$($person.Name)"',"'$person.Name'"],correct:1,explanation:'The subexpression evaluates the property before inserting it into the string.',
      sources:source('Quoting rules',about('about_quoting_rules'))})
  ]),

  module('collections','Keep related values together','Arrays, lookup tables, and objects.','#a9d69b',[
    lesson({id:'arrays-counts',title:'Handle zero, one, or many values',
      paragraphs:[
        'An array keeps several values in order. @() creates an empty array or collects the results of an expression as an array. Indexes start at zero, and index -1 refers to the last item. Use Count to ask how many elements you have.',
        'A command can emit no objects, one object, or many objects. Collecting its result with @() gives your next step a consistent array shape. This matters when one returned object has its own Count property, which may mean something different from the number of returned objects.'
      ],analogy:'Whether a delivery contains zero, one, or several items, put its results in the same kind of basket before counting.',
      takeaways:['Use @() when your code needs a predictable array result.','Array indexes start at zero.','Test zero, one, and many results.'],
      gotcha:'Do not assume every command always returns an array. Also distinguish a collection’s Count from a Count property on one returned object.',
      example:"$empty = @()\n$one = @(7)\n$many = @(7, 8, 9)\n$empty.Count\n$one.Count\n$many[-1]\n",
      prompt:'Define Get-ResultCount($Items), returning the number of items using @($Items).Count. Output counts for @(), @(7), and @(7,8,9), one per line.',
      starter:"function Get-ResultCount { param($Items) 0 }\nGet-ResultCount -Items @()\nGet-ResultCount -Items @(7)\nGet-ResultCount -Items @(7,8,9)\n",
      solution:"function Get-ResultCount {\n    param($Items)\n    @($Items).Count\n}\nGet-ResultCount -Items @()\nGet-ResultCount -Items @(7)\nGet-ResultCount -Items @(7,8,9)\n",
      tests:"if ((Get-ResultCount -Items @()) -ne 0) { throw 'An empty collection has count 0.' }\nif ((Get-ResultCount -Items @(7)) -ne 1) { throw 'One result has count 1.' }\nif ((Get-ResultCount -Items @(7,8,9)) -ne 3) { throw 'Count all three results.' }",
      expectedOutput:'0\n1\n3',hints:['Wrap the parameter in @(...).','Output @($Items).Count from the function.'],
      question:'What does @($results) provide?',options:['A consistent array wrapper','A string representation','A dictionary key'],explanation:'The array subexpression collects the expression’s output into an array.',
      sources:source('Arrays',about('about_arrays'))}),

    lesson({id:'hashtables',title:'Look up values by key',
      paragraphs:[
        'A hashtable maps keys to values, written @{ tea = 5; coffee = 3 }. Read an entry with $stock["tea"] and assign to that expression to update it. ContainsKey() checks whether a key exists; a missing key and a key whose value is $null are different cases.',
        'A regular PowerShell hashtable does not guarantee the presentation order of entries. Sort keys when you need deterministic output, or use [ordered]@{} when insertion order is part of your design. A lookup table is useful for counts, configuration, and matching identifiers.'
      ],analogy:'Instead of asking for item number 0, ask for the value labelled tea.',
      takeaways:['Hashtables store key/value pairs.','Use ContainsKey() when a missing key needs explicit treatment.','Do not rely on ordinary hashtable enumeration order.'],
      gotcha:'Dot notation can collide with hashtable members such as Keys. Bracket notation makes an intended data-key lookup clear.',
      example:"$stock = @{ tea = 5; coffee = 3 }\n$stock['tea'] += 2\n$stock['tea']\n$stock.ContainsKey('milk')\n",
      prompt:'Create $stock with tea = 3. Increase tea by 2. Set $milkStock to the milk entry when present, otherwise 0. Output tea stock, then milk stock.',
      starter:"$stock = @{ tea = 3 }\n$milkStock = -1\n$stock['tea']\n$milkStock\n",
      solution:"$stock = @{ tea = 3 }\n$stock['tea'] += 2\n$milkStock = if ($stock.ContainsKey('milk')) { $stock['milk'] } else { 0 }\n$stock['tea']\n$milkStock\n",
      tests:"if ($stock['tea'] -ne 5) { throw 'Increase tea stock from 3 to 5.' }\nif ($milkStock -ne 0 -or $stock.ContainsKey('milk')) { throw 'Use a default for a missing key without inventing stock.' }",
      expectedOutput:'5\n0',hints:['Update the existing entry with +=.','Use an if expression and ContainsKey().'],
      question:'How do you explicitly test whether milk is a key?',options:["$stock.ContainsKey('milk')","$stock -eq 'milk'",'$stock.Count'],explanation:'ContainsKey() asks about membership of the key, rather than the truthiness of a value.',
      sources:source('Hashtables',about('about_hash_tables'))}),

    lesson({id:'objects-properties',title:'Work with objects and properties',
      paragraphs:[
        'PowerShell works with objects, not only lines of text. An object has properties that describe it and methods that perform actions. A file object, for example, has a Name property. Get-Member helps you inspect the members of objects in a pipeline.',
        '[pscustomobject]@{} creates a small object with named properties of your own. That gives later commands meaningful fields to filter, select, and export. Shape the data first and format it for display only at the end.'
      ],analogy:'An object is a labelled record, so a later command can ask for Score rather than guess which word on a line contains it.',
      takeaways:['Objects carry named properties through the pipeline.','Get-Member describes object members.','Create structured records with [pscustomobject].'],
      gotcha:'Text that looks like a table is not necessarily a collection of objects with those columns. Inspect the actual type and members.',
      example:"$person = [pscustomobject]@{ Name='Sam'; Score=7 }\n$person.Name\n$person.Score\n# Inspect locally: $person | Get-Member\n",
      prompt:'Create $person as a PSCustomObject with Name Sam and Score 7. Set $summary to Sam:7 using those properties. Output $summary.',
      starter:"$person = $null\n$summary = ''\n$summary\n",
      solution:"$person = [pscustomobject]@{ Name='Sam'; Score=7 }\n$summary = '{0}:{1}' -f $person.Name, $person.Score\n$summary\n",
      tests:"if ($person -isnot [pscustomobject]) { throw 'Create a PSCustomObject.' }\nif ($person.Name -ne 'Sam' -or $person.Score -ne 7) { throw 'Add the requested properties.' }\nif ($summary -cne 'Sam:7') { throw 'Read both properties to build the summary.' }",
      expectedOutput:'Sam:7',hints:['Cast a hashtable with [pscustomobject].','Use $person.Name and $person.Score in a format expression.'],
      question:'Which command helps inspect object properties and methods?',options:['Get-Member','Format-Table','Get-Date'],explanation:'Get-Member describes the type and available members of incoming objects.',
      sources:source('Get-Member',command('microsoft.powershell.utility','get-member'))})
  ]),

  module('pipelines','Build an object pipeline','Filter, select, sort, group, and measure.','#c3b3e8',[
    lesson({id:'filter-pipeline',title:'Filter objects with a condition',
      paragraphs:[
        'The pipeline operator | sends one command’s success output to the next command. Where-Object keeps objects that match a condition. In its script block, $_ or $PSItem refers to the current input object.',
        'Use a property comparison such as $_.Score -ge 7 rather than parsing a displayed table. Many commands also have their own provider-level filters; when available and suitable, filtering early can reduce work before objects enter your pipeline.'
      ],analogy:'Let the qualifying records through a gate while keeping each record’s labels intact.',
      takeaways:['Pipelines pass objects between commands.','$_ refers to the current pipeline object.','Filter using data properties rather than display layout.'],
      gotcha:'A filter can return zero, one, or many objects. Wrap results in @() when later code depends on collection shape.',
      example:people+"$people | Where-Object { $_.Score -ge 7 } | ForEach-Object { $_.Name }\n",
      prompt:'Filter $people to Score >= 7 into array $selected. Output their names alphabetically.',
      starter:people+"$selected = @()\n$selected | ForEach-Object { $_.Name }\n",
      solution:people+"$selected = @($people | Where-Object { $_.Score -ge 7 })\n$selected | Sort-Object Name | ForEach-Object { $_.Name }\n",
      tests:"if (@($selected).Count -ne 2) { throw 'Keep the two qualifying records.' }\nif ((@($selected.Name | Sort-Object) -join ',') -ne 'Jo,Sam') { throw 'Keep Jo and Sam, excluding Alex.' }\nif (@($selected | Where-Object { $_.Score -lt 7 }).Count -ne 0) { throw 'Filter the Score property.' }",
      expectedOutput:'Jo\nSam',hints:['Use Where-Object with $_.Score -ge 7.','Sort the qualifying objects by Name before outputting their Name properties.'],
      question:'What does $_ represent inside this Where-Object block?',options:['The complete script','The current input object','The previous error only'],correct:1,explanation:'$_ is the current object being examined by this pipeline script block.',
      sources:source('Where-Object',command('microsoft.powershell.core','where-object'))}),

    lesson({id:'select-properties',title:'Select data before formatting it',
      paragraphs:[
        'Select-Object can produce objects containing a chosen set of properties. Select-Object -ExpandProperty Name instead emits the values of that property. These are different shapes, even if a short display looks similar.',
        'Format-Table and Format-List produce formatting instructions for display. Keep them at the presentation end, rather than before Export-Csv or business calculations. Exporters and later pipeline steps should receive the actual structured records.'
      ],analogy:'Choose which fields belong on the form before deciding how the printer should arrange the form on paper.',
      takeaways:['Select-Object shapes data objects.','-ExpandProperty emits a property’s values.','Format commands belong at the display boundary.'],
      gotcha:'Piping Format-Table into Export-Csv exports formatting data, not the original business records.',
      example:people+"$names = @($people | Select-Object -ExpandProperty Name)\n$names -join ','\n",
      prompt:'Create $projected containing only Name and Score properties from $people. Create $names by expanding Name from $projected. Output the names joined with commas in their original order.',
      starter:people+"$projected = @()\n$names = @()\n$names -join ','\n",
      solution:people+"$projected = @($people | Select-Object Name, Score)\n$names = @($projected | Select-Object -ExpandProperty Name)\n$names -join ','\n",
      tests:"if (@($projected).Count -ne 3) { throw 'Retain all three records.' }\nif ((@($projected[0].PSObject.Properties.Name | Sort-Object) -join ',') -ne 'Name,Score') { throw 'Select only Name and Score.' }\nif (($names -join ',') -cne 'Sam,Alex,Jo' -or $names[0] -isnot [string]) { throw 'Expand Name to string values.' }",
      expectedOutput:'Sam,Alex,Jo',hints:['Select Name, Score without expanding either property.','Then use Select-Object -ExpandProperty Name.'],
      question:'What should usually receive objects before formatting?',options:['Export-Csv','A screen-only table renderer','A console width setting'],explanation:'Export-Csv should receive structured data, not Format-Table output.',
      sources:source('Select-Object',command('microsoft.powershell.utility','select-object'))}),

    lesson({id:'sort-group-measure',title:'Sort, group, and measure a collection',
      paragraphs:[
        'Sort-Object orders records by properties. Group-Object collects records with the same property value and provides each group’s Name, Count, and Group. Measure-Object can calculate counts, sums, minima, maxima, and averages.',
        'These commands answer different questions: order, category membership, and numerical summary. Preserve the underlying objects so you can combine them. When stable output matters, choose an explicit sort order rather than assuming the source always arrives in that order.'
      ],analogy:'Arrange the cards, put matching teams in piles, then count or total what is in the piles.',
      takeaways:['Sorting, grouping, and measurement are separate operations.','Measure numeric properties rather than displayed text.','Make output order explicit.'],
      gotcha:'Group-Object produces group objects. Its Count is group size, not a sum of your business measure.',
      example:people+"$sum = ($people | Measure-Object -Property Score -Sum).Sum\n$sum\n$people | Group-Object Team | Sort-Object Name | ForEach-Object { '{0}:{1}' -f $_.Name, $_.Count }\n",
      prompt:'Set $ordered to $people sorted by Name, $total to the sum of Score, and $teamACount to the size of team A. Output ordered names joined by commas, then total, then teamACount.',
      starter:people+"$ordered = @()\n$total = 0\n$teamACount = 0\n$ordered.Name -join ','\n$total\n$teamACount\n",
      solution:people+"$ordered = @($people | Sort-Object Name)\n$total = ($people | Measure-Object -Property Score -Sum).Sum\n$teamACount = ($people | Group-Object Team | Where-Object Name -eq 'A').Count\n$ordered.Name -join ','\n$total\n$teamACount\n",
      tests:"if (($ordered.Name -join ',') -ne 'Alex,Jo,Sam') { throw 'Sort names alphabetically.' }\nif ($total -ne 20) { throw 'Sum Score rather than counting records.' }\nif ($teamACount -ne 2) { throw 'Find the number of team A members.' }",
      expectedOutput:'Alex,Jo,Sam\n20\n2',hints:['Read the Sum property of Measure-Object -Property Score -Sum.','Find the group named A and read its Count.'],
      question:'What does Measure-Object -Property Score -Sum calculate?',options:['The number of score columns','The total of the Score values','The largest team size'],correct:1,explanation:'-Property identifies the numeric field and -Sum asks for its total.',
      sources:source('Measure-Object',command('microsoft.powershell.utility','measure-object'))})
  ]),

  module('control-flow','Choose and repeat','Comparisons, loops, and branching.','#f0ba83',[
    lesson({id:'conditions',title:'Choose a branch with comparisons',
      paragraphs:[
        'PowerShell comparison operators include -eq, -ne, -gt, -ge, -lt, and -le. Use -and, -or, and -not to combine Boolean conditions. An if/elseif/else chain runs the first matching branch, using braces to group its statements.',
        'String comparisons are normally case-insensitive; -ceq requests a case-sensitive equality comparison. With a collection on the left, operators such as -eq can return matching elements rather than a single Boolean. Use the appropriate shape and do not assume every comparison behaves like a scalar comparison.'
      ],analogy:'A decision tree follows the first route whose condition is satisfied.',
      takeaways:['Use named comparison operators, not = for comparison.','Test the boundary values of each condition.','Scalar and collection comparisons have different result shapes.'],
      gotcha:'-contains asks whether a collection contains a value. It is not a substring search inside one string.',
      example:"$score = 7\nif ($score -ge 5) { 'Passed' } else { 'Keep practising' }\n'PYTHON' -eq 'python'\n'PYTHON' -ceq 'python'\n",
      prompt:'Define Get-Grade($Score): return high for 8 or more, pass for 5 to below 8, otherwise retry. Output Get-Grade 7.',
      starter:"function Get-Grade { param([int]$Score) 'retry' }\nGet-Grade -Score 7\n",
      solution:"function Get-Grade {\n    param([int]$Score)\n    if ($Score -ge 8) { 'high' }\n    elseif ($Score -ge 5) { 'pass' }\n    else { 'retry' }\n}\nGet-Grade -Score 7\n",
      tests:"foreach ($case in @(@(4,'retry'),@(5,'pass'),@(7,'pass'),@(8,'high'),@(9,'high'))) {\n    if ((Get-Grade -Score $case[0]) -cne $case[1]) { throw 'Check the grade boundaries at 5 and 8.' }\n}",
      expectedOutput:'pass',hints:['Check the highest threshold first.','Use -ge for an inclusive lower boundary.'],
      question:'Which is a case-sensitive string equality operator?',options:['-eq','-ceq','-contains'],correct:1,explanation:'The c prefix requests case-sensitive comparison.',
      sources:source('Comparison operators',about('about_comparison_operators'))}),

    lesson({id:'foreach-loops',title:'Process every item with foreach',
      paragraphs:[
        'The foreach statement visits the values in a collection. Write foreach ($item in $items) { ... } and use $item inside the block. Output from the block can be collected by assigning the entire loop result.',
        'The foreach statement and ForEach-Object are related but different constructs. ForEach-Object is a command that processes pipeline input, usually using $_. Use the full name in shared code; the foreach alias can otherwise obscure which form you mean.'
      ],analogy:'Pick up each card once, perform the same step, and put the result in a new pile.',
      takeaways:['foreach visits each collection item.','Loop output can build a new collection.','Distinguish the foreach statement from ForEach-Object.'],
      gotcha:'Changing the collection you are iterating can cause surprises. Build a separate result when transforming it.',
      example:"$numbers = @(1,2,3)\n$squares = @(foreach ($number in $numbers) { $number * $number })\n$squares -join ','\n",
      prompt:'Use a foreach statement to create $doubled from 2,4,6, multiplying each by 2. Preserve $numbers. Output the doubled values joined with commas.',
      starter:"$numbers = @(2,4,6)\n$doubled = @()\n$doubled -join ','\n",
      solution:"$numbers = @(2,4,6)\n$doubled = @(foreach ($number in $numbers) { $number * 2 })\n$doubled -join ','\n",
      tests:"if (($doubled -join ',') -ne '4,8,12') { throw 'Double every supplied item.' }\nif (($numbers -join ',') -ne '2,4,6') { throw 'Preserve the input collection.' }",
      expectedOutput:'4,8,12',hints:['Collect the foreach output inside @(...).','Output $number * 2 from the block.'],
      question:'Which variable is introduced by foreach ($item in $items)?',options:['$item','$_ automatically for this statement','$items is replaced by a string'],explanation:'The foreach statement assigns each value to the variable named in its header.',
      sources:source('foreach',about('about_foreach'))}),

    lesson({id:'while-switch',title:'Repeat a condition and map a status',
      paragraphs:[
        'A while loop checks a condition before each turn. Make sure some value changes so it can finish. A for loop places initialisation, condition, and update in its header. break exits a loop; continue skips to its next turn.',
        'switch matches values against cases. Unlike an if/elseif chain, several matching switch clauses can run unless you stop processing with break. Give an explicit default when an unrecognised value needs a defined response.'
      ],analogy:'Keep trying while work remains, then use a labelled lookup desk to decide what a status means.',
      takeaways:['A loop condition must be able to become false.','switch can match more than one clause.','Use break and default deliberately.'],
      gotcha:'A forgotten counter update can create an endless loop. Stop it in the terminal, then inspect the condition and update.',
      example:"$count = 1\nwhile ($count -le 3) {\n    $count\n    $count++\n}\n$status = 'ok'\nswitch ($status) { 'ok' { 'ready'; break } default { 'unknown' } }\n",
      prompt:'Use while to collect 1,2,3 into $numbers, leaving $next equal to 4. Use switch on status ok to set $label to ready, with unknown as the default. Output joined numbers, then label.',
      starter:"$next = 1\n$numbers = @()\n$status = 'ok'\n$label = 'unknown'\n$numbers -join ','\n$label\n",
      solution:"$next = 1\n$numbers = @(while ($next -le 3) { $next; $next++ })\n$status = 'ok'\n$label = switch ($status) { 'ok' { 'ready'; break } default { 'unknown' } }\n$numbers -join ','\n$label\n",
      tests:"if (($numbers -join ',') -ne '1,2,3' -or $next -ne 4) { throw 'Repeat 1 through 3 and advance the counter.' }\nif ($label -cne 'ready') { throw 'Map ok to ready.' }",
      expectedOutput:'1,2,3\nready',hints:['Output the counter, then increase it on every turn.','Capture the output of switch in $label.'],
      question:'Does switch necessarily run only the first matching clause?',options:['Yes','No; use break when that is the intended behaviour','Only if the value is numeric'],correct:1,explanation:'More than one matching clause can run. break can stop further switch processing.',
      sources:source('switch',about('about_switch'))})
  ]),

  module('functions','Reusable commands','Parameters, scopes, and pipeline input.','#8dd1c6',[
    lesson({id:'function-parameters',title:'Give a reusable job a name',
      paragraphs:[
        'A function groups instructions behind a name. Put a param(...) block at the beginning to declare its inputs. Types make expectations clearer, and defaults let callers omit an argument. Named arguments make calls easier to read.',
        'Use approved verbs where practical and choose a meaningful noun. Mandatory parameters can prompt interactively if omitted, so reusable automation should provide required inputs explicitly. Small functions are easier to test with several examples.'
      ],analogy:'Write one labelled recipe, then supply different ingredients when you use it.',
      takeaways:['Functions receive inputs through parameters.','Defaults cover common calls.','Use explicit named arguments in readable automation.'],
      gotcha:'Function calls do not use C-style parentheses and commas between arguments. Call Get-Greeting -Name Sam, rather than Get-Greeting("Sam").',
      example:"function Get-Greeting {\n    param([string]$Name = 'friend')\n    \"Hello, $Name!\"\n}\nGet-Greeting -Name 'Sam'\nGet-Greeting\n",
      prompt:'Define Get-Greeting with a string parameter Name defaulting to friend. Emit Hello, NAME! Output a call for Sam.',
      starter:"function Get-Greeting { param([string]$Name = 'friend') '' }\nGet-Greeting -Name 'Sam'\n",
      solution:"function Get-Greeting {\n    param([string]$Name = 'friend')\n    \"Hello, $Name!\"\n}\nGet-Greeting -Name 'Sam'\n",
      tests:"if ((Get-Greeting -Name 'Sam') -cne 'Hello, Sam!') { throw 'Use the supplied name.' }\nif ((Get-Greeting -Name 'Alex') -cne 'Hello, Alex!') { throw 'Make the function reusable.' }\nif ((Get-Greeting) -cne 'Hello, friend!') { throw 'Use friend as the default.' }",
      expectedOutput:'Hello, Sam!',hints:['Keep param() as the first function statement.','Emit a double-quoted greeting using $Name.'],
      question:'What supplies a value when an optional argument is omitted?',options:['A default parameter value','The function name','A comment'],explanation:'A default lets the function handle a common call without a supplied argument.',
      sources:source('Functions',about('about_functions'))}),

    lesson({id:'scope-return',title:'Return useful output without surprises',
      paragraphs:[
        'A function runs in its own scope. It can read visible parent-scope values, but ordinary assignments create or change local variables. Pass values as parameters and emit results instead of depending on hidden global changes.',
        'PowerShell emits every uncaptured success-stream result, even without return. return exits the current function or script block; it does not erase earlier output. Write-Host displays an information-stream message and is not a substitute for returning a reusable data object.'
      ],analogy:'Use a separate workbench for a function, and hand back only the result the caller asked for.',
      takeaways:['Prefer parameters and output to hidden state changes.','Uncaptured expressions join a function’s success output.','return ends the scope; it does not hide earlier results.'],
      gotcha:'An uncaptured diagnostic string can turn one numeric result into an array containing both text and a number.',
      example:"function Add-One {\n    param([int]$Number)\n    $result = $Number + 1\n    return $result\n}\n$value = Add-One -Number 4\n$value\n",
      prompt:'Define Add-One(Number) to emit only Number + 1, without changing the outer $counter. Set counter to 10, call Add-One 4 into $answer, then output answer and counter.',
      starter:"$counter = 10\nfunction Add-One { param([int]$Number) 'Working'; $Number }\n$answer = Add-One -Number 4\n$answer\n$counter\n",
      solution:"$counter = 10\nfunction Add-One {\n    param([int]$Number)\n    $localResult = $Number + 1\n    $localResult\n}\n$answer = Add-One -Number 4\n$answer\n$counter\n",
      tests:"$check = @(Add-One -Number 4)\nif ($check.Count -ne 1 -or $check[0] -ne 5) { throw 'Emit only the numeric result, without diagnostic text.' }\nif ((Add-One -Number 9) -ne 10) { throw 'Use the supplied parameter.' }\nif ($counter -ne 10) { throw 'Leave the outer counter unchanged.' }",
      expectedOutput:'5\n10',hints:['Assign intermediate expressions to local variables if you do not want to emit them.','Remove the Working string from the success stream.'],
      question:'What joins a function’s success output?',options:['Only the expression after return','Every uncaptured success-stream result','Only Write-Host messages'],correct:1,explanation:'PowerShell emits success results throughout the function, not only at return.',
      sources:source('return and pipeline output',about('about_return'))}),

    lesson({id:'pipeline-functions',title:'Accept pipeline input one object at a time',
      paragraphs:[
        'An advanced function uses [CmdletBinding()] and parameter attributes. [Parameter(ValueFromPipeline)] allows incoming objects to bind to a parameter when compatible. Put per-object work in process { ... } so every incoming item is handled.',
        'begin runs before input processing, process handles each input object, and end runs after input is complete. Binding by value and binding by property name are separate mechanisms. This exercise uses only a typed integer parameter bound by value.'
      ],analogy:'A function can be a station on the conveyor belt, taking one object and emitting a transformed object.',
      takeaways:['Declare pipeline binding explicitly.','Use process for per-input work.','Keep the function’s output useful to later commands.'],
      gotcha:'A function that works for a direct call can still mishandle several pipeline values if its logic is outside process.',
      example:"function Get-Double {\n    [CmdletBinding()]\n    param([Parameter(ValueFromPipeline)][int]$Number)\n    process { $Number * 2 }\n}\n1,2,3 | Get-Double\n",
      prompt:'Define Get-Double with an integer Number parameter accepting pipeline input. Use process to emit each doubled value. Run 1,2,3 through it.',
      starter:"function Get-Double {\n    [CmdletBinding()]\n    param([Parameter(ValueFromPipeline)][int]$Number)\n    process { $Number }\n}\n1,2,3 | Get-Double\n",
      solution:"function Get-Double {\n    [CmdletBinding()]\n    param([Parameter(ValueFromPipeline)][int]$Number)\n    process { $Number * 2 }\n}\n1,2,3 | Get-Double\n",
      tests:"$values = @(1,2,3 | Get-Double)\nif (($values -join ',') -ne '2,4,6') { throw 'Process every incoming value.' }\nif ((Get-Double -Number 4) -ne 8) { throw 'Support a direct named-parameter call too.' }",
      expectedOutput:'2\n4\n6',hints:['Keep ValueFromPipeline on the parameter.','Put $Number * 2 inside process.'],
      question:'Which block handles each incoming pipeline object?',options:['begin','process','end'],correct:1,explanation:'process is the per-object stage of an advanced function.',
      sources:source('Advanced function parameters',about('about_functions_advanced_parameters'))})
  ]),

  module('errors','Make failures understandable','Catch expected errors and keep output clean.','#e5ad9f',[
    lesson({id:'try-catch',title:'Catch an expected command failure',
      paragraphs:[
        'try/catch handles terminating errors. Many command errors are non-terminating by default, so a catch block might not run unless you request -ErrorAction Stop for the command that may fail. Handle only failures your function can explain or recover from.',
        'finally runs when leaving a try statement and is useful for cleanup. Read an error record’s details, but keep secrets out of logs. This exercise checks for a local practice file without printing machine-dependent error messages.'
      ],analogy:'A backup plan works only for the kind of failure that actually transfers control to it.',
      takeaways:['catch responds to terminating errors.','Use -ErrorAction Stop when a command’s expected error must be caught.','Return a clear result for an expected failure.'],
      gotcha:'An empty catch can turn a broken operation into apparent success. Give the caller an intentional failure result.',
      example:"try {\n    $null = Get-Item -LiteralPath './missing-practice-file.txt' -ErrorAction Stop\n    'Found'\n} catch {\n    'Handled missing file.'\n}\n",
      prompt:'Define Test-PracticeFile(Path), using Get-Item -LiteralPath with -ErrorAction Stop. Emit $true when it succeeds and $false in catch. Output a test for ./missing-practice-file.txt.',
      starter:"function Test-PracticeFile { param([string]$Path) $true }\nTest-PracticeFile -Path './missing-practice-file.txt'\n",
      solution:"function Test-PracticeFile {\n    param([string]$Path)\n    try {\n        $null = Get-Item -LiteralPath $Path -ErrorAction Stop\n        $true\n    } catch {\n        $false\n    }\n}\nTest-PracticeFile -Path './missing-practice-file.txt'\n",
      tests:"if ((Test-PracticeFile -Path './missing-practice-file.txt') -ne $false) { throw 'Return false for the missing practice file.' }\nSet-Content -LiteralPath './present-practice-file.txt' -Value 'demo'\nif ((Test-PracticeFile -Path './present-practice-file.txt') -ne $true) { throw 'Return true for a present practice file.' }\n$functionText = (Get-Command Test-PracticeFile).Definition\nif ($functionText -notmatch '(?i)-ErrorAction\\s+Stop') { throw 'Make the command failure terminating for catch.' }",
      expectedOutput:'False',hints:['Assign Get-Item output to $null so only the Boolean is returned.','Wrap it in try and catch, with -ErrorAction Stop on Get-Item.'],
      question:'Does catch automatically handle every non-terminating command error?',options:['Yes','No; make the relevant error terminating when needed','Only if the function has no parameters'],correct:1,explanation:'A non-terminating error can be written without transferring control to catch.',
      sources:source('try, catch, finally',about('about_try_catch_finally'))}),

    lesson({id:'parameter-validation',title:'Reject invalid parameters early',
      paragraphs:[
        'Parameter validation makes a function’s accepted input explicit. Attributes such as ValidateRange, ValidateSet, and ValidateNotNullOrEmpty reject unsuitable arguments before the body runs. throw raises a terminating error for a rule you check yourself.',
        'Choose rules that match the business contract rather than adding arbitrary restrictions. Callers need a useful error or a deliberate recovery path. In this example a quantity must be between 1 and 100; it is not valid to turn zero into an unexplained default.'
      ],analogy:'Check the order form before starting work, so the recipe does not receive an impossible quantity.',
      takeaways:['Validate the input contract at the boundary.','Invalid arguments should produce a clear failure.','Use validation attributes for simple reusable rules.'],
      gotcha:'A typed parameter can convert some inputs before validation. Know whether your contract permits those conversions.',
      example:"function Get-LineTotal {\n    param([int]$Price, [ValidateRange(1,100)][int]$Quantity)\n    $Price * $Quantity\n}\nGet-LineTotal -Price 3 -Quantity 4\n",
      prompt:'Define Get-LineTotal with integer Price and Quantity, validating Quantity from 1 through 100. Return Price * Quantity. Output a valid total for 3 and 4, then catch a call with Quantity 0 and output Rejected.',
      starter:"function Get-LineTotal { param([int]$Price,[int]$Quantity) 0 }\nGet-LineTotal -Price 3 -Quantity 4\ntry { $null = Get-LineTotal -Price 3 -Quantity 0 } catch { 'Rejected' }\n",
      solution:"function Get-LineTotal {\n    param([int]$Price, [ValidateRange(1,100)][int]$Quantity)\n    $Price * $Quantity\n}\nGet-LineTotal -Price 3 -Quantity 4\ntry { $null = Get-LineTotal -Price 3 -Quantity 0 } catch { 'Rejected' }\n",
      tests:"if ((Get-LineTotal -Price 3 -Quantity 4) -ne 12 -or (Get-LineTotal -Price 2 -Quantity 5) -ne 10) { throw 'Use both parameters.' }\nforeach ($bad in @(0,101)) {\n    $rejected = $false\n    try { $null = Get-LineTotal -Price 3 -Quantity $bad } catch { $rejected = $true }\n    if (-not $rejected) { throw 'Reject quantity outside the 1..100 contract.' }\n}",
      expectedOutput:'12\nRejected',hints:['Put [ValidateRange(1,100)] before the Quantity parameter type.','Use try/catch for the deliberate invalid demonstration.'],
      question:'When does a validation attribute reject an unsuitable argument?',options:['Before the function body processes it','Only after a file is written','Only when output is displayed'],explanation:'Parameter validation prevents the body from processing a value outside the declared contract.',
      sources:source('Parameter validation attributes',about('about_functions_advanced_parameters'))}),

    lesson({id:'output-streams',title:'Separate data from diagnostics',
      paragraphs:[
        'PowerShell has separate success, error, warning, verbose, debug, and information streams. The ordinary pipeline carries success objects unless streams are explicitly redirected. Write-Verbose is useful for optional diagnostic messages in advanced functions.',
        'Write-Output sends data to the success stream; writing a value as an expression does too. Write-Host writes to the information stream for display. Keep a function’s success output predictable so callers can calculate with it or export it without picking diagnostic text out of their data.'
      ],analogy:'Send the finished result down the data conveyor and keep progress announcements on a separate channel.',
      takeaways:['Success output is a data contract.','Use a diagnostic stream for status messages.','Do not mix a log sentence into numeric results.'],
      gotcha:'Redirecting all streams into one collection also collects diagnostics. Choose stream redirection deliberately.',
      example:"function Get-ScoreTotal {\n    [CmdletBinding()]\n    param([int[]]$Scores)\n    Write-Verbose 'Adding the scores.'\n    ($Scores | Measure-Object -Sum).Sum\n}\nGet-ScoreTotal -Scores @(4,5)\n",
      prompt:'Define advanced function Get-ScoreTotal(Scores). Send Adding the scores. through Write-Verbose, and emit only the numeric sum on success. Set $answer from scores 4 and 5, then output it.',
      starter:"function Get-ScoreTotal {\n    [CmdletBinding()]\n    param([int[]]$Scores)\n    'Adding the scores.'\n    ($Scores | Measure-Object -Sum).Sum\n}\n$answer = Get-ScoreTotal -Scores @(4,5)\n$answer\n",
      solution:"function Get-ScoreTotal {\n    [CmdletBinding()]\n    param([int[]]$Scores)\n    Write-Verbose 'Adding the scores.'\n    ($Scores | Measure-Object -Sum).Sum\n}\n$answer = Get-ScoreTotal -Scores @(4,5)\n$answer\n",
      tests:"$values = @(Get-ScoreTotal -Scores @(4,5))\nif ($values.Count -ne 1 -or $values[0] -ne 9) { throw 'Keep diagnostic text out of the success result.' }\nif ((Get-ScoreTotal -Scores @(1,2,3)) -ne 6) { throw 'Sum the supplied scores.' }\nif ((Get-Command Get-ScoreTotal).Definition -notmatch '(?i)Write-Verbose') { throw 'Use Write-Verbose for the diagnostic.' }",
      expectedOutput:'9',hints:['Replace the bare diagnostic string with Write-Verbose.','Return the Sum property as the success result.'],
      question:'Which command is intended for optional diagnostic detail?',options:['Write-Verbose','Write-Output','Select-Object'],explanation:'Write-Verbose keeps diagnostic messages separate from the ordinary success objects.',
      sources:source('Output streams',about('about_output_streams'))})
  ]),

  module('files-data','Read and write small data','Paths, text, CSV, and JSON.','#b4c89b',[
    lesson({id:'paths-text',title:'Use explicit paths and literal names',
      paragraphs:[
        'Get-Location shows the current location. Join-Path combines path pieces according to the provider. Test-Path checks whether an item exists. PowerShell providers expose more than the filesystem, so recognise which provider a command is operating on.',
        'Use -LiteralPath when a filename contains characters that would otherwise be treated as wildcards, such as brackets. Set-Content writes text; Get-Content reads it. These exercises use only files in your current practice folder. Get-Content -Raw returns a single string instead of one output string per line.'
      ],analogy:'Write the exact address on the envelope instead of letting parts of the filename act as search patterns.',
      takeaways:['Know the current location and target provider.','Use -LiteralPath for an exact filename.','Choose line-by-line text or one raw string deliberately.'],
      gotcha:'Set-Content replaces a file’s contents. Practise with a new disposable filename, and choose encoding explicitly for shared text data.',
      example:"$path = Join-Path (Get-Location) 'notes[1].txt'\nSet-Content -LiteralPath $path -Value 'First note' -Encoding utf8\n(Get-Content -LiteralPath $path -Raw).TrimEnd()\n",
      prompt:'Create notes[1].txt in the current folder with First note using UTF-8. Set $path with Join-Path. Read it with Get-Content -LiteralPath -Raw into $text, trimming the final newline. Output $text.',
      starter:"$path = Join-Path (Get-Location) 'notes[1].txt'\n$text = ''\n$text\n",
      solution:"$path = Join-Path (Get-Location) 'notes[1].txt'\nSet-Content -LiteralPath $path -Value 'First note' -Encoding utf8\n$text = (Get-Content -LiteralPath $path -Raw).TrimEnd()\n$text\n",
      tests:"if ((Split-Path -Leaf $path) -cne 'notes[1].txt') { throw 'Use the exact bracketed practice filename.' }\nif (-not (Test-Path -LiteralPath $path -PathType Leaf)) { throw 'Write the practice file.' }\nif ($text -cne 'First note' -or (Get-Content -LiteralPath $path -Raw).TrimEnd() -cne 'First note') { throw 'Read the exact text back.' }",
      expectedOutput:'First note',hints:['Use -LiteralPath for both commands.','TrimEnd() removes the newline added by Set-Content in this controlled example.'],
      question:'Which parameter treats brackets in a filename literally?',options:['-Path with a wildcard','-LiteralPath','-Raw'],correct:1,explanation:'-LiteralPath treats the supplied path as an exact name rather than a wildcard expression.',
      sources:source('Get-Content',command('microsoft.powershell.management','get-content'))}),

    lesson({id:'csv-data',title:'Export and import structured CSV',
      paragraphs:[
        'Export-Csv writes object properties as CSV columns, and Import-Csv reconstructs records from those columns. CSV quoting handles fields that contain commas, so use the CSV commands instead of splitting each line yourself.',
        'CSV does not preserve PowerShell numeric types. Imported column values normally arrive as strings; convert a field before arithmetic. Specify a delimiter and encoding when exchanging data with another system, and pass structured records rather than Format-Table output to the exporter.'
      ],analogy:'CSV is a text delivery form with column labels; unpack it properly and convert fields that represent numbers.',
      takeaways:['Use the CSV parser and exporter for quoting rules.','Imported numeric-looking fields need type conversion.','Export data objects, not display formatting.'],
      gotcha:'A comma inside a quoted name is part of the field, not the start of another column.',
      example:"$rows = @([pscustomobject]@{ Name='Sam, Jr.'; Amount=4 })\n$rows | Export-Csv -LiteralPath './orders.csv' -NoTypeInformation -Encoding utf8\n$loaded = @(Import-Csv -LiteralPath './orders.csv')\n$loaded[0].Name\n[int]$loaded[0].Amount + 2\n",
      prompt:'Export the supplied $orders to orders.csv, import them into array $loaded, and compute $total by converting Amount to integers. Output $total.',
      starter:"$orders = @([pscustomobject]@{ Name='Sam, Jr.'; Amount=4 },[pscustomobject]@{ Name='Alex'; Amount=6 })\n$loaded = @()\n$total = 0\n$total\n",
      solution:"$orders = @([pscustomobject]@{ Name='Sam, Jr.'; Amount=4 },[pscustomobject]@{ Name='Alex'; Amount=6 })\n$orders | Export-Csv -LiteralPath './orders.csv' -NoTypeInformation -Encoding utf8\n$loaded = @(Import-Csv -LiteralPath './orders.csv')\n$total = ($loaded | ForEach-Object { [int]$_.Amount } | Measure-Object -Sum).Sum\n$total\n",
      tests:"if (@($loaded).Count -ne 2 -or $loaded[0].Name -cne 'Sam, Jr.') { throw 'Round-trip both CSV records without breaking the comma in the name.' }\nif ($total -ne 10) { throw 'Convert Amount strings and sum them.' }\nif (-not (Test-Path -LiteralPath './orders.csv' -PathType Leaf)) { throw 'Write the practice CSV.' }",
      expectedOutput:'10',hints:['Export-Csv and Import-Csv handle the comma in Sam, Jr.','Pipe converted integers into Measure-Object -Sum.'],
      question:'What type usually comes back for an ordinary numeric-looking CSV field?',options:['A string','The original integer type automatically','A script block'],explanation:'CSV stores text fields, so convert according to the receiving schema.',
      sources:source('Import-Csv',command('microsoft.powershell.utility','import-csv'))}),

    lesson({id:'json-data',title:'Round-trip nested JSON',
      paragraphs:[
        'ConvertTo-Json serialises values to JSON text; ConvertFrom-Json reads that text into PowerShell values. JSON can represent nested objects and arrays. Use an explicit -Depth suitable for your structure so a deeper object is not unexpectedly reduced.',
        'PowerShell 7 supports ConvertFrom-Json -AsHashtable when a key/value shape suits your next step. Serialised text and the reconstructed object are different things: you must parse the text before accessing nested fields. Never treat external text as code just to read data.'
      ],analogy:'Pack a labelled object into a text parcel, then unpack it before reading its fields.',
      takeaways:['JSON text and a PowerShell object are different shapes.','Choose a suitable JSON serialization depth.','Parse data instead of evaluating it as code.'],
      gotcha:'The default ConvertTo-Json depth is limited. Set an appropriate depth and verify the nested round trip.',
      example:"$profile = @{ Name='Sam'; Learning=@{ Topics=@('objects','pipelines') } }\n$json = $profile | ConvertTo-Json -Depth 4\n$loaded = $json | ConvertFrom-Json -AsHashtable\n$loaded['Learning']['Topics'].Count\n",
      prompt:'Serialise $profile into $json with depth 4, parse it as a hashtable into $loaded, and output Name:TOPIC_COUNT, which should be Sam:2.',
      starter:"$profile = @{ Name='Sam'; Learning=@{ Topics=@('objects','pipelines') } }\n$json = ''\n$loaded = @{}\n",
      solution:"$profile = @{ Name='Sam'; Learning=@{ Topics=@('objects','pipelines') } }\n$json = $profile | ConvertTo-Json -Depth 4\n$loaded = $json | ConvertFrom-Json -AsHashtable\n'{0}:{1}' -f $loaded['Name'], $loaded['Learning']['Topics'].Count\n",
      tests:"if ($json -isnot [string] -or [string]::IsNullOrWhiteSpace($json)) { throw 'Create JSON text.' }\nif ($loaded -isnot [System.Collections.IDictionary]) { throw 'Parse the JSON as a hashtable.' }\nif ($loaded['Name'] -cne 'Sam' -or (@($loaded['Learning']['Topics']) -join ',') -cne 'objects,pipelines') { throw 'Preserve the nested topics through the round trip.' }",
      expectedOutput:'Sam:2',hints:['Use ConvertTo-Json -Depth 4.','Pipe $json to ConvertFrom-Json -AsHashtable, then read the nested fields.'],
      question:'Which command reads JSON text?',options:['ConvertTo-Json','ConvertFrom-Json','Invoke-Expression'],correct:1,explanation:'ConvertFrom-Json parses JSON; invoking text as code is not a data parser.',
      sources:source('ConvertFrom-Json',command('microsoft.powershell.utility','convertfrom-json'))})
  ]),

  module('reusable-scripts','Put the pieces together','Scripts, modules, and controlled changes.','#e3c58d',[
    lesson({id:'scripts-splatting',title:'Create a small script with parameters',
      paragraphs:[
        'A .ps1 file stores a script. Its first param(...) block declares script arguments. The call operator & can invoke a path stored in a variable. A relative path such as ./greet.ps1 explicitly points to a script in the current directory.',
        'Splatting supplies a hashtable of named parameter values using @settings instead of $settings. In a reusable script, $PSScriptRoot identifies the script’s folder, which can differ from the current working directory. Follow your organisation’s execution policy; this course does not require changing it.'
      ],analogy:'Save the recipe as a file and attach a labelled bundle of arguments when you ask PowerShell to use it.',
      takeaways:['A script can declare parameters just like a function.','Splatting turns a hashtable into named arguments.','The script directory and working directory can differ.'],
      gotcha:'Dot-sourcing runs a script in the current scope; invoking with & uses a separate script scope. Choose intentionally.',
      example:"$scriptText = 'param([string]$Name) \"Hi $Name\"'\nSet-Content -LiteralPath './greet.ps1' -Value $scriptText -Encoding utf8\n$settings = @{ Name='Sam' }\n& './greet.ps1' @settings\n",
      prompt:'Write greet.ps1 with Name and Times parameters, emitting Hi NAME once per repetition. Use $settings = @{Name="Sam"; Times=2}, invoke it with splatting, capture array $messages, and output the messages.',
      starter:"$settings = @{ Name='Sam'; Times=2 }\n$messages = @()\n$messages\n",
      solution:"$scriptText = 'param([string]$Name,[int]$Times=1) for ($i=0; $i -lt $Times; $i++) { \"Hi $Name\" }'\nSet-Content -LiteralPath './greet.ps1' -Value $scriptText -Encoding utf8\n$settings = @{ Name='Sam'; Times=2 }\n$messages = @(& './greet.ps1' @settings)\n$messages\n",
      tests:"if (-not (Test-Path -LiteralPath './greet.ps1' -PathType Leaf)) { throw 'Create the script file in the practice directory.' }\nif (($messages -join '|') -cne 'Hi Sam|Hi Sam') { throw 'Capture both greetings from the supplied settings.' }\n$other = @(& './greet.ps1' -Name 'Jo' -Times 1)\nif ($other.Count -ne 1 -or $other[0] -cne 'Hi Jo') { throw 'Make the script reusable with other arguments.' }\n$none = @(& './greet.ps1' -Name 'Jo' -Times 0)\nif ($none.Count -ne 0) { throw 'Zero repetitions should produce no messages.' }",
      expectedOutput:'Hi Sam\nHi Sam',hints:['Keep the script text single-quoted when writing it, so its variables are evaluated later by the script.','Use @settings to splat and @(& ...) to collect the output.'],
      question:'What does @settings do in a command invocation?',options:['Splats named parameter values from the hashtable','Converts every value to a string','Changes the execution policy'],explanation:'The @ prefix at invocation supplies entries as arguments rather than passing the hashtable as one value.',
      sources:source('Splatting',about('about_splatting'))}),

    lesson({id:'modules',title:'Package reusable functions in a module',
      paragraphs:[
        'A script module uses a .psm1 file to organise related functions. Import-Module loads it. Export-ModuleMember states which commands the module makes public, so helper functions do not accidentally become part of the supported interface.',
        'A module manifest can describe versions, compatibility, and exports for a larger package. Start with a small local module, test its public commands, and add dependencies deliberately. This lesson imports only the local practice file it creates; it does not install anything from a gallery.'
      ],analogy:'A module is a labelled toolbox with a deliberate public set of tools.',
      takeaways:['A .psm1 file groups reusable functions.','Export a deliberate public interface.','Importing a local module is different from installing a package.'],
      gotcha:'Do not assume every installed module is compatible with every PowerShell edition or operating system.',
      example:"$moduleText = 'function Get-LabTotal { param([int]$A,[int]$B) $A + $B }; Export-ModuleMember -Function Get-LabTotal'\nSet-Content -LiteralPath './LearningTools.psm1' -Value $moduleText -Encoding utf8\nImport-Module './LearningTools.psm1' -Force\nGet-LabTotal -A 4 -B 5\n",
      prompt:'Create LearningTools.psm1 exporting Get-LabTotal(A,B), which returns A + B. Import the local file and output Get-LabTotal 4 5.',
      starter:"# Create and import the local module.\n",
      solution:"$moduleText = 'function Get-LabTotal { param([int]$A,[int]$B) $A + $B }; Export-ModuleMember -Function Get-LabTotal'\nSet-Content -LiteralPath './LearningTools.psm1' -Value $moduleText -Encoding utf8\nImport-Module './LearningTools.psm1' -Force\nGet-LabTotal -A 4 -B 5\n",
      tests:"$moduleCommand = Get-Command Get-LabTotal -ErrorAction SilentlyContinue\nif ($null -eq $moduleCommand -or $moduleCommand.ModuleName -ne 'LearningTools') { throw 'Import Get-LabTotal from the local LearningTools module.' }\nif ($moduleCommand.Module.Path -ne (Resolve-Path './LearningTools.psm1').Path) { throw 'Import the module created in this practice folder.' }\nif ((Get-LabTotal -A 4 -B 5) -ne 9 -or (Get-LabTotal -A 2 -B 3) -ne 5) { throw 'Use both parameters to calculate the total.' }\n$loadedModule = $moduleCommand.Module\nif ((@($loadedModule.ExportedFunctions.Keys) -join ',') -ne 'Get-LabTotal') { throw 'Export only the requested public function.' }",
      expectedOutput:'9',hints:['Write a function and Export-ModuleMember statement to the .psm1 file.','Import the exact local path, then call the exported function.'],
      question:'Which command controls a script module’s public functions?',options:['Get-Member','Export-ModuleMember','Format-List'],correct:1,explanation:'Export-ModuleMember defines the functions and other members made available outside the module.',
      sources:source('Modules',about('about_modules'))}),

    lesson({id:'should-process',title:'Add a real WhatIf guard to a change',minutes:15,
      paragraphs:[
        'An advanced function can declare [CmdletBinding(SupportsShouldProcess)], which adds WhatIf and Confirm support. The function must actually consult $PSCmdlet.ShouldProcess(target, action) around its side effect. A parameter named WhatIf on its own is not a preview implementation.',
        'This example writes only a note in the current practice folder. With -WhatIf, ShouldProcess reports the intended change and returns false, so the write is skipped. Commands called inside the function can inherit WhatIf preferences too, which can conceal a missing guard in a weak test. Check the actual side effect and every path around it. The exercise’s normal demonstration outputs updated; test a separate -WhatIf call to verify that existing text is preserved.'
      ],analogy:'Ask the change gate before the exact write, so a preview describes the work without doing it.',
      takeaways:['SupportsShouldProcess declares preview support.','Guard the actual side effect with ShouldProcess().','Verify that WhatIf leaves the target unchanged.'],
      gotcha:'Keep the guard close to the write. A write performed before the guard has already happened when WhatIf is requested.',
      example:"function Set-DemoNote {\n    [CmdletBinding(SupportsShouldProcess)]\n    param([string]$Path,[ValidateNotNullOrEmpty()][string]$Text)\n    if ($PSCmdlet.ShouldProcess($Path,'Write practice note')) {\n        Set-Content -LiteralPath $Path -Value $Text -Encoding utf8\n    }\n}\nSet-Content -LiteralPath './preview-note.txt' -Value 'original' -Encoding utf8\nSet-DemoNote -Path './preview-note.txt' -Text 'updated' -WhatIf\n(Get-Content -LiteralPath './preview-note.txt' -Raw).TrimEnd()\n",
      prompt:'Define Set-DemoNote(Path,Text) with SupportsShouldProcess, a non-empty Text parameter, and the write inside ShouldProcess. Create note.txt containing original, call the function normally to write updated, then read and output the updated text. Use a separate -WhatIf call locally to confirm it skips a write.',
      starter:"function Set-DemoNote {\n    [CmdletBinding(SupportsShouldProcess)]\n    param([string]$Path,[ValidateNotNullOrEmpty()][string]$Text)\n    # Add the guard and write here.\n}\nSet-Content -LiteralPath './note.txt' -Value 'original' -Encoding utf8\nSet-DemoNote -Path './note.txt' -Text 'updated'\n(Get-Content -LiteralPath './note.txt' -Raw).TrimEnd()\n",
      solution:"function Set-DemoNote {\n    [CmdletBinding(SupportsShouldProcess)]\n    param([string]$Path,[ValidateNotNullOrEmpty()][string]$Text)\n    if ($PSCmdlet.ShouldProcess($Path,'Write practice note')) {\n        Set-Content -LiteralPath $Path -Value $Text -Encoding utf8\n    }\n}\nSet-Content -LiteralPath './note.txt' -Value 'original' -Encoding utf8\nSet-DemoNote -Path './note.txt' -Text 'updated'\n(Get-Content -LiteralPath './note.txt' -Raw).TrimEnd()\n",
      tests:"if ((Get-Content -LiteralPath './note.txt' -Raw).TrimEnd() -cne 'updated') { throw 'Perform the normal practice write.' }\nSet-Content -LiteralPath './guard-check.txt' -Value 'keep' -Encoding utf8\nSet-DemoNote -Path './guard-check.txt' -Text 'changed' -WhatIf\nif ((Get-Content -LiteralPath './guard-check.txt' -Raw).TrimEnd() -cne 'keep') { throw 'WhatIf must skip the actual side effect.' }\nSet-DemoNote -Path './guard-check.txt' -Text 'changed' -Confirm:$false\nif ((Get-Content -LiteralPath './guard-check.txt' -Raw).TrimEnd() -cne 'changed') { throw 'A permitted write must still work.' }\n$rejected = $false\ntry { Set-DemoNote -Path './guard-check.txt' -Text '' -Confirm:$false } catch { $rejected = $true }\nif (-not $rejected) { throw 'Reject an empty Text parameter.' }",
      expectedOutput:'updated',hints:['Declare SupportsShouldProcess in CmdletBinding.','Put Set-Content inside if ($PSCmdlet.ShouldProcess($Path,\'Write practice note\')).'],
      question:'What makes a WhatIf preview actually skip this change?',options:['Naming a parameter WhatIf','Checking ShouldProcess before the side effect','Writing a comment that says preview'],correct:1,explanation:'The side effect must be conditional on ShouldProcess returning true.',
      sources:source('ShouldProcess and WhatIf','https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess?view=powershell-7.5')})
  ])
];

export const lessons = modules.flatMap((group,moduleIndex) => group.lessons.map((item,indexInModule) => ({...item,moduleId:group.id,moduleTitle:group.title,moduleIndex,indexInModule,color:group.color})));
export const exampleInput = {};
export const adversarialCases = [
  {name:'grade-boundary-excludes-eight',lesson:'conditions',code:lessons.find(l=>l.id==='conditions').exercise.solution.replace('$Score -ge 8','$Score -gt 8')},
  {name:'success-stream-has-log-text',lesson:'output-streams',code:lessons.find(l=>l.id==='output-streams').exercise.solution.replace("Write-Verbose 'Adding the scores.'","'Adding the scores.'")},
  {name:'whatif-write-outside-guard',lesson:'should-process',code:lessons.find(l=>l.id==='should-process').exercise.solution.replace("if ($PSCmdlet.ShouldProcess($Path,'Write practice note')) {","if ($true) {").replace('Set-Content -LiteralPath $Path -Value $Text -Encoding utf8','Set-Content -LiteralPath $Path -Value $Text -Encoding utf8 -WhatIf:$false')}
];
export const reference = lessons.map(item => ({title:item.title,topic:item.moduleTitle,lesson:item.id,code:item.example,note:item.gotcha,language:'powershell'}));
