/**
* Program output with inline commentary, for the `output` fence tag: console
* logs, command results, anything pasted from a terminal. Written for this repo.
*
* A line whose first non-blank character is `#` is a comment; every other line
* is plain text.
*
* Do not add rules for the output itself -- log levels, timestamps, quoted
* strings. The output is arbitrary text from arbitrary programs, so any rule
* will misfire on some of it, and those misfires are exactly what this grammar
* exists to avoid: shell and config grammars color the keywords, quotes and
* `key=value` pairs they find inside log lines.
*
* Do not let a `#` partway through a line start a comment either. Output is
* full of them (`issue #12`, URL fragments, `C#`), and a trailing-comment rule
* would grey out the rest of the line at each one.
*/

/** @type {import("@wooorm/starry-night").Grammar} */
export var output = {
	scopeName: "text.output",
	names: ["output"],
	extensions: [],
	dependencies: [],
	patterns: [
		{
			match: "^\\s*(#).*$",
			name: "comment.line.number-sign.output",
			captures: {
				1: {name: "punctuation.definition.comment.output"}
			}
		}
	]
};
