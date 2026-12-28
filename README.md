# CubeWrld

CubeWrld is a lightweight, CSS-based SVG flag library featuring
193 national flags in four different shapes: long, rect, square,
and circle.

Designed for simplicity, flexibility, and easy integration,
CubeWrld allows developers to display flags using simple HTML
elements and CSS classes without requiring runtime JavaScript
or external dependencies.

The library contains 772 SVG flag assets, providing flexible
options for websites, web applications, dashboards, and
user interfaces.

## Features

- 193 national flags.
- 772 SVG flag assets.
- Four flag shapes: long, rect, square, and circle.
- Scalable vector graphics.
- CSS-based flag rendering.
- Built-in flag sizing utilities.
- Simple class-based usage.
- No runtime JavaScript required.
- Zero runtime dependencies.
- MIT-licensed library code.

## Package Size and Performance

CubeWrld provides 193 national flag entries across
four supported shapes, totaling 772 SVG assets.

| Metric | Value |
| --- | --- |
| Flag entries | 193 |
| Supported shapes | 4 |
| Total SVG assets | 772 |
| Compressed package size | Approximately 2.6 MB |
| Unpacked package size | Approximately 9.5 MB |
| Runtime JavaScript dependencies | 0 |

### Performance Features

- Optimized SVG assets using SVGO.
- CSS-based flag rendering.
- No runtime JavaScript required.
- Shared stylesheet across all supported shapes.
- Scalable vector graphics without pixelation.
- Individual SVG assets loaded as needed in
  standard browser CSS usage.

Package and application bundle sizes may vary depending
on the release version and bundler configuration.

## Installation

### Using npm

Install CubeWrld from npm using:

```bash
npm install cubewrld
```

Import the stylesheet into your project:

```javascript
import 'cubewrld';
```

Alternatively, import the stylesheet explicitly:

```javascript
import 'cubewrld/cubewrld.css';
```

### Manual Installation

1. Obtain the CubeWrld distribution files.
2. Copy the `cubewrld.css` file and the `cubewrld` folder into your project.
3. Link the stylesheet in your HTML document.

```html
<link rel="stylesheet" href="./cubewrld.css">
```

Keep the `cubewrld` folder in the same directory as `cubewrld.css`
to ensure that the SVG assets load correctly.

## Migrating to v0.2.0

Version 0.2.0 introduces breaking changes to flag shape
classes and distribution file names.

| Previous (v0.1.x) | Current (v0.2.0) |
| --- | --- |
| `2x1` | `long` |
| `3x2` | `rect` |
| `flags.css` | `cubewrld.css` |
| `flags/` | `cubewrld/` |
| `cubewrld/flags.css` | `cubewrld/cubewrld.css` |

The `square` and `circle` classes, country identifiers,
and sizing utilities remain unchanged.

### Before

```html
<flag class="2x1 philippines"></flag>
```

### After

```html
<flag class="long philippines"></flag>
```

The default npm import remains unchanged:

```javascript
import 'cubewrld';
```

Legacy shape classes and stylesheet paths are no longer supported.

## Basic Usage

CubeWrld uses a simple class-based syntax to display SVG flags.

### HTML

```html
<flag class="long philippines"></flag>
<flag class="rect france"></flag>
<flag class="square switzerland"></flag>
<flag class="circle japan"></flag>
```

### React

Import the CubeWrld stylesheet into your application.

```jsx
import 'cubewrld';

function App() {
  return (
    <div>
      <flag className="long philippines" />
      <flag className="rect france" />
      <flag className="square switzerland" />
      <flag className="circle japan" />
    </div>
  );
}

export default App;
```

### Flags with Text Content

CubeWrld supports text content inside flag elements without overlapping the SVG image. The flag and its accompanying text are displayed side by side.

```html
<flag class="square bolivia">This is Bolivia!</flag>
<flag class="rect denmark">I want to go this country!</flag>
<flag class="circle japan">is an asian country!</flag>
```

Empty flag elements remain supported.

```html
<flag class="square nepal"></flag>
```

### Self-Closing Syntax

Self-closing flag elements are supported in vanilla HTML, JSX and TSX.

```jsx
<flag className="square nepal" />
<flag className="rect philippines" />
<flag className="circle japan" />
```

In standard HTML, flag elements require an explicit closing tag.

```html
<flag class="square nepal"></flag>
```

Self-closing syntax is not supported for non-void elements in standard HTML.

### Class Syntax

```html
<flag class="[shape] [country-name] [size]"></flag>
```

- `shape`: Determines the flag's shape or aspect ratio.
- `country-name`: Identifies the country using its lowercase name.
- `size`: Optional flag sizing utility.

Use hyphens for country names containing multiple words.

```html
<flag class="long united-states"></flag>
<flag class="circle south-korea"></flag>
```

## Accessibility

CubeWrld supports ARIA attributes to make flags accessible
to assistive technologies.

### Meaningful Flags

Use `role="img"` and `aria-label` when a flag conveys
meaningful information.

```html
<flag
  class="long philippines"
  role="img"
  aria-label="Flag of the Philippines"
></flag>
```

### Decorative Flags

Use `aria-hidden="true"` when a flag is purely decorative
or its meaning is already provided by accompanying text.

```html
<flag class="rect france" aria-hidden="true"></flag>
<span>France</span>
```

### Accessibility Verification

The following accessibility properties have been verified
using Chromium-based Developer Tools:

- Accessible image role
- Accessible name
- Decorative flag exclusion from the accessibility tree
- Preservation of visual appearance

Full screen-reader compatibility has not yet been tested.

## Flag Shapes

CubeWrld provides four flag shapes to accommodate different
layouts and design requirements.

| Class | Shape | Aspect Ratio | SVG ViewBox |
| --- | --- | --- | --- |
| `long` | Wide rectangle | 2:1 | 1200 × 600 |
| `rect` | Standard rectangle | 3:2 | 900 × 600 |
| `square` | Square | 1:1 | 600 × 600 |
| `circle` | Circle | 1:1 | 600 × 600 |

### Flag Shape Examples

```html
<flag class="long france"></flag>
<flag class="rect france"></flag>
<flag class="square france"></flag>
<flag class="circle france"></flag>
```

Each shape uses a dedicated SVG asset instead of stretching
a single SVG across different aspect ratios.

## Flag Sizes

CubeWrld provides built-in sizing utilities for controlling
flag dimensions while preserving their aspect ratios.

| Class | Size | Relative Scale |
| --- | --- | --- |
| `flag-xs` | Extra small | 0.75em |
| `flag-sm` | Small | 0.875em |
| Default | Normal | 1em |
| `flag-lg` | Large | 1.25em |
| `flag-xl` | Extra large | 1.5em |
| `flag-2x` | Double | 2em |
| `flag-3x` | Triple | 3em |
| `flag-4x` | Quadruple | 4em |
| `flag-5x` | Quintuple | 5em |

### Flag Size Examples

```html
<flag class="rect france flag-xs"></flag>
<flag class="rect france flag-sm"></flag>
<flag class="rect france"></flag>
<flag class="rect france flag-lg"></flag>
<flag class="rect france flag-xl"></flag>
<flag class="rect france flag-2x"></flag>
<flag class="rect france flag-3x"></flag>
<flag class="rect france flag-4x"></flag>
<flag class="rect france flag-5x"></flag>
```

Sizing utilities work with all four supported flag shapes.
The original aspect ratio is preserved when changing sizes.

## Supported Countries

CubeWrld contains 193 national flags across four formats (long, rect, square, and circle), totaling 772 SVG assets and covering all 193 United Nations member states.

Future releases aim to expand coverage to territories, autonomous regions, and other flags across the world.

Asset sources, attribution, and licensing information are documented in `sources.csv` and `THIRD-PARTY-NOTICES.md`. Certain assets remain subject to licensing review.

### Country Naming Convention

Country identifiers follow these naming conventions:

- Lowercase letters.
- Hyphens instead of spaces.
- Full country names rather than ISO country codes.

### Country Name Examples

| Country | Class Name |
| --- | --- |
| Indonesia | `indonesia` |
| Japan | `japan` |
| United States | `united-states` |
| United Kingdom | `united-kingdom` |
| South Korea | `south-korea` |
| New Zealand | `new-zealand` |
| Saudi Arabia | `saudi-arabia` |
| South Africa | `south-africa` |

```html
<flag class="long indonesia"></flag>
<flag class="rect united-states"></flag>
<flag class="square south-korea"></flag>
<flag class="circle new-zealand"></flag>
```

Country identifiers can be combined with any supported
flag shape and sizing utility.

## Browser Compatibility

CubeWrld uses SVG assets and modern CSS properties.

| Browser | Rendering Engine | Status |
| --- | --- | --- |
| Brave | Blink | Tested |
| Safari | WebKit | Tested |
| Google Chrome | Blink | Expected compatibility |
| Microsoft Edge | Blink | Expected compatibility |
| Opera | Blink | Expected compatibility |
| Mozilla Firefox | Gecko | Not yet tested |

Browser testing was conducted using representative flags
across all four supported shapes.

## React Compatibility

CubeWrld supports React and Vite using its original
`<flag>` syntax.

```jsx
<flag className="long philippines flag-5x"></flag>
```

### Known Development Warning

React may report that the `<flag>` element is unrecognized
because it is not a standard HTML element.

This development warning does not prevent flag rendering.

The original `<flag>` syntax is intentionally retained
as CubeWrld's primary usage convention.

Rendering has been verified in both React development
and production environments.

## Credits and Attribution

CubeWrld is developed and maintained by TheCubedGuy.

The flag assets include adapted SVG artwork sourced
from Wikimedia Commons and independently reconstructed
flag designs.

Original authors, source URLs, copyright statuses,
licenses, and modification details are documented in:

- [SVG Sources](./sources.csv)
- [Third-Party Notices](./THIRD-PARTY-NOTICES.md)

## License

CubeWrld's original CSS, build scripts, and eligible
original contributions are licensed under the MIT License.

Third-party SVG assets retain their respective copyright
statuses and applicable licenses.

The MIT License does not override third-party rights
or national flag and emblem usage restrictions.

See [LICENSE](./LICENSE) for the MIT License terms
and [Third-Party Notices](./THIRD-PARTY-NOTICES.md)
for asset-specific information.
