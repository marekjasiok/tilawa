---
tool: download_file
date: 2026-06-24
url: https://api-docs.quran.foundation/docs/sdk/javascript/audio/
---

[Skip to main content](#docusaurus_skipToContent_fallback)

[**Quran Foundation API Docs**](/)[Updates](/docs/updates/)[Tutorials](/docs/tutorials/fonts/font-rendering/)[FAQ](/docs/tutorials/faq/)

[SDKs](#)

*   [Overview](/docs/sdk/)
*   [JavaScript SDK](/docs/sdk/javascript/)
*   [Python SDK](/docs/sdk/python/)

[APIs](#)

*   [API Reference](/docs/api-reference/)
*   [Content APIs](/docs/content_apis_versioned/4.0.0/content-apis/)
*   [Search APIs](/docs/search_apis_versioned/1.0.0/quran-foundation-search-api/)
*   [User APIs](/docs/user_related_apis_versioned/1.0.0/user-related-apis/)
*   [User APIs (Pre-live)](/docs/user_related_apis_prelive/user-related-apis/)
*   [OAuth2 APIs](/docs/oauth2_apis_versioned/1.0.0/oauth-2-apis/)

[OAuth2 Scopes](/docs/user_related_apis_versioned/scopes/)

[Request Access](/request-access/)

Search

*   [Developer Journey](/docs/developer-journey/)
*   [AI Agent Prompts](/docs/ai-agents/)
*   [User APIs Quickstart](/docs/tutorials/oidc/user-apis-quickstart/)
*   [Content APIs Quickstart](/docs/quickstart/)
    
    *   [Manual Authentication](/docs/quickstart/manual-authentication/)
    *   [Token Management](/docs/quickstart/token-management/)
    *   [First API Call](/docs/quickstart/first-api-call/)
    *   [Migration](/docs/quickstart/migration/)
*   [API](/docs/api-reference/)
    
    *   [API Reference](/docs/api-reference/)
    *   [Content APIs](/docs/content_apis_versioned/4.0.0/content-apis/)
        
    *   [User APIs](/docs/user_related_apis_versioned/1.0.0/user-related-apis/)
        
    *   [OAuth2 APIs](/docs/oauth2_apis_versioned/1.0.0/oauth-2-apis/)
        
    *   [Search APIs](/docs/search_apis_versioned/1.0.0/quran-foundation-search-api/)
        
    *   [Field Reference](/docs/api/field-reference/)
    *   [OAuth2 Scopes](/docs/user_related_apis_versioned/scopes/)
*   [SDKs](/docs/sdk/)
    
    *   [JS/TS](/docs/sdk/javascript/)
        
        *   [App Shapes](/docs/sdk/javascript/app-shapes/)
        *   [Runtime Matrix](/docs/sdk/javascript/runtime-matrix/)
        *   [Auth Matrix](/docs/sdk/javascript/auth-matrix/)
        *   [SDK Entrypoint Matrix](/docs/sdk/javascript/entrypoint-matrix/)
        *   [APIs By Runtime](/docs/sdk/javascript/apis-by-runtime/)
        *   [Server Quickstart](/docs/sdk/javascript/server-quickstart/)
        *   [Public Quickstart](/docs/sdk/javascript/public-quickstart/)
        *   [Full-Stack Quickstart](/docs/sdk/javascript/full-stack/)
        *   [Chapters API](/docs/sdk/javascript/chapters/)
        *   [Verses API](/docs/sdk/javascript/verses/)
        *   [Audio API](/docs/sdk/javascript/audio/)
        *   [Resources API](/docs/sdk/javascript/resources/)
        *   [Hadith References API](/docs/sdk/javascript/hadith-references/)
        *   [Answers API](/docs/sdk/javascript/answers/)
        *   [Juzs API](/docs/sdk/javascript/juzs/)
        *   [Search API](/docs/sdk/javascript/search/)
        *   [QuranReflect Posts](/docs/sdk/javascript/quranreflect-posts/)
        *   [Common Errors](/docs/sdk/javascript/common-errors/)
        *   [Migration Cheat Sheet](/docs/sdk/javascript/migration-cheat-sheet/)
        *   [Legacy Migration Guide](/docs/sdk/javascript/v1-migration-guide/)
    *   [Python](/docs/sdk/python/)
        
        *   [Authentication](/docs/sdk/python/authentication/)
        *   [Content API Helpers](/docs/sdk/python/content/)
        *   [Chapters API](/docs/sdk/python/chapters/)
        *   [Verses API](/docs/sdk/python/verses/)
        *   [Audio API](/docs/sdk/python/audio/)
        *   [Resources API](/docs/sdk/python/resources/)
        *   [Answers API](/docs/sdk/python/answers/)
        *   [Hadith References API](/docs/sdk/python/hadith-references/)
        *   [Juzs API](/docs/sdk/python/juzs/)
        *   [Search API](/docs/sdk/python/search/)
        *   [User APIs](/docs/sdk/python/user-apis/)
        *   [Common Errors](/docs/sdk/python/common-errors/)
*   [Updates](/docs/updates/)
*   [FAQ](/docs/tutorials/faq/)
*   [Tutorials](/docs/tutorials/fonts/font-rendering/)
    
    *   [Font & Page Rendering](/docs/tutorials/fonts/font-rendering/)
        
        *   [Integrating Quran Font Rendering](/docs/tutorials/fonts/font-rendering/)
        *   [Page Layout API Guide](/docs/tutorials/fonts/page-layout/)
    *   [OAuth2 / OpenID Connect](/docs/tutorials/oidc/getting-started-with-oauth2/)
        
        *   [Manual OAuth2/OIDC Implementation](/docs/tutorials/oidc/getting-started-with-oauth2/)
        *   [Starter With NPX](/docs/tutorials/oidc/starter-with-npx/)
        *   [OpenID Connect](/docs/tutorials/oidc/openid-connect/)
        *   [OAuth2 Web Integration Example](/docs/tutorials/oidc/example-integration/)
        *   [OAuth2 Client Setup](/docs/tutorials/oidc/client-setup/)
        *   [Mobile Apps](/docs/tutorials/oidc/mobile-apps/)
            
            *   [React Native](/docs/tutorials/oidc/mobile-apps/react-native/)
            *   [Android](/docs/tutorials/oidc/mobile-apps/android/)
            *   [iOS](/docs/tutorials/oidc/mobile-apps/iOS/)
    *   [Content Sync](/docs/tutorials/content-sync/getting-started/)
        
        *   [Getting Started](/docs/tutorials/content-sync/getting-started/)
        *   [Client Flow](/docs/tutorials/content-sync/client-flow/)
        *   [Offline Cache Patterns](/docs/tutorials/content-sync/offline-cache-patterns/)
        *   [Full Copies and Recovery](/docs/tutorials/content-sync/full-copies-and-recovery/)

*   [](/)
*   [SDKs](/docs/sdk/)
*   [JS/TS](/docs/sdk/javascript/)
*   Audio API

On this page

# Audio API

Purpose: Read chapter and verse recitation audio data.  
Use this when: You have a backend and need recitation metadata or audio file URLs.  
Do not use this when: You only have frontend or mobile code with no backend.  
Backend required: Yes.  
Allowed runtimes: Node.js, serverless functions, workers.  
Required credentials: `client_id`, `client_secret`, Content API access.  
Minimal import: `@quranjs/api/server`.

Use `@quranjs/api/server`.

```
import { createServerClient } from "@quranjs/api/server";const client = createServerClient({  clientId: process.env.QF_CLIENT_ID!,  clientSecret: process.env.QF_CLIENT_SECRET!,});const chapterAudio = await client.content.v4.audio.chapterRecitation.list("7");const verseAudio = await client.content.v4.audio.verseRecitation.byKey("1:1", "7");
```

## Choose the Right Audio Source[​](#choose-the-right-audio-source "Direct link to heading")

Use case

Fetch from

Returned shape

Notes

Single-word pronunciation

`word.audioUrl` from the [Verses API](/docs/sdk/javascript/verses/)

Relative `wbw/...` asset path

Resolve it against `https://audio.qurancdn.com/` before playing it in the browser.

Chapter playback

`client.content.v4.audio.chapterRecitation`

Full chapter recitation URL

Use this for continuous chapter playback.

Ayah playback with timing

`client.content.v4.audio.verseRecitation`

Verse recitation URL plus optional timing metadata

Use this for ayah recitations and highlighting. This is distinct from `word.audioUrl`.

## Common Mistake[​](#common-mistake "Direct link to heading")

Do not assume audio is browser-safe just because the final result is a media URL. The API request still uses server credentials.

Also do not append `word.audioUrl` to `/content/api/v4`. Word-by-word audio files are public CDN assets, not authenticated Content API endpoints.

[

Previous

Verses API

](/docs/sdk/javascript/verses/)[

Next

Resources API

](/docs/sdk/javascript/resources/)

*   [Choose the Right Audio Source](#choose-the-right-audio-source)
*   [Common Mistake](#common-mistake)

API Docs

*   [API Reference](/docs/api-reference/)
*   [Content APIs](/docs/content_apis_versioned/4.0.0/content-apis/)
*   [OAuth2 / OIDC APIs](/docs/oauth2_apis_versioned/1.0.0/oauth-2-apis/)
*   [User APIs](/docs/user_related_apis_versioned/1.0.0/user-related-apis/)
*   [User APIs (Pre-live)](/docs/user_related_apis_prelive/user-related-apis/)
*   [Search APIs](/docs/search_apis_versioned/1.0.0/quran-foundation-search-api/)

Community

*   [\[email protected\]](/cdn-cgi/l/email-protection)

More

*   [Donate](https://donate.quran.foundation)
*   [GitHub](https://github.com/quran)