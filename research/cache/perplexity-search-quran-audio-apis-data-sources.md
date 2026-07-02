---
query: "Quran audio APIs and data sources for developers: quran.com API features, mp3quran.net catalog, everyayah.com structure, Tanzil.net data formats, QuranicAudio.com, metadata databases for surah themes maqam annotations reciter profiles, building Quran recitation apps"
cached: 2026-06-24
tool: perplexity_search
topic: "Quran audio APIs data sources"
---

For Quran recitation apps, the most practical stack is usually **Quran text/metadata API + a dedicated audio catalog + a local mapping layer for reciters, themes, and annotations**.[^2][^4][^6][^7][^12] The strongest developer-facing options in your list are **Quran.com’s API**, **Al Quran Cloud / alquran.cloud**, **Quran Foundation’s Audio API**, and **Quranicaudio/EveryAyah-style audio catalogs** for direct mp3 hosting or verse-level URLs.[^2][^3][^6][^8]

- **Quran.com API** provides verified Quran content for applications, including **text, translations, tafsir, word-by-word morphology**, and an audio streaming platform with companion apps.[^2]  
- **Quran Foundation Audio API** is designed specifically for **chapter and verse recitation audio metadata and URLs** and explicitly distinguishes **chapter playback**, **ayah playback with timing**, and **word audio URLs**.[^3] It requires backend credentials and is intended for server-side integration rather than frontend-only apps.[^3]  
- **Al Quran Cloud / alquran.cloud** offers the full Quran text with **translations, tafsir editions, search, and audio recitations** through JSON endpoints, and the documentation exposes multiple base domains for the same API.[^6][^10]  
- **EQuran.id** is a regional API with **114 surahs, 6,236 ayahs, tafsir, and audio from 6 qari**; it is useful if you need Indonesian-language coverage and a REST-style response format.[^12]  
- **Open-source aggregation projects** such as the `quran-api` repositories combine data from **Kemenag RI, Quran.com, Al Quran Cloud, EveryAyah, and Quranicaudio** and include **multi-reciter audio**, but they are secondary aggregators rather than canonical sources.[^5][^8]

For the specific audio/data sources you asked about:

- **mp3quran.net** is commonly used as a recitation catalog in the ecosystem, but none of the provided results include direct documentation for its API structure, so I can’t confirm its exact endpoints from these sources alone.[^5][^8]  
- **EveryAyah.com** is referenced as a source for **verse-by-verse mp3 audio** in open-source Quran APIs, indicating it is used as a per-ayah audio backend or catalog source.[^5][^8]  
- **Quranicaudio.com** is described in the source material as a **large Quran recitation collection** and is used as an upstream audio source by aggregation projects.[^5][^8]  
- **Tanzil.net** is not described in the provided results, so I cannot reliably state its exact data formats here; in practice it is usually treated as a **text/text-accuracy source**, while audio is typically handled elsewhere.  
- **quran.com** is the best fit if you want **verified scripture data plus advanced semantic/search features**, while **Quran Foundation** is the best fit if your immediate need is **audio playback metadata and URL resolution**.[^2][^3]

For app architecture, the cleanest pattern is:

- Use **Quran.com** or **Al Quran Cloud** for canonical **ayah text, translations, surah metadata, and word-level data**.[^2][^6]  
- Use **Quran Foundation Audio API** or an audio catalog such as **Quranicaudio/EveryAyah** for **reciter-specific MP3 URLs and timing metadata**.[^3][^5][^8]  
- Store your own **metadata database** for things not usually present in core Quran APIs, such as:
  - **Surah themes**
  - **Maqam annotations**
  - **Reciter profiles**
  - **Playback preferences**
  - **UI labels and offline cache keys**  
  These are typically application-level metadata rather than authoritative Quran text data; the provided sources do not show a single API that fully covers all of them.[^2][^3][^6][^12]

A practical metadata model for your own database would usually include:

- **Surah theme**: a curated tag like *faith*, *law*, *stories*, *supplication*, or *eschatology*; this is usually editorial metadata, not canonical text data.  
- **Maqam annotation**: a recitation-mode tag such as *Bayati*, *Hijaz*, or *Saba*; this is useful for audio discovery but is rarely exposed by mainstream Quran APIs.  
- **Reciter profile**: name, country, style, audio source, and whether the recitation is **murattal** or **mujawwad**; audio APIs commonly expose reciter or edition identifiers, but profile enrichment is often your responsibility.[^3][^4][^8]  
- **Audio mapping**: surah/ayah index, verse timing, file URL, bitrate, and fallback source; this is especially important because some APIs serve **per-ayah audio**, while others serve **continuous chapter recitation**.[^3][^6][^7]

If you are building a **Quran recitation app**, a reliable implementation plan is:

- Fetch **canonical text** from a source like **Quran.com** or **Al Quran Cloud**.[^2][^6]  
- Resolve **audio URLs** from an audio-specific API such as **Quran Foundation Audio API** or a recitation catalog source.[^3][^5][^8]  
- Normalize everything into your own schema keyed by **surah number + ayah number + reciter ID** so you can switch between sources without breaking playback.[^3][^6][^8]  
- Cache **metadata locally** for speed and offline support, especially surah names, ayah counts, and reciter lists.[^6][^12]  
- If you need **highlighting during playback**, prefer APIs that expose **ayah timing metadata** rather than only raw MP3 links.[^3]

If you want, I can turn this into a **developer-focused comparison table** of these APIs with columns for **text, translations, tafsir, audio, reciters, word-by-word, backend requirement, and best use case**.

[^1]: https://github.com/aamirbhat382/Quran-audio-api
[^2]: https://quran.com/en/developers
[^3]: https://api-docs.quran.foundation/docs/sdk/javascript/audio/
[^4]: https://ummahapi.com/blog/free-quran-api-guide
[^5]: https://github.com/zavierferodova/Quran-Api
[^6]: https://freeapihub.com/apis/quran-api
[^7]: http://github.com/rzkytmgr/quran-api/wiki
[^8]: https://github.com/rzkytmgr/quran-api
[^9]: http://github.com/topics/quran-audio
[^10]: https://alquran.cloud/api
[^11]: http://github.com/topics/quran-audio-api
[^12]: https://equran.id/apidev/v2
[^13]: https://www.reddit.com/r/webdev/comments/bi1esd/quran_rest_api/
[^14]: https://www.facebook.com/groups/ElzeroWebSchool/posts/8665528913576096/
[^15]: https://quranhub.com