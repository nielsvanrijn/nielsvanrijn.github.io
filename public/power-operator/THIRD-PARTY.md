# Third-party code

Parts of the interface are adapted from the agent components in Niels' own `ui-vue` repo (`ui/agentui/agents`), taken on 28 December 2026 at commit `5a360c0`. That collection is based on the work of Florian Höller (adfects) and carries the licence below. Power Operator is not affiliated with or endorsed by the original author.

| Here | Adapted from |
| --- | --- |
| `MimicBoard`, `NodeCard`, `DeviceChip`, `CableLayer`, `CableMeter` | Agent Board, Agent Consensus, Agent Loop |
| `SupplyRouter`, fuse and position pickers in `InspectorPanel` | Model Router |
| The bands per source in `SupplyRouter` | Token Flow |
| `LoadTimeline` | Agent Timing |
| `DayPlan` | Run Window |
| `StatusPills`, tripped shield, earthed sites | Taint Flow |

```text
MIT License

Copyright (c) 2026 Florian Höller (adfects)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
