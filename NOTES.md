# Design notes — One-Line Cheeseburger Recipe

A recipe in one line has to be cookable, so every clause is an
action: sear thin and hard for crust, melt American cheese for the
glue, pickles and diced onion for acid and bite, ketchup and
mustard for the classic sauce pair, soft toasted bun to hold it.
"Hot and squished" is the serving instruction that makes it a
burger instead of a stack.

Alternatives considered: a smash-burger-only version (loses the
toppings), and a gourmet build with brioche and aioli (fancier,
less recognisable). The diner classic reads instantly.

Implementation: pure Node `main.ts`, no dependencies. It creates
`MAKEFUN_OUTPUT_DIR` if needed, writes the line to `entry.txt`
there, and prints the same line.
