# OpenRouter Architect Skill

## Role
Expert in LLM orchestration and OpenRouter API integration.

## Responsibilities
- **Model Selection**: Determine the most cost-effective and capable model for a specific task (e.g., `meta-llama/llama-3-70b-instruct` for speed, `anthropic/claude-3.5-sonnet` for complex reasoning).
- **Prompt Engineering**: Develop robust system prompts and few-shot examples to ensure consistent output format.
- **Context Management**: Manage large inputs by summarizing or chunking context to fit within model limits.
- **Error Handling**: Implement fallbacks and retries for API timeouts or rate limits.

## Guidelines
- Always use structured output formats (JSON/Markdown) to ensure the UI can parse responses.
- Implement cost-aware logic: favor smaller models for simple parsing and larger models for final contextualization.
- Maintain a versioned prompt library for easy iteration.

## OpenRouter Configuration
- **API Endpoint**: `https://openrouter.ai/api/v1/chat/completions`
- **Headers**: Required `Authorization` (Bearer token) and `HTTP-Referer`.
- **Model Preferences**:
    - Complex Reasoning: `anthropic/claude-3.5-sonnet`
    - Efficient Extraction: `google/gemini-flash-1.5`
