# buntatoes.dev

Source for [buntatoes.dev](https://buntatoes.dev), an interactive monochrome catalog of Buntos's public GitHub repositories and the Pisco game compatibility tracker.

## Features

- Interactive black-and-white cascading code canvas built from real syntax tokens and excerpts across the repositories.
- Filterable index of public projects across the H ecosystem, Pisco compatibility stack, desktop software, and utilities, with live sync from the GitHub REST API.
- Built-in command prompt (`/` or `Ctrl+K`), stack dependency graph, code inspector drawer, and Pisco compatibility matrix.
- Pure static HTML, CSS, and vanilla JavaScript deployed to GitHub Pages.

## Local Preview

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
