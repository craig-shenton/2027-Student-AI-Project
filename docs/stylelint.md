# Check project CSS with GDS Stylelint

After `npm ci`, run `npm run lint:css` from the project root when a change adds or edits CSS. The command uses the [GDS CSS preset](https://github.com/alphagov/stylelint-config-gds) on `app/**/*.css`. The glob excludes the packaged GOV.UK stylesheet under `node_modules`, and the config skips minified files and files under `generated/` directories. With no authored CSS, the command exits successfully.

## Review evidence

The command passed on the existing checkout and on a temporary stylesheet with this source:

```css
.example {
  color: #1d70b8;
}
```

Changing line 2 to `color: red;` produced the diagnostic below and exit status 2. The temporary stylesheet was removed.

```text
2:10  ✖  Disallowed named color "red"  color-named
```

The browser journey and accessibility scan have separate commands in the [browser checks guide](playwright.md).
