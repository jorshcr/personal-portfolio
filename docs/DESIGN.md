# Portfolio design reference

The public pages use Newsreader Regular, served locally from `assets/fonts/` with its license. The three type levels are 27 pt for headings, 18 pt for body, and 12 pt for subtext. Text is black (#000000). The active type and color tokens live in `assets/css/design.css`. Both headings and body styles can be refined in individual page stylesheets.

At desktop sizes the page layout uses an 800 px content column. Home shows a portrait and introduction followed by seven project rows. More starts with a pull quote and introductory paragraph. The five project detail pages share a two-column hero with a narrative below.

The public pages currently load styles in this order:

1. `home.css` provides the base styles for the current pages.
2. `design.css` sets shared type, color, and layout rules.
3. `timeline-home.css` contains retained timeline styles and some current page overrides.
4. `projects.css` sets shared widths and styles the project rows, detail pages, and galleries.
5. `background.css` sets the background effect and contains final Home and More overrides.

The cascade order matters when moving or consolidating existing rules. Use the Home, More, and project detail pages as visual checks.

## Archived Home skill-pill spacing

Immediately before removing the pills, they used these settings:

| Property | Value |
| --- | --- |
| Typeface | Newsreader Regular, 12 px, 16.2 px line height |
| Padding inside each pill | 4 px top and bottom, 8 px left and right |
| Gap between pill edges | 15 px |
| Title lettering to top of pills | 9.8 px |
| Bottom of pills to summary lettering | 20.2 px |
| Row layout | Single line, with horizontal scrolling when needed |
| Row alignment | Pill row extended 2 px on each side to preserve label alignment after enlarging the pills |
| Shape | Fully rounded ends with a light gray #eeeeee fill and black text |

The vertical gaps were measured against the title's main letterforms and the first visible line of summary text. The row did not snap to the grid.
