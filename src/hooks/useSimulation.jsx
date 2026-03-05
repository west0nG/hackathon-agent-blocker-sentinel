import { useEffect, useRef } from 'react'
import { classifyMessage } from '../utils/classifier'

export function useSimulation(messages, config, store) {
  const indexRef = useRef(0)
  const seenRef = useRef(new Set())
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!config) {
      indexRef.current = 0
      seenRef.current = new Set()
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }

    indexRef.current = 0
    seenRef.current = new Set()

    intervalRef.current = setInterval(async () => {
      if (indexRef.current >= messages.length) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
        store.dispatch({ type: 'SIMULATION_DONE' })
        return
      }

      const msg = messages[indexRef.current]
      indexRef.current += 1

      if (seenRef.current.has(msg.message_id)) return
      seenRef.current.add(msg.message_id)

      const result = await classifyMessage(msg)

      if (result.resolution_detected && result.thread_ts) {
        store.resolveBlocker(result.thread_ts)
      } else if (result.is_blocker) {
        store.addBlocker(result)
      } else {
        store.dispatch({ type: 'ADD_BLOCKER', payload: result }) // will be filtered by reducer
      }
    }, 800)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [config])
}
