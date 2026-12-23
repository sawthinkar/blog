# Saw Thinkar's blog

The source of <https://sawthinkar.github.io/blog>. It is built with Jekyll on GitHub Pages. Every
change on the `master` branch is published automatically, usually within a few minutes.

## Write and publish a post

You can do all of this in the browser on GitHub, also on a phone.

1. Open the [`_posts`](_posts) folder and choose **Add file**, then **Create new file**.
2. Name the file with the date and a short name in English letters: `2027-01-15-my-new-post.md`.
   The short name becomes the address: `sawthinkar.github.io/blog/my-new-post/`.
3. Copy this template into the file and write below it:

   ```yaml
   ---
   layout: post
   title: "Title of the post"
   lang: en
   tags: [life, technology]
   description: "One sentence about the post, for search engines and link previews."
   ---

   Write here.
   ```

4. Choose **Commit changes**. The post appears on the blog a few minutes later.

Do not rename a file after publishing. Its address would change and old links would break.
A post with a date in the future stays hidden until the site is built after that date.

| Line | What it does |
| --- | --- |
| `title` | Shown on the page. Keep the quotation marks. |
| `lang` | `en` for English, `my` for Burmese, `kjp` for Eastern Pwo Karen. |
| `tags` | Used by the tags page, related posts and search. Reuse [existing tags](https://sawthinkar.github.io/blog/tags/). |
| `description` | Optional. Without it, the first paragraph is used. |
| `updated` | Optional, such as `updated: 2027-02-01`. Shows "Updated 1 February 2027". |
| `hidden` | Optional. `hidden: true` takes a post out of the lists, tags and search. Its address still opens. Add `sitemap: false` too, so search engines are not told about it. |
| `published` | Optional. `published: false` removes a post from the blog, and its address stops working. |

**Drafts:** save a file in [`_drafts`](_drafts) without a date in its name. It is not published on the
blog, but anyone can read it on GitHub because this repository is public. To publish it, move it to
`_posts` and add the date to its name.

**Images:** put the file in [`images`](images), then write
`![What the picture shows]({{ site.baseurl }}/images/my-picture.jpg)`. Photos about 1200 pixels wide
and under 300 KB load well on slow connections.

## View counts

Visits are counted by [GoatCounter](https://www.goatcounter.com), which is free for personal sites and uses no cookies.

1. The site code is `goatcounter` in [`_config.yml`](_config.yml). It is the first part of `https://CODE.goatcounter.com`.
   If it is empty, nothing loads and no counts show.
2. Sign in to GoatCounter, open **Settings**, and switch on **Allow adding visitor counts on your website**.
   Without this, visits are counted but the blog cannot show them.

Counts start from zero and can be up to four hours old. A post with no visits shows no count.

## Settings

The introduction, footer links, links on the About page and the "Buy me a tea" link are in [`_config.yml`](_config.yml).

## Credits

Burmese and Karen text uses [Padauk](https://software.sil.org/padauk/) by SIL International, under the
[Open Font License](assets/fonts/Padauk-LICENSE.txt). The blog began from [Jekyll Now](https://github.com/barryclark/jekyll-now).
