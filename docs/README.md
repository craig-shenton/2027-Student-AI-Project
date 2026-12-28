# Maintaining the HTML guide

Open [the guide](index.html) directly from the checkout. The ten pages use local styles and demo screenshots. Edit the HTML pages directly. When changing chapter order, update the navigation, current-page markers, chapter numbers and previous/next links together.

The service navigation and pagination markup was rendered from GOV.UK Frontend 6.6.0 Nunjucks macros. The theme uses Arial and the project's DEMO identity. The shared [Sass entry point](frontend.scss) selects the GOV.UK styles used in the guide. After upgrading GOV.UK Frontend, run the following from the repository root to regenerate the bundled CSS.

```sh
npm ci
npx --yes sass@1.97.3 --load-path=node_modules/govuk-frontend/dist --style=compressed --no-source-map docs/frontend.scss docs/frontend.min.css
```

Keep documentation-specific styles in [guide.css](guide.css). Check both desktop and narrow screens, including long paths and tables. The application validation command covers the demo application. Check the static guide separately.
