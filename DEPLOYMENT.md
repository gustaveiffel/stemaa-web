# Déploiement — stemaa.com

Next.js 15 en export statique (`out/`) sur Cloudflare Pages (projet `stemaa-web`),
Pages Function `functions/api/contact.ts`, base D1 `stemaa-contacts`.

## Build et vérifications

```bash
pnpm install
pnpm test          # tests unitaires du formulaire (vitest)
pnpm typecheck     # app + Pages Functions
pnpm build         # produit out/
```

Les valeurs `NEXT_PUBLIC_*` (PostHog, clé de site Turnstile) sont **intégrées au build** :
elles viennent de `.env.production` (versionné, valeurs publiques uniquement). Les mettre
dans `[vars]` de `wrangler.toml` ou dans les variables d'exécution Pages n'a aucun effet sur
le JavaScript du site.

## Preview (n'affecte pas la production)

```bash
pnpm build && npx wrangler pages deploy out --project-name=stemaa-web --branch=<branche>
```

## Production — uniquement avec le go d'Augustin

```bash
pnpm build && npx wrangler pages deploy out --project-name=stemaa-web --branch=main
```

## Secrets (jamais dans le dépôt)

```bash
npx wrangler pages secret put BREVO_API_KEY --project-name=stemaa-web
npx wrangler pages secret put TURNSTILE_SECRET_KEY --project-name=stemaa-web
```

Sans `BREVO_API_KEY`, les messages sont enregistrés dans D1 sans notification email.
Sans `TURNSTILE_SECRET_KEY`, aucun défi anti-robot n'est vérifié (le champ piège et la limite
de 5 envois par heure et par IP restent actifs). Expéditeur Brevo : `site@stemaa.com`
(variable `CONTACT_FROM` pour en changer), domaine à vérifier dans Brevo (SPF/DKIM sur
Cloudflare, **sans toucher aux MX OVH**).

## Base D1

`schema/contact.sql` est idempotent (aucun `DROP`) :

```bash
npx wrangler d1 execute stemaa-contacts --remote --file schema/contact.sql
npx wrangler d1 execute stemaa-contacts --remote --command="SELECT id, name, email, created_at FROM contacts ORDER BY created_at DESC LIMIT 10"
```

Conservation appliquée à chaque envoi : messages supprimés après 3 ans, adresse IP et
user-agent effacés après 30 jours.

## Développement local

```bash
npx wrangler d1 execute stemaa-contacts --local --file schema/contact.sql
pnpm build && npx wrangler pages dev out --port 8799
```
