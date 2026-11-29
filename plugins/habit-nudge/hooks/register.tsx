import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

// Prompts typed this session, times it has been summarised, and the prompt
// count until which the nudge is snoozed.
const prompts = atom({ plugin: 'habit-nudge', key: 'prompts' } as const, 0)
const compactions = atom({ plugin: 'habit-nudge', key: 'compactions' } as const, 0)
const snoozedUntil = atom({ plugin: 'habit-nudge', key: 'snoozedUntil' } as const, 0)

const LONG = 30 // prompts before the first nudge
const SNOOZE = 20 // prompts a "Later" hides it for
const TOAST_AT = new Set([40, 80, 120])

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    if (!e.command && !e.isMeta) {
      const n = await update($, prompts, p => p + 1)
      if (TOAST_AT.has(n)) {
        $.ui.toast(`${n} prompts in this session. Start a new session for your next job; memory carries over.`)
      }
    }
    return next(e)
  })

  on('session.compact', async ($, e, next) => {
    const r = await next(e)
    await update($, compactions, c => c + 1)
    $.ui.toast('This session was just summarised to make room. A fresh session will be sharper.')
    return r
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const n = await read($, prompts)
    const c = await read($, compactions)
    const until = await read($, snoozedUntil)
    if ((n < LONG && c === 0) || n < until) return next(e)

    const { Box, Button, Text } = $.ui.resolve(e)
    const why = c > 0 ? `summarised ${c === 1 ? 'once' : `${c} times`}` : `${n} prompts`
    return (
      <Box>
        <Text dimColor>
          Habit check: this session is long ({why}). New job, new session. Repeated mistake? "Fix the skill, not the chat."{' '}
        </Text>
        <Button key="later" label="Later" onPress={() => update($, snoozedUntil, () => n + SNOOZE)} />
      </Box>
    )
  })
}
