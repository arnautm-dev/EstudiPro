This web-based app it's an study support to count the study-time and organize it. In the future, there is an idea to make it a platform. It's in catalan. You can temporize your studying times and download a CSV document with the hystory. It's very personalitzable: you can change the background colour and choose from 4 font families.

## Languages
This project is made with HTML5, CSS3 and JS.

## Design
The background main colour it's ```#fafafa```; the main part background colour it's ```#ffffff``` and the text colour, ```#111111```. The colours are natively that ones, but you can change the background color from the user interface.

The text font it's [Montserrat](https://fonts.google.com/specimen/Montserrat) (extracted from [Google Fonts](https://fonts.google.com)), but from the user interface you can change also the font.

## View the work
You can see the final work at [https://estudipro.netlify.app](https://estudipro.netlify.app). To save it localy, you can download the lastest version at GitHub.

## Authentication
The main study timer requires an AuthIdenta account. Sign-in uses the OAuth 2.1
Authorization Code flow with PKCE and the same Supabase project as Noteflow55.
The OAuth session is kept in `sessionStorage` and refreshed while it is active.
The account dialog displays only the name, username, and email returned by
AuthIdenta; missing values are marked as not provided.

The public OAuth client ID, Supabase URL, and publishable key are configured in
`auth-config.js`. Register `https://estudipro.netlify.app/auth/callback` as an
exact redirect URL for the EstudiPro public client in AuthIdenta. No client
secret or Supabase service-role key belongs in this static application.
AuthIdenta's `oauth-consent-approve` Edge Function must also have the
`ESTUDIPRO_OAUTH_CLIENT_ID` server setting mapped to this client ID so it can
approve and track EstudiPro's consent.

## EstudiPro cloud history

EstudiPro stores only its study history in Supabase; styles and other preferences
remain in `localStorage`. Execute
[`supabase/migrations/20261228_create_estudipro_history.sql`](supabase/migrations/20261228_create_estudipro_history.sql)
in the Supabase SQL Editor before enabling signed-in history sync.

The migration creates `public.estudipro_history` with one row per
`auth.users.id`, enables RLS, and permits authenticated users to read and modify
only their own row. EstudiPro never uses a service-role key and derives
`user_id` from the authenticated Supabase `/auth/v1/user` response.

<a href="https://estudipro.netlify.app">EstudiPro</a> © 2026 by <a href="https://arnautm-dev.netlify.app">Arnau TM.</a> is licensed under <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International</a><img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/nc.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;"><img src="https://mirrors.creativecommons.org/presskit/icons/nd.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;">
