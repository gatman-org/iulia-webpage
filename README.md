# IR SMART SALES website

Hugo site in Russian (default, `/`), Romanian (`/ro/`) and English (`/en/`), built on the
[Hugoplate](https://github.com/zeon-studio/hugoplate) theme (MIT, vendored in `themes/hugoplate`).

## Run

Needs Hugo Extended 0.165+ and Node 22+.

```bash
npm install
npm run dev     # http://localhost:1313
npm run build   # output in public/
```

## Where things are

| What | Where |
|---|---|
| Page texts | `content/russian`, `content/romanian`, `content/english` |
| Buttons, form labels, shared texts | `i18n/*.yaml` |
| IDNO, address, phone, e-mail, form endpoints | `config/_default/params.toml` |
| Social links | `data/social.json` |
| Colours and fonts | `data/theme.json` (sapphire and champagne: `assets/css/custom.css`) |
| Photos and logos | `assets/images` |
| Domain | `baseURL` in `hugo.toml` |

Add an article by copying a file in `content/<language>/blog/`. `category` is one of
`operations`, `sales-teams`, `market-entry`, `digital-finance-legal`.

## Before launch

- Fill in the company details and social links.
- Set `contact_form_action` and `subscribe_form_action`. Until then the forms tell
  visitors that nothing was sent, and the build prints a warning.
- Have the articles, the privacy policy and the guarantee-style figures on the service pages reviewed.
- Confirm the domain in `hugo.toml`.
