export type Count = number

declare module 'claude-code' {
  interface PluginState {
    'habit-nudge': { prompts: Count; compactions: Count; snoozedUntil: Count }
  }
}
