# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Josemy Duarte's personal blog (https://blog.dute.dev), a Jekyll site built on a fork of the [Beautiful Jekyll](https://github.com/daattali/beautiful-jekyll) theme that is periodically synced from upstream. `README.md`, `CHANGELOG.md`, the gemspec, `.github/issue_template.md` and many comments in `_config.yml` are inherited from the theme or only partly adapted.

`release` is the default branch. Every push to it deploys to GitHub Pages (`.github/workflows/jekyll.yml`).

## Commands

There are no tests or linters. A successful build is the check.

```bash
docker compose up                      # serve on http://localhost:4000 (Ruby 3.4 container)
```

With a local Ruby (3.4, like the deploy; the macOS system Ruby is too old):

```bash
bundle install
bundle exec jekyll serve               # local server
bundle exec jekyll build               # what the deploy runs (Ruby 3.4, JEKYLL_ENV=production)
```

CI (`.github/workflows/ci.yml`) builds with the same Ruby and Jekyll as the deploy, including future-dated posts:

```bash
bundle exec jekyll build --future
```

`Gemfile.lock` pins every gem, and CI and the deploy fail if it doesn't match the `Gemfile` and the gemspec. After changing either one, including the theme version in a sync, run `bundle install` and commit the lock. Dependabot (`.github/dependabot.yml`) opens a weekly PR with all gem updates; `bundle update` does the same by hand. The `ruby` line in the `Gemfile` must match the deploy's Ruby, because a lock made for another version can hold gem builds that 3.4 can't install. Change it together with both workflows and `docker-compose.yml`. The theme's `Appraisals` file and `appraisal` gem were removed; a theme sync can bring them back.

## Architecture

**Rendering chain.** `_layouts/base.html` declares the site-wide CSS and JS in its own front matter (`common-css`, `common-js`), and `_includes/head.html` and `_includes/footer-scripts.html` emit them. Add global assets there, or through `site-css` / `site-js` in `_config.yml`. Bootstrap's CSS is served from this site, because each extra domain delays the first paint. Don't load CSS or JS from a CDN or chain stylesheets with `@import`; a theme sync can bring both back. jQuery, Bootstrap's JS and Popper are not loaded, so a navbar dropdown (a nested entry in `navbar-links`) or any other `data-toggle` component needs them added first. `post.html` and `page.html` build on `base.html`.

**JavaScript.** `assets/js/beautifuljekyll.js` is a short rewrite of the theme's script in plain JavaScript; a theme sync can bring back the original, which needs jQuery. The rewrite leaves out what the site doesn't use, so header images (`cover-img`) don't show and an `avatar` stays visible on scroll. Staticman comments load jQuery from a CDN when turned on, so rewrite `staticman.js` and remove that script from `_includes/staticman-comments.html` first. Search is a `<dialog>` in `_includes/search.html`.

**Images.** Images inside posts are WebP: lossless at full size for screenshots and diagrams; quality 95 for photos, at most three times their display size (the post column is up to 704px wide). Keep the embedded colour profile when converting, or browsers show different colours. Set `width` and `height` to the file's real size and add `loading="lazy"`, except on an image near the top: `![alt](url){: width="850" height="1349" loading="lazy"}`. Keep `share-img` files as PNG or JPEG, because not every social network reads WebP.

**Colours.** Set in `_config.yml` and taken from the logo: ink `#263238`, link blue `#1667E3`, and a muted grey `#5B6870` (`--mid-col` in `beautifuljekyll.css`) for secondary text. All three pass 4.5:1 on white and on the code background `#F4F6F8`, so check any new colour against that.

**Icons.** No icon font is loaded: the search icon is an inline SVG in `_includes/nav.html`. The theme's `social-share.html`, `social-networks-links.html` and `_layouts/home.html` still use Font Awesome classes, so turning any of them on needs SVG icons first. The share buttons also need `/assets/css/bootstrap-social.css` back in the `common-css` of `_layouts/base.html`, after Bootstrap.

**Languages.** Pages are marked `lang="en"` unless their front matter sets `language`. Spanish posts need `language: es`; the home page and the topics page use it to mark their entries too.

**Defaults.** `_config.yml` `defaults` assigns `layout: post` (with read time; share buttons and comments off) to posts and `layout: page` to everything else.

**Logo.** `assets/img/logo.svg` is the mark in the navbar and `favicon.svg` the same mark on a blue tile. When the logo changes, export `favicon.ico` (16, 32 and 48px) and `apple-touch-icon.png` (180px, square corners) from the tile, and redraw `assets/img/social-card.png`, the social card for pages without a `share-img`. The card is 1200x630 with everything inside the middle 630px, because some apps crop it to a square.

**Dark mode.** Follows the system setting only. `assets/css/dark.css` loads after the theme and overrides its colours, so a colour hard-coded in any other stylesheet needs a dark counterpart there; the theme's CSS variables don't. Text must pass 4.5:1 on both `--page-col` and `--surface-col`. The navbar uses `logo-dark.svg`, so change it with `logo.svg`.

**Structured data.** `_includes/structured-data.html` emits JSON-LD: `BlogPosting` on posts and `WebSite` on the home page. Set `last-updated` in the front matter when revising a post; it feeds `dateModified`, `article:modified_time` and the visible "Last updated" date.

**Home page.** `index.html` lists every post by year, using `layout: base` and its own intro. There is no pagination. No page uses the theme's `_layouts/home.html`, so editing it changes nothing on the site.

**Topics.** A post's `tags` are its topics, listed at `/tags/`. Use one to three of the existing ones rather than adding near-duplicates: AI, Career, Cloud, DevOps, Go, Java, Mobile, Productivity, Software design, Testing.

**Posts.** `_posts/YYYY-MM-DD-slug.md`, in English or Spanish. The permalink is `/:year-:month-:day-:title/`, so renaming a file breaks its published URL. Front matter follows recent posts: `title`, `subtitle`, `date`, `image`, `share-img`, `tags`, `published`. The home page lists only title, subtitle and date, so `image` is not shown anywhere; social cards read `share-img`.

**Search snippets.** `_includes/head.html` builds the meta description from `share-description`, falling back to `subtitle` and then to the raw page source, which exposes Liquid on template pages. Give every post and page a `share-description` of 120-155 characters. `share-title` replaces a `title` that is long or doesn't name the subject, in the `<title>` tag and social cards only; `title-suffix` in `_config.yml` is appended to it.

**Fonts.** Atkinson Hyperlegible Next for text and headings, and Atkinson Hyperlegible Mono for code. The files are in `assets/fonts/`; `assets/css/site.css` declares and applies them, and `preload-font` in `_layouts/base.html` preloads the main one, so keep its path the same in both. Put new site-specific CSS in that file too, because it loads after the theme and survives theme updates. It also loads after `dark.css`, so use the theme's colour variables there, or add the dark colour in the same file.

**Generated data.** `assets/data/searchcorpus.json` is a Liquid template that builds the index for the navbar search, including the full text of every post. `assets/js/search.js` downloads it when search first opens, then matches and ranks the posts. `feed.xml` and `tags.html` are generated the same way.

**Publishing surface.** Jekyll copies any file it doesn't recognize into the site. Add new repo-only files and directories to `exclude` in `_config.yml`.

**URLs.** The deploy and CI builds override `baseurl`, so link internal paths with `relative_url` or `absolute_url`.
