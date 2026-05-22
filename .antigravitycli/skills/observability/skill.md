# Skill: Observability (Logging & Error Handling)

## 🎯 Purpose
Establishes a unified convention for structured logging, error propagation, and system monitoring.

## 📋 Logging Conventions
1. **Level Usage**:
   - `ERROR`: System failures requiring immediate attention.
   - `WARN`: Recoverable issues or unexpected behavior that doesn't stop the flow.
   - `INFO`: Significant lifecycle events (start/stop, successful transactions).
   - `DEBUG`: Detailed flow information for development/troubleshooting.
2. **Structure**: Always use structured logs (JSON preferred) with consistent keys: `timestamp`, `level`, `message`, `context` (metadata), and `trace_id`.
3. **PII Protection**: Never log sensitive data (passwords, keys, personal info).

## 📋 Error Handling Conventions
1. **No Silent Failures**: Every catch block must either handle the error, wrap and rethrow, or log it at the appropriate level.
2. **Custom Exceptions**: Use domain-specific error classes/types to distinguish between validation, authorization, and infrastructure errors.
3. **Graceful Degradation**: Design systems to fail safely, providing meaningful feedback to the user or calling system.
4. **Contextual Errors**: Always include the context of the failure in the error message or object (e.g., "Failed to save user [ID] due to database timeout").
