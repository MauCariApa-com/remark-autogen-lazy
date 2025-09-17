# remark-autogen-lazy

A simple Remark plugin that automatically adds the `loading="lazy"` attribute to `<img>` tags within a specific directory, helping to improve website performance.

## What It Does

This plugin is designed to improve web page performance by automatically deferring the loading of off-screen images. It traverses the Markdown Abstract Syntax Tree (AST) and injects `loading="lazy"` into the HTML properties of image nodes.

It is specifically built to work within a content structure (like blog posts) where you want most images to be lazy-loaded, but need to exclude critical, above-the-fold content like a hero image.

## Key Features

-   **Automatic Lazy Loading:** Adds `loading="lazy"` to all standard `<img>` tags.
-   **Scoped Operation:** The plugin is configured to only process files located within the `src/content/posts/` directory.
-   **Hero Image Exclusion:** Intelligently skips any image that uses `{heroImage}` as its source URL or `heroImage` as its alt text. This ensures your main post image loads immediately for a better user experience and improved Largest Contentful Paint (LCP) score.

## Installation

Since this is a local utility plugin, place the `remark-autogen-lazy.mjs` file in a suitable directory within your project, for example, `src/utils/`.

## Usage

Import the plugin into your configuration file (e.g., `astro.config.mjs` or a similar file if you are using another framework).

Here is an example for an Astro project:

```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config';
import remarkAutogenLazy from './src/utils/remark-autogen-lazy.mjs'; // Adjust the path to your file

export default defineConfig({
  markdown: {
    remarkPlugins: [
      remarkAutogenLazy,
      // ... other remark plugins
    ],
  },
});
```

Now, when you build your project, any Markdown file inside `src/content/posts/` will have its images (except the hero image) processed.

**Before:**
```markdown
![An interesting alt text](./image.jpg)
```
**After (in final HTML):**
```html
<img src="/assets/image.1a2b3c.jpg" alt="An interesting alt text" loading="lazy">
```

## How It Works

The plugin uses `unist-util-visit` to inspect every `image` node in the Markdown tree.

1.  It first checks the path of the file being processed. If the path does not contain `src/content/posts/`, it does nothing.
2.  For each image within the target directory, it checks if the image's URL contains `{heroImage}` or if its alt text is `heroImage`. If either is true, it skips the image.
3.  For all other images, it modifies the node's `data.hProperties` to include `loading: 'lazy'`. This property is then used by Rehype to render the `loading="lazy"` attribute in the final HTML.