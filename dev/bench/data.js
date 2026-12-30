window.BENCHMARK_DATA = {
  "lastUpdate": 1798618704110,
  "repoUrl": "https://github.com/open-telemetry/opentelemetry-benchmarks",
  "entries": {
    ".NET / S001 (.NET 10.0.11)": [
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87b090888e692219b72a69aa978e1264a5fc4d42",
          "message": "Bump actions/checkout action to v7.0.1 (#23)",
          "timestamp": "2026-08-19T07:09:36+01:00",
          "tree_id": "f2ba90edcbaf071fb1eb7b94b02f35609858c097",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/87b090888e692219b72a69aa978e1264a5fc4d42"
        },
        "date": 1787146668571,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.179863251745701,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.400\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.400\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "martin@martincostello.com",
            "name": "Martin Costello",
            "username": "martincostello"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2a6a534b23968e3c55403fd0dd9463d74d80c05",
          "message": "Add BenchmarkDotNet to step summary (#26)\n\n* Add BenchmarkDotNet to step summary\n\nGenerate GitHub results from benchmarks and write to the GitHub Actions step summary.\n\n* Address feedback\n\nHandle the case that no results are output.",
          "timestamp": "2026-08-19T07:51:42-07:00",
          "tree_id": "f622f3a8d1f626816868b311e73897eee54dd9b2",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/f2a6a534b23968e3c55403fd0dd9463d74d80c05"
        },
        "date": 1787151162425,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.1818678642312688,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.400\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.400\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "cijo.thomas@gmail.com",
            "name": "Cijo Thomas",
            "username": "cijothomas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "073ee7b4270a0e5d93b60d13ef3cf450b07533ad",
          "message": "Add Rust harness for scenario S001 (#28)",
          "timestamp": "2026-08-21T00:42:45-07:00",
          "tree_id": "4dec4a351983e7d38d3f3ac21722966c19d91f0e",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/073ee7b4270a0e5d93b60d13ef3cf450b07533ad"
        },
        "date": 1787298226744,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.1720323321911006,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.400\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.400\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          }
        ]
      }
    ],
    "Rust / S001 (opentelemetry 0.32.0)": [
      {
        "commit": {
          "author": {
            "email": "cijo.thomas@gmail.com",
            "name": "Cijo Thomas",
            "username": "cijothomas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "073ee7b4270a0e5d93b60d13ef3cf450b07533ad",
          "message": "Add Rust harness for scenario S001 (#28)",
          "timestamp": "2026-08-21T00:42:45-07:00",
          "tree_id": "4dec4a351983e7d38d3f3ac21722966c19d91f0e",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/073ee7b4270a0e5d93b60d13ef3cf450b07533ad"
        },
        "date": 1787298286002,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 12.166196033076096,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.97.0 (2d8144b78 2026-07-07)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.5.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "cijo.thomas@gmail.com",
            "name": "Cijo Thomas",
            "username": "cijothomas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80fb6038c6649b0806a53579e321405e9a90e75a",
          "message": "Address dashboard and Rust harness review follow-ups (#29)",
          "timestamp": "2026-08-21T08:52:32-07:00",
          "tree_id": "8e56617f1721da506075c90b537e0c8967b1742c",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/80fb6038c6649b0806a53579e321405e9a90e75a"
        },
        "date": 1787327622383,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.224273834440726,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.97.0 (2d8144b78 2026-07-07)\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.5.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4850778a39ff95391edbc54938cf3069d155f54",
          "message": "Lock file maintenance (#31)",
          "timestamp": "2026-08-24T07:34:36+01:00",
          "tree_id": "cb6726726a5afdd8bcfb4033a9573b0625ee668d",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/b4850778a39ff95391edbc54938cf3069d155f54"
        },
        "date": 1787553337015,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 14.449928821163398,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.97.0 (2d8144b78 2026-07-07)\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.5.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1dfd047e686cd9773e6688fdcb11a38dc67f9b38",
          "message": "Pin Rust crate criterion to =0.5.1 (#32)",
          "timestamp": "2026-08-26T07:16:20+01:00",
          "tree_id": "73e8632cc39f8c9d3b95933578309b4d45846170",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/1dfd047e686cd9773e6688fdcb11a38dc67f9b38"
        },
        "date": 1787725039283,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 12.284310194622638,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.97.0 (2d8144b78 2026-07-07)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.5.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2adaf963d8ac330682b2aaf21518601f12eaf490",
          "message": "Bump Rust to v1.98.0 (#37)",
          "timestamp": "2026-08-26T07:19:17+01:00",
          "tree_id": "2ffb98b8e35c5554dd157b0bf128575d4267529d",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/2adaf963d8ac330682b2aaf21518601f12eaf490"
        },
        "date": 1787725213955,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.857625303914693,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.0 (88d9e12ae 2026-08-18)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.5.1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a648ba84a068cf7d429977aba42f509f02a5fa67",
          "message": "Bump Rust crate criterion to v0.8.2 (#36)",
          "timestamp": "2026-08-26T07:24:00+01:00",
          "tree_id": "fe668bcc87285b13ef462d6a5b9aa395dc1b5792",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/a648ba84a068cf7d429977aba42f509f02a5fa67"
        },
        "date": 1787725510676,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 7.869731868494601,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.0 (88d9e12ae 2026-08-18)\ncpu=Intel(R) Xeon(R) 6973P-C\nkernel=6.17.0-1022-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "802d74bd53a0147cc5a18051230165f4ba257f27",
          "message": "Lock file maintenance (#38)",
          "timestamp": "2026-08-31T07:16:11+01:00",
          "tree_id": "b06cf8face8419a01bd501f93f9f0e995149e438",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/802d74bd53a0147cc5a18051230165f4ba257f27"
        },
        "date": 1788157030856,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 14.45946148180862,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.0 (88d9e12ae 2026-08-18)\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c42bb2e8cc32aeee4772b9f693fa0d45626960e3",
          "message": "Lock file maintenance (#41)",
          "timestamp": "2026-09-07T07:05:36+01:00",
          "tree_id": "5f3dd42564355841305c7d6ab68231a3cb7b2221",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/c42bb2e8cc32aeee4772b9f693fa0d45626960e3"
        },
        "date": 1788761197016,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 14.45211360076717,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.0 (88d9e12ae 2026-08-18)\ncpu=AMD EPYC 9V74 80-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "908d15ede49f5afa196e9c077521bba810baca01",
          "message": "Bump Rust to v1.98.1 (#43)",
          "timestamp": "2026-09-09T08:14:10+01:00",
          "tree_id": "b06f41a2b951214d31dc97c822e96a18932cbb3f",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/908d15ede49f5afa196e9c077521bba810baca01"
        },
        "date": 1788938145910,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.864853121170043,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.1 (48a229cea 2026-09-01)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f394decd69b274c05bbcede080858c3de192c69",
          "message": "Lock file maintenance (#45)",
          "timestamp": "2026-09-14T07:20:47+01:00",
          "tree_id": "cbfc09e1be78695cd13f74bfeab9338203eb49f2",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/9f394decd69b274c05bbcede080858c3de192c69"
        },
        "date": 1789366905018,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.902657271963458,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.1 (48a229cea 2026-09-01)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8dc34adefabcd391c60386c4fa65ef9d7157fb8e",
          "message": "Lock file maintenance (#47)\n\nSigned-off-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-21T08:44:01+01:00",
          "tree_id": "caebd207425b6fcc5738e6e1022f9f59b4844f60",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/8dc34adefabcd391c60386c4fa65ef9d7157fb8e"
        },
        "date": 1789976867633,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 8.443349542093824,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.1 (48a229cea 2026-09-01)\ncpu=INTEL(R) XEON(R) PLATINUM 8573C\nkernel=6.17.0-1022-azure\nframework=Criterion 0.8.2"
          }
        ]
      }
    ],
    ".NET / S001 (.NET 10.0.12)": [
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87df50a7b625776da06793101ee1d24c417339ea",
          "message": "Bump dependency dotnet-sdk to v10.0.401 (#42)",
          "timestamp": "2026-09-09T08:13:45+01:00",
          "tree_id": "f2d6636cbc004e1ae7f31a20e008137dad1416cf",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/87df50a7b625776da06793101ee1d24c417339ea"
        },
        "date": 1788938079263,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 2.337406182040771,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.401\ncpu=INTEL(R) XEON(R) PLATINUM 8573C\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.401\ncpu=INTEL(R) XEON(R) PLATINUM 8573C\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d7cd95a77384c76123e73efc0717ec68cb00a0a",
          "message": "Bump benchmark-action/github-action-benchmark action to v1.22.2 (#48)",
          "timestamp": "2026-09-23T07:58:06+01:00",
          "tree_id": "c6c44a915b9c22d23bbf2ec8235575630d5ac371",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/5d7cd95a77384c76123e73efc0717ec68cb00a0a"
        },
        "date": 1790146741408,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 2.8324926517282925,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.401\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=ubuntu24\nruntime=.NET 10.0.401\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1de34a1ab63ee98ab3de2d407221da3e5d98c1e9",
          "message": "Bump dependency ubuntu to v26 (#52)\n\n| datasource     | package | from  | to    |\n| -------------- | ------- | ----- | ----- |\n| github-runners | ubuntu  | 24.04 | 26.04 |\n\nSigned-off-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-23T09:10:19+01:00",
          "tree_id": "a8aea312b2a444d671af49b139682975a5fe0c2a",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/1de34a1ab63ee98ab3de2d407221da3e5d98c1e9"
        },
        "date": 1790151080237,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 2.2340144467436605,
            "unit": "ns",
            "extra": "runner=ubuntu26\nruntime=.NET 10.0.401\ncpu=INTEL(R) XEON(R) PLATINUM 8573C\nkernel=7.0.0-1012-azure\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=ubuntu26\nruntime=.NET 10.0.401\ncpu=INTEL(R) XEON(R) PLATINUM 8573C\nkernel=7.0.0-1012-azure\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f246505dc932d75a1bbcbb48e410f718cace877",
          "message": "Bump dependency BenchmarkDotNet to 0.16.0-preview.2 (#55)",
          "timestamp": "2026-09-30T07:24:01+01:00",
          "tree_id": "161bc244345cdd49c4bada15037b8d6de28539d5",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/6f246505dc932d75a1bbcbb48e410f718cace877"
        },
        "date": 1790749488669,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 2.837627450434061,
            "unit": "ns",
            "extra": "runner=ubuntu26\nruntime=.NET 10.0.401\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=7.0.0-1012-azure\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=ubuntu26\nruntime=.NET 10.0.401\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=7.0.0-1012-azure\nframework=BenchmarkDotNet"
          }
        ]
      }
    ],
    "Rust / S001 (opentelemetry 0.33.0)": [
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cebb5d969368fce2d0e0baecb1d13110657d9e57",
          "message": "Bump Rust crate opentelemetry to 0.33.0 (#51)",
          "timestamp": "2026-09-23T07:32:30+01:00",
          "tree_id": "ca84301686f2dac7cae08652765800988925d26b",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/cebb5d969368fce2d0e0baecb1d13110657d9e57"
        },
        "date": 1790145208901,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.874681381518378,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.1 (48a229cea 2026-09-01)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d7cd95a77384c76123e73efc0717ec68cb00a0a",
          "message": "Bump benchmark-action/github-action-benchmark action to v1.22.2 (#48)",
          "timestamp": "2026-09-23T07:58:06+01:00",
          "tree_id": "c6c44a915b9c22d23bbf2ec8235575630d5ac371",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/5d7cd95a77384c76123e73efc0717ec68cb00a0a"
        },
        "date": 1790146799399,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.878381733658644,
            "unit": "ns",
            "extra": "runner=ubuntu24\nruntime=rustc 1.98.1 (48a229cea 2026-09-01)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=6.17.0-1022-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1de34a1ab63ee98ab3de2d407221da3e5d98c1e9",
          "message": "Bump dependency ubuntu to v26 (#52)\n\n| datasource     | package | from  | to    |\n| -------------- | ------- | ----- | ----- |\n| github-runners | ubuntu  | 24.04 | 26.04 |\n\nSigned-off-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-23T09:10:19+01:00",
          "tree_id": "a8aea312b2a444d671af49b139682975a5fe0c2a",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/1de34a1ab63ee98ab3de2d407221da3e5d98c1e9"
        },
        "date": 1790151144592,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.895112132667165,
            "unit": "ns",
            "extra": "runner=ubuntu26\nruntime=rustc 1.98.1 (48a229cea 2026-09-01)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=7.0.0-1012-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a4d73b19ee44bd95d2edec0d5348a4064e99352",
          "message": "Lock file maintenance (#54)",
          "timestamp": "2026-09-28T07:42:52+01:00",
          "tree_id": "19e4946e355d6a18789fe1ba8c4d922cc2267c73",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/8a4d73b19ee44bd95d2edec0d5348a4064e99352"
        },
        "date": 1790577836066,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.253663953052977,
            "unit": "ns",
            "extra": "runner=ubuntu26\nruntime=rustc 1.98.1 (48a229cea 2026-09-01)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=7.0.0-1012-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7a1291df22a72c06a479b42e568e69e0b79d19b",
          "message": "Lock file maintenance (#58)",
          "timestamp": "2026-10-05T07:56:58+01:00",
          "tree_id": "64e9c67832409c2f6cb9717b07369231620c41b6",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/e7a1291df22a72c06a479b42e568e69e0b79d19b"
        },
        "date": 1791183479368,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.872504148457558,
            "unit": "ns",
            "extra": "runner=ubuntu26\nruntime=rustc 1.98.1 (48a229cea 2026-09-01)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=7.0.0-1012-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2bbc6a8428bd9abead5535019704d0fd4c0945e",
          "message": "Bump Rust to v1.99.0 (#60)",
          "timestamp": "2026-10-07T07:56:29+01:00",
          "tree_id": "c7eb44eaf1a3c0499197624bbfcc7f164a421d57",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/d2bbc6a8428bd9abead5535019704d0fd4c0945e"
        },
        "date": 1791356248254,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 12.62397403449251,
            "unit": "ns",
            "extra": "runner=ubuntu26\nruntime=rustc 1.99.0 (b940084d7 2026-09-28)\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=7.0.0-1012-azure\nframework=Criterion 0.8.2"
          }
        ]
      }
    ],
    "Rust / S001 (opentelemetry 0.33.1)": [
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87007814361a59e74ff090c13c41d1ee62a16ad2",
          "message": "Lock file maintenance (#61)",
          "timestamp": "2026-10-12T06:47:58+01:00",
          "tree_id": "f8c83b4248e75ae370b278c7882aa0bb0d637773",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/87007814361a59e74ff090c13c41d1ee62a16ad2"
        },
        "date": 1791784130504,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 7.498884765860758,
            "unit": "ns",
            "extra": "runner=ubuntu26\nruntime=rustc 1.99.0 (b940084d7 2026-09-28)\ncpu=AMD EPYC 9V45 96-Core Processor\nkernel=7.0.0-1012-azure\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "5232798+cijothomas@users.noreply.github.com",
            "name": "Cijo Thomas",
            "username": "cijothomas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a34c7ed26297df715f73db0c05849fb8554d95b",
          "message": "Trust benchmark workspace before publishing dashboard results (#68)",
          "timestamp": "2026-10-19T08:47:50+01:00",
          "tree_id": "5d7a2a2da85d3bec1c2ea31f8893d0776ef1089d",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/3a34c7ed26297df715f73db0c05849fb8554d95b"
        },
        "date": 1792396193438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.061510933721808,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=rustc 1.99.0 (b940084d7 2026-09-28)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aa872ddf9577c64243b62b90dc79e2210065c9d2",
          "message": "Lock file maintenance (#67)\n\nSigned-off-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-19T11:14:55+01:00",
          "tree_id": "3cd866c393258f77d797e6f125e0920d3869cd66",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/aa872ddf9577c64243b62b90dc79e2210065c9d2"
        },
        "date": 1792405010479,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.623172056453592,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=rustc 1.99.0 (b940084d7 2026-09-28)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2472a564dfada68edd66a4503855277575c7b05f",
          "message": "Bump ubuntu:24.04 Docker digest to 68ee220 (#69)",
          "timestamp": "2026-10-21T06:30:52+01:00",
          "tree_id": "c76b95e303ca79e772824b8c30c92537c1d50827",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/2472a564dfada68edd66a4503855277575c7b05f"
        },
        "date": 1792560803807,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.149355965635774,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=rustc 1.99.0 (b940084d7 2026-09-28)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7ef5553bdb15c8ab0745abae9ab92158ddfeab17",
          "message": "Bump Rust to v1.99.1 (#71)",
          "timestamp": "2026-10-21T06:42:44+01:00",
          "tree_id": "8a4ef285e21e6b5ce85b9f2f73f9e7e9b50241ed",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/7ef5553bdb15c8ab0745abae9ab92158ddfeab17"
        },
        "date": 1792561481856,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 9.932557123333915,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=rustc 1.99.1 (58cf8f9c3 2026-10-13)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1a60a1f60c837e3328d911f4d0c314c26148edf",
          "message": "Bump ubuntu Docker tag to v26 (#74)",
          "timestamp": "2026-10-21T07:32:37+01:00",
          "tree_id": "b4d29ec556b83082b12983ed9dcc3545397fbd78",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/d1a60a1f60c837e3328d911f4d0c314c26148edf"
        },
        "date": 1792564563579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.30995325728741,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.99.1 (58cf8f9c3 2026-10-13)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a85667c2aed9f4336ed532e2332a7db7c3bee23f",
          "message": "Lock file maintenance (#76)",
          "timestamp": "2026-10-26T07:19:19Z",
          "tree_id": "c198a90411e323cd026d25a126042bedf6d1ceb6",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/a85667c2aed9f4336ed532e2332a7db7c3bee23f"
        },
        "date": 1793003613271,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.16876848219943,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.99.1 (58cf8f9c3 2026-10-13)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e7466447786fd0dd43fce18190658bf51196494",
          "message": "Lock file maintenance (#80)",
          "timestamp": "2026-11-02T08:11:09Z",
          "tree_id": "e780171f7b0fe23865167dbb8d9b673195fe0963",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/0e7466447786fd0dd43fce18190658bf51196494"
        },
        "date": 1793607208221,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 12.313333806146623,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.99.1 (58cf8f9c3 2026-10-13)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08e83c5a32fce74a543feb717190cc2c46567d92",
          "message": "Bump ubuntu:26.04 Docker digest to 6a06111 (#81)",
          "timestamp": "2026-11-04T07:02:47Z",
          "tree_id": "751d8fc385ea81bbe0a3b72cc21402c7e0d60151",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/08e83c5a32fce74a543feb717190cc2c46567d92"
        },
        "date": 1793775910054,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 12.306330807281178,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.99.1 (58cf8f9c3 2026-10-13)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4d3bbdfef7584af06e7b0a8dec8927a6df635cdf",
          "message": "Bump Rust to v1.100.0 (#87)",
          "timestamp": "2026-11-18T07:10:39Z",
          "tree_id": "16fd62a75fa5c3388074d2ee99b521fe870a9bb5",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/4d3bbdfef7584af06e7b0a8dec8927a6df635cdf"
        },
        "date": 1794985985056,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.779341030979069,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.100.0 (0ef1bc386 2026-11-09)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8dab8a129ddb917f62e345ffc35398235b0d842a",
          "message": "Bump ubuntu:26.04 Docker digest to d66b366 (#88)",
          "timestamp": "2026-11-25T08:09:56+02:00",
          "tree_id": "43fc0d835689725f6e072031230b65bbd59ed9f4",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/8dab8a129ddb917f62e345ffc35398235b0d842a"
        },
        "date": 1795587276221,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.768793604118667,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.100.0 (0ef1bc386 2026-11-09)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c4dd27aed1482a44a66d32a418c6e7c7bebfbddb",
          "message": "Bump Rust to v1.100.1 (#93)",
          "timestamp": "2026-12-02T09:40:47+02:00",
          "tree_id": "221686f0423763d3ebb26ec20e0fd018c98f2472",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/c4dd27aed1482a44a66d32a418c6e7c7bebfbddb"
        },
        "date": 1796197389659,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 11.187116971553396,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.100.1 (20ddd0171 2026-11-25)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd71c6a195d28451bbec5049ce395e980e347196",
          "message": "Bump ubuntu:26.04 Docker digest to a8417de (#95)",
          "timestamp": "2026-12-09T06:50:58Z",
          "tree_id": "7493cade2e3b2e1089b0e128faabbfbbad6672d7",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/cd71c6a195d28451bbec5049ce395e980e347196"
        },
        "date": 1796799630908,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.308463696903084,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.100.1 (20ddd0171 2026-11-25)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c108c077ad3d9eb6b3eca3c9d70cbbced9e7f93c",
          "message": "Lock file maintenance (#102)",
          "timestamp": "2026-12-28T08:01:13Z",
          "tree_id": "72e167ffe188a786dac55708a67e5cd60db8b2a7",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/c108c077ad3d9eb6b3eca3c9d70cbbced9e7f93c"
        },
        "date": 1798445024562,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.275519228227243,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.100.1 (20ddd0171 2026-11-25)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b25aa88ce2047a221b7f33a8e449eaa5a8147815",
          "message": "Bump Rust to v1.101.0 (#104)",
          "timestamp": "2026-12-30T08:15:47Z",
          "tree_id": "3f6af9fe1fc76193a3c5ffe4f181db9f57604ad5",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/b25aa88ce2047a221b7f33a8e449eaa5a8147815"
        },
        "date": 1798618703138,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 10.811515939635719,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=rustc 1.101.0 (4fe83d837 2026-12-22)\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=Criterion 0.8.2"
          }
        ]
      }
    ],
    ".NET / S001 (.NET 10.0.13)": [
      {
        "commit": {
          "author": {
            "email": "martin@martincostello.com",
            "name": "Martin Costello",
            "username": "martincostello"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92e356df8ad501595cd2a7581f7e179c34b3be86",
          "message": "Add solution file (#63)\n\n- Add a solution file for .NET.\n- Ignore `.bdn` directory from Git.",
          "timestamp": "2026-10-14T14:54:14+01:00",
          "tree_id": "be0efa136d5ee2288df41f73cb63d202d9b06277",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/92e356df8ad501595cd2a7581f7e179c34b3be86"
        },
        "date": 1791986105163,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 2.835228986178453,
            "unit": "ns",
            "extra": "runner=ubuntu26\nruntime=.NET 10.0.401\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=7.0.0-1012-azure\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=ubuntu26\nruntime=.NET 10.0.401\ncpu=AMD EPYC 7763 64-Core Processor\nkernel=7.0.0-1012-azure\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "5232798+cijothomas@users.noreply.github.com",
            "name": "Cijo Thomas",
            "username": "cijothomas"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a34c7ed26297df715f73db0c05849fb8554d95b",
          "message": "Trust benchmark workspace before publishing dashboard results (#68)",
          "timestamp": "2026-10-19T08:47:50+01:00",
          "tree_id": "5d7a2a2da85d3bec1c2ea31f8893d0776ef1089d",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/3a34c7ed26297df715f73db0c05849fb8554d95b"
        },
        "date": 1792396329174,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.3942888543009757,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=.NET 10.0.401\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=.NET 10.0.401\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2472a564dfada68edd66a4503855277575c7b05f",
          "message": "Bump ubuntu:24.04 Docker digest to 68ee220 (#69)",
          "timestamp": "2026-10-21T06:30:52+01:00",
          "tree_id": "c76b95e303ca79e772824b8c30c92537c1d50827",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/2472a564dfada68edd66a4503855277575c7b05f"
        },
        "date": 1792560954449,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.4546711022655168,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=.NET 10.0.401\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=.NET 10.0.401\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bdef393c71a7ff694f2cfc693e5a5e03dead568e",
          "message": "Bump dependency dotnet-sdk to v10.0.402 (#70)",
          "timestamp": "2026-10-21T06:38:59+01:00",
          "tree_id": "faefc45582f271d1100e1e3264cc63a8d4563b72",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/bdef393c71a7ff694f2cfc693e5a5e03dead568e"
        },
        "date": 1792561247968,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.1660921767354013,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=.NET 10.0.402\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 24.04.5 LTS\nruntime=.NET 10.0.402\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          }
        ]
      }
    ],
    ".NET / S001 (.NET 10.0.15)": [
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03f331360daafd292fdb5811b6125929b85a6770",
          "message": "Bump dependency dotnet-sdk to v10.0.404 (#86)\n\n* Bump dependency dotnet-sdk to v10.0.404\n\n| datasource     | package    | from     | to       |\n| -------------- | ---------- | -------- | -------- |\n| dotnet-version | dotnet-sdk | 10.0.403 | 10.0.404 |\n\n\nSigned-off-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\n\n* Fix .NET benchmarks on Ubuntu 26\n\nInstall `libicu78` instead of `libicu74`.\n\n---------\n\nSigned-off-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>\nCo-authored-by: Martin Costello <martin@martincostello.com>",
          "timestamp": "2026-11-18T10:05:43Z",
          "tree_id": "dcb8b980e1454cfe4fa0616e1b0ecea12be4bfcc",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/03f331360daafd292fdb5811b6125929b85a6770"
        },
        "date": 1794996457142,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.206751277240423,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=.NET 10.0.404\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=.NET 10.0.404\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8dab8a129ddb917f62e345ffc35398235b0d842a",
          "message": "Bump ubuntu:26.04 Docker digest to d66b366 (#88)",
          "timestamp": "2026-11-25T08:09:56+02:00",
          "tree_id": "43fc0d835689725f6e072031230b65bbd59ed9f4",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/8dab8a129ddb917f62e345ffc35398235b0d842a"
        },
        "date": 1795587115335,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.3364713390668235,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=.NET 10.0.404\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=.NET 10.0.404\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          }
        ]
      }
    ],
    ".NET / S001 (.NET 10.0.16)": [
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd71c6a195d28451bbec5049ce395e980e347196",
          "message": "Bump ubuntu:26.04 Docker digest to a8417de (#95)",
          "timestamp": "2026-12-09T06:50:58Z",
          "tree_id": "7493cade2e3b2e1089b0e128faabbfbbad6672d7",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/cd71c6a195d28451bbec5049ce395e980e347196"
        },
        "date": 1796799299217,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.038839189601796,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=.NET 10.0.404\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=.NET 10.0.404\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "daaa4ba53e1f158dcb99bdcbbf875172835b97cc",
          "message": "Bump dependency dotnet-sdk to v10.0.405 (#97)",
          "timestamp": "2026-12-09T07:01:58Z",
          "tree_id": "e8298e65cab7e4eb6342b65c15a1b2098a3a6cc2",
          "url": "https://github.com/open-telemetry/opentelemetry-benchmarks/commit/daaa4ba53e1f158dcb99bdcbbf875172835b97cc"
        },
        "date": 1796799869630,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "counter increment",
            "value": 3.038564724226793,
            "unit": "ns",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=.NET 10.0.405\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          },
          {
            "name": "counter increment allocations",
            "value": 0,
            "unit": "B/op",
            "extra": "runner=oracle-bare-metal-64cpu-1024gb-x86-64-ubuntu-24\ncontainer_os=Ubuntu 26.04.1 LTS\nruntime=.NET 10.0.405\ncpu=Intel(R) Xeon(R) Platinum 8358 CPU @ 2.60GHz\nkernel=6.17.0-1018-oracle\nframework=BenchmarkDotNet"
          }
        ]
      }
    ]
  }
}