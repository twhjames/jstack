---
name: make-bot-ui
description: Design or build a private page that wakes an existing webhook routine, including a Grok Bot, and verify the wake with a harmless action.
---

Apply the [host and scope rules](../jstack-mode/references/hosts.md). This skill works on an explicitly requested UI in the target project. The skill installs no service and grants no access to a bot, network or secret.

# Build a bot control page

Build a page the user clicks. A trusted server in the target project forwards JSON to a webhook routine. The bot wakes with that JSON. Keep the sender key on the server. Keep it out of the browser, chat, logs and committed files.

## Define the wake

Find the provider's actual webhook contract and an authorized routine. If asked to create one and the host offers that capability, choose a webhook trigger with a prompt that names each field and allowed action. Treat payloads as untrusted data. Ignore unknown actions and reserve a harmless probe action that does no work and posts no messages. A missing integration means you can design and test the UI locally against a fake receiver. Report that limitation.

For a Grok Bot, the routine panel supplies the webhook URL and sender key. Use the provider's secret request or a server-side secret store. Have the owner configure missing credentials there. Never ask for keys in chat or invent a routine ID.

## Connect the page

Use the project's existing authenticated server and its access controls. Keep the destination fixed on the server. The browser sends only the allowed action and fields. Verify the caller, check each field and reject unexpected input. Send a single JSON object over HTTPS with the receiver's documented authentication. The upstream Grok routine uses a bearer token and `X-Automation-Key`. Confirm the active contract before use. Set an eight-second timeout and avoid automatic retries that could duplicate a wake.

For local development keep the page private on loopback. If the user requests tailnet access, prefer an existing approved private endpoint. Verify the network scope and access policy first. Installing network software, joining a network and exposing a service require separate authorization.

## Handle and prove the wake

For a Grok routine, parse the JSON string in the webhook event's `body` field. Other providers may supply a decoded payload. Enforce the same action list on the receiving side. Report a timeout as unknown delivery. Keep only redacted failure evidence.

Exercise the button, unknown actions, missing authorization and a timeout with the test receiver. Confirm that no secret reaches the browser. Where a live probe is authorized, send one harmless event and verify receipt on the intended routine. Distinguish page availability, HTTP acceptance and a confirmed wake. State which were verified.
