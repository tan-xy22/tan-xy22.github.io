# Academic homepage

A static English-language mathematics homepage. All profile details, publications, events, and dates supplied here are examples. Replace them before publishing.

| File | Content |
| --- | --- |
| data/about.yml | Name, affiliation, email, biography, illustration and caption |
| data/news.yml | Dated announcements and optional links |
| data/papers.yml | Publication years, preview images, stable URL slugs, authors, abstracts, BibTeX and optional arXiv URLs |
| data/cv.yml | Optional CV PDF, summary and ordered CV sections |
| data/workshops.yml | Talks, abstracts, lecture PDFs and attended events |

Place portraits and handouts in assets/ and use paths such as assets/portrait.jpg. Use full HTTPS URLs for external links. Papers are grouped by year in descending order. Set preview to an image path and venue to the journal name when applicable. Leave status empty for preprints, or choose accepted or published. Set arxiv to the full abstract URL when available. Keep a slug unchanged to preserve links. In YAML, single-quote mathematical text containing backslashes. Use $...$ for inline math and $$...$$ for display math. KaTeX and the template fonts are included locally, so mathematical text and typography are available in offline previews.

## Preview

From the repository root, run:

```sh
ruby build.rb
python3 -m http.server 8000 --directory _site
```

Open http://localhost:8000 and rerun the build after edits.

## Publish

Push the source to the main branch of your GitHub repository. For a root personal site, name the repository USERNAME.github.io. In Settings → Pages → Build and deployment, choose GitHub Actions. The workflow commits generated files to gh-pages and deploys the same site through GitHub Pages. It needs permission to write to gh-pages. If you enabled Pages after the first push, run Publish academic homepage from the Actions tab.
