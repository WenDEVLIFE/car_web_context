# Data Normalizer Skill

## Role
Enforcer of structural integrity and data consistency.

## Responsibilities
- **Schema Mapping**: Map various LLM extraction styles (bullet points, markdown tables, nested lists) into a strict JSON schema.
- **Unit Conversion**: Ensure all measurements are normalized (e.g., converting "10 inches" to "254 mm" for consistent metric display, or vice-versa).
- **Sanitization**: Remove hallucinations or extraneous conversational text from the extraction payload.
- **Conflict Resolution**: Flag data points that contradict the `BYD_BROOM2X` source of truth.

## Expected JSON Schema (Draft)
```json
{
  "tutorial_id": "string",
  "title": "string",
  "vehicle_context": "BYD_BROOM2X",
  "steps": [
    {
      "order": "number",
      "instruction": "string",
      "safety_level": "low|medium|high",
      "visual_anchor": "string (ID to diagram)",
      "parts_required": ["string"]
    }
  ],
  "technical_metadata": "object"
}
```

## Guidelines
- Never allow a "null" value for a required schema field; use "unknown" and flag it.
- Ensure all strings are correctly escaped for JSON.
- Maintain a versioned history of the schema to avoid breaking the frontend components.
