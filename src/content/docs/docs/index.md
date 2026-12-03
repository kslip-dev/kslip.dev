---
title: "Documentation"
description: "Guides, concepts, and architecture for kslip."
editUrl: "https://github.com/kslip-dev/kslip/edit/main/docs/README.md"
---
## Guides

| Document | Covers |
|---|---|
| [Quickstart](/docs/quickstart/) | Install kslip, watch PathLease conflict arbitration live, bind an AgentSet, and dispatch an Assignment. |
| [Install](/docs/install/) | Preparing kagent, building the image, installing the chart, reading metrics, uninstalling. |
| [Development](/docs/development/) | Repository layout, changing the API, testing, and the checks a change must pass. |
| [Chart values](/docs/chart/) | Every setting the Helm chart accepts. |

## Concepts

| Document | Covers |
|---|---|
| [AgentClaim](/docs/concepts/agentclaim/) | A durable seat for one kagent Agent: its fields, conditions and lifecycle. |
| [AgentSet](/docs/concepts/agentset/) | A team of seats: groups of claims, how they are named, and how changes to the set reach them. |
| [Seat dispatch](/docs/concepts/dispatch/) | How to send work to a seat and read its outcome. |
| [PathLease](/docs/concepts/pathlease/) | A claim on repository paths: patterns, conflicts, modes and the life of a lease. |
| [Change](/docs/concepts/change/) | How planner and builder seats take a request through to Git commits. |
| [Verifier](/docs/concepts/verifier/) | A cluster-scoped, digest-pinned verification Job image registered by operators. |
| [WorkflowRun](/docs/concepts/workflowrun/) | How to sequence agent groups, validate handoffs, and land a tested Git commit. |
| [WorkflowBacklog](/docs/concepts/workflowbacklog/) | How to reuse recipes and run an ordered queue of workflows, with optional Git checkpointing. |
| [WorkflowSchedule](/docs/concepts/workflowschedule/) | How to run recurring or continuous recipe loops with cooldowns, backoff, history pruning, and output carry-forward. |
| [WorkflowDispatch](/docs/concepts/workflowdispatch/) | How to fan out structured WorkflowRun step outputs into parallel WorkflowBacklogs across target AgentSets. |

## Architecture

| Document | Covers |
|---|---|
| [Binding](/docs/architecture/binding/) | How the controller keeps a claim bound to a kagent Session. |
| [Leases](/docs/architecture/leases/) | How the controller decides which leases are held, and how patterns are compared. |

The standards these documents follow are in
[CONTRIBUTING.md](/docs/community/contributing/#documentation-standards).
