# New Worlds data model

Three files. The JS only reads them; nothing is hidden in code that isn't described here.

- `graph.js`: who and what exists (nodes), and why they're connected (edges). It's JSON wrapped in `window.NW_GRAPH = ...;` so the page runs straight from your drive, no server needed. Comments are allowed.
- `listener.json`: one demo listener's spins, library and follows
- `home.json`: Home sections in order, each pointing at a named rule

## Nodes

Every node has `id` (lowercase-dash slug, also used in URLs), `type` and `name`.

| type   | extra fields |
|--------|--------------|
| artist | `kind` (group/solo), `origin`, `active` [start, end or null], `featuredAlbum`, `colorFrom`, `photo` |
| person | optional `role` (designer, producer...) for non-musicians |
| album  | `artist`, `year`, `art`, `palette`, `tracks` |
| label  | `origin`, `active` |
| place  | `origin`, `active` (venues, clubs, studios) |

`status: "full"` means it has a real page in this slice. `"stub"` renders as a node but doesn't open yet. People have no pages for now; they show up as the "via" in a connection.

Artist pages take their color from `colorFrom` (an album id), which reads that album's `palette`. The Power, Corruption & Lies hex values are eyeballed placeholders.

Image paths use underscores (`new_order.jpg`) so they read as images next to code files.

## Edges

`{ from, to, type }` plus optional `spans`, `year`, `role` and `why`.

`why` is the line the UI shows to explain a connection. If an edge has no `why`, the UI builds one from the type ("Released on Factory Records", "Peter Hook played bass in both").

| type           | from → to        | ring |
|----------------|------------------|------|
| member_of      | person → artist  | 1 |
| contributed_to | person → artist  | 1 |
| became         | artist → artist  | 1 |
| released_on    | album → label    | 2 |
| signed_to      | artist → label   | 2 (for stub artists with no album node) |
| produced / designed | person → album | 2 |
| founded        | person → label/place | 2 |
| co_owned / played_at | artist → place | 2 |
| adjacent       | artist → artist  | 3 (hand-curated, keep it to 2 or 3) |

`spans` is a list so a member can leave and return (Gillian Gilbert: `[[1980, 2001], [2011, null]]`). `null` means present.

## Rings

The `rings` block in `graph.js` maps edge types to Discovery rings, so the ring logic lives in data:

1. **Members & side projects.** Derived: from an artist, go to its members, then to every other artist those people belong to. New Order → Bernard Sumner → Electronic.
2. **Label & era.** Shared labels, crew (Saville, Hannett) and places. New Order → Factory → Happy Mondays.
3. **Adjacent acts.** Only explicit `adjacent` edges, sparse on purpose.

Each ring has a `max` so the orbit never gets crowded.

## Home rules

- `because-spinning`: take the listener's top-spun artist, walk the listed rings in order, skip anything already in the library, show that node's `featuredAlbum` with the reason line. Today that gives *Loveless* with "Because you've been spinning New Order".
- `two-hop-path`: artist → person → another artist, skipping the seed. New Order → Bernard Sumner → Electronic. The Smiths sit one step further out (Electronic → Johnny Marr → The Smiths), so a longer-path version of this rule is the way to reach them later.
- `top-spun-albums`, `listener-mixtapes`, `discovery-entry`: straightforward reads.

## Audio

Lowest priority. Each track has `preview: null` as a slot for later.
