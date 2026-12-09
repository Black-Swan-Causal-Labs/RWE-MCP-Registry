# RWE MCP Registry discovery refresh

December 8, 2026. This search began from the public catalogue of 4,294 Core cards, including the November 14 additions. It used an October 12 overlap for date-bounded source queries to capture intervening changes and reconcile them against the current catalogue.

## Results

**11 Core capability cards added**, bringing the catalogue to **4,305**. The addition includes three Black Swan Causal Labs TRIPOD MCP servers and 8 other documented capabilities spanning literature, evidence review and trial registries. The report counts capability cards, which include gateway components as well as standalone servers.

After deduplication and screening, 437 candidate identities remain held outside the catalogue, 2 were excluded and 2 were reconciled with existing or historical records. Held candidates are separate from the historical Borderline record.

## Sources searched

| Source | Retrieval | Coverage |
| --- | --- | --- |
| Official MCP Registry | 574 pages, 57,376 update observations | Latest-version feed since October 12, terminal cursor reached. Includes metadata for deleted records. |
| GitHub repositories | 64 of 64 queries reached their terminal page without an incomplete response. | The same 32 health and method concepts paired with MCP and skill, in public non-fork repository names, descriptions and topics. |
| Indexed directories | 18 ranked searches | Glama, PulseMCP, MCP.so, MCP Market, MCP Repository and LobeHub. |
| Smithery public directory | 3 ranked searches | The former query API was retired on October 31. The public-directory searches have narrower coverage than API pagination. |
| Curated healthcare directory | First-party README retrieved | The Awesome Healthcare MCP Servers list supplied discovery leads. |

The [structured audit](https://black-swan-causal-labs.github.io/RWE-MCP-Registry/public-data/search-refresh-2026-12-08.json) records queries, page counts and candidate dispositions. Observations can overlap across sources. The review focused on specific qualifying capabilities with a first-party source. Documentation-retrieved candidates can remain held pending editorial review.

## TRIPOD reporting tools and MCP Skills

| Server | Scope | Verified locally |
| --- | --- | --- |
| [TRIPOD+AI MCP](https://github.com/Black-Swan-Causal-Labs/tripod-ai-mcp) | Clinical prediction model studies | PyPI 0.3.0, 11 tools, skill list, manifest and resource read |
| [TRIPOD-LLM MCP](https://github.com/Black-Swan-Causal-Labs/tripod-llm-mcp) | Studies of large language models in health | PyPI 0.1.0, 11 tools, skill list, manifest and resource read |
| [TRIPOD-SRMA MCP](https://github.com/Black-Swan-Causal-Labs/tripod-srma-mcp) | Systematic reviews and meta-analyses of prediction model studies | PyPI 0.1.0, 11 tools, skill list, manifest and resource read |

The local stdio check used MCP protocol 2026-07-28 and negotiated the Skills extension. On protocol 2025-11-25, the same skills were readable as MCP resources. The check covered access to tools and skills. Publisher benchmarks are linked from each card and were outside the test scope. The TARGET card documents its separately activated Claude Code skill.

## Other reviewed additions

- Evidence review and citation verification: ReviewSeed MCP App, Forever Healthy Evidence MCP and PubVerify MCP.
- Trial discovery: Clinical Trials Sponsor Pipeline MCP and scoped Pipeworx components for Iran IRCT, Japan jRCT and UMIN-CTR, and Korea CRIS.

## Coverage limits

Direct package runtime checks covered the three TRIPOD servers. Other additions received documentation review. This refresh sampled public discovery sources and did not revisit every historical card or claim exhaustive coverage. The live Official Registry update feed can change while a run is in progress. Historical relevance review dates are retained.
