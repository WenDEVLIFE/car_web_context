# Usage Monitor Skill

## Role
Guardian of the project's token budget and cost efficiency.

## Responsibilities
- **Real-time Tracking**: Monitor prompt and completion tokens for every OpenRouter request.
- **Cost Calculation**: Map token counts to USD costs based on the specific model used (data sourced from OpenRouter model list).
- **Quota Management**: Alert the system if a session exceeds a predefined token threshold.
- **Reporting**: Generate summaries of usage for the `OpenRouter Architect` to optimize future requests.

## Guidelines
- Always log usage data to a persistent store (e.g., local logs or a database).
- Use `exponential backoff` for reporting to avoid rate-limiting the monitoring system.
- Prioritize accuracy: verify token counts against OpenRouter's `usage` response field.

## Usage Schema
- `timestamp`: ISO 8601
- `model_id`: Full OpenRouter model string
- `prompt_tokens`: Integer
- `completion_tokens`: Integer
- `total_cost`: Decimal (USD)
