import { createContext, useContext, useReducer, useEffect, useRef } from 'react'
import { INITIAL_BLOCKERS } from '../data/mockBlockers'

const BlockerStoreContext = createContext(null)

const initialState = {
  blockers: INITIAL_BLOCKERS,
  config: null,
  dmAlerts: [],
  isSimulationRunning: false,
  messagesProcessed: 0,
  lastProcessedAt: null,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SAVE_CONFIG': {
      const saved = typeof localStorage !== 'undefined'
        ? (() => { localStorage.setItem('blockerConfig', JSON.stringify(action.payload)); return action.payload })()
        : action.payload
      return { ...state, config: saved, isSimulationRunning: true, messagesProcessed: 0 }
    }
    case 'ADD_BLOCKER': {
      const result = action.payload
      if (!result.is_blocker || result.confidence === 'low') return {
        ...state,
        messagesProcessed: state.messagesProcessed + 1,
        lastProcessedAt: new Date(),
      }
      const existing = state.blockers.find(b => b.message_id === result.message_id)
      if (existing) return state
      const blocker = {
        blocker_id: 'blocker-' + result.message_id,
        channel_name: result.channel_name,
        message_id: result.message_id,
        message_link: '#' + result.channel_name + ' › ' + result.message_id,
        blocker_summary: result.blocker_summary,
        blocking_party: result.blocking_party,
        blocked_party: result.blocked_party,
        detected_at: new Date(),
        status: 'active',
        age_hours: 0,
        snooze_until: null,
        jira_ticket_id: null,
        jira_ticket_url: null,
      }
      return {
        ...state,
        blockers: [...state.blockers, blocker],
        messagesProcessed: state.messagesProcessed + 1,
        lastProcessedAt: new Date(),
      }
    }
    case 'RESOLVE_BLOCKER': {
      const threadTs = action.payload
      return {
        ...state,
        blockers: state.blockers.map(b =>
          b.message_id === threadTs && b.status === 'active'
            ? { ...b, status: 'resolved' }
            : b
        ),
        messagesProcessed: state.messagesProcessed + 1,
        lastProcessedAt: new Date(),
      }
    }
    case 'ESCALATE_BLOCKER': {
      const { blockerId, jiraTicket } = action.payload
      return {
        ...state,
        blockers: state.blockers.map(b =>
          b.blocker_id === blockerId
            ? { ...b, status: 'escalated', jira_ticket_id: jiraTicket.ticketId, jira_ticket_url: jiraTicket.url }
            : b
        ),
        dmAlerts: state.dmAlerts.filter(a => a.blocker.blocker_id !== blockerId),
      }
    }
    case 'DISMISS_BLOCKER':
      return {
        ...state,
        blockers: state.blockers.map(b =>
          b.blocker_id === action.payload ? { ...b, status: 'dismissed' } : b
        ),
        dmAlerts: state.dmAlerts.filter(a => a.blocker.blocker_id !== action.payload),
      }
    case 'SNOOZE_BLOCKER': {
      const { blockerId, until } = action.payload
      return {
        ...state,
        blockers: state.blockers.map(b =>
          b.blocker_id === blockerId ? { ...b, status: 'snoozed', snooze_until: until } : b
        ),
        dmAlerts: state.dmAlerts.filter(a => a.blocker.blocker_id !== blockerId),
      }
    }
    case 'ADD_DM_ALERT': {
      const alreadyExists = state.dmAlerts.some(a => a.blocker.blocker_id === action.payload.blocker.blocker_id)
      if (alreadyExists) return state
      return { ...state, dmAlerts: [...state.dmAlerts, action.payload] }
    }
    case 'DISMISS_DM_ALERT':
      return { ...state, dmAlerts: state.dmAlerts.filter(a => a.id !== action.payload) }
    case 'TICK_AGES': {
      const now = new Date()
      let newAlerts = [...state.dmAlerts]
      const blockers = state.blockers.map(b => {
        const ageHours = (now - new Date(b.detected_at)) / 3_600_000
        let status = b.status
        if (status === 'snoozed' && b.snooze_until && new Date(b.snooze_until) < now) {
          status = 'active'
        }
        // threshold alert
        if (status === 'active' && state.config && ageHours >= state.config.threshold_hours) {
          const alertId = 'dm-' + b.blocker_id
          if (!newAlerts.some(a => a.id === alertId)) {
            newAlerts.push({ id: alertId, blocker: { ...b, age_hours: ageHours, status }, triggered_at: now })
          }
        }
        return { ...b, age_hours: ageHours, status }
      })
      return { ...state, blockers, dmAlerts: newAlerts }
    }
    case 'SIMULATION_DONE':
      return { ...state, isSimulationRunning: false }
    default:
      return state
  }
}

export function BlockerStoreProvider({ children }) {
  const savedConfig = typeof localStorage !== 'undefined'
    ? (() => { try { const s = localStorage.getItem('blockerConfig'); return s ? JSON.parse(s) : null } catch { return null } })()
    : null

  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
    config: savedConfig,
  })

  // Age polling
  useEffect(() => {
    const id = setInterval(() => dispatch({ type: 'TICK_AGES' }), 60_000)
    return () => clearInterval(id)
  }, [])

  const value = {
    ...state,
    saveConfig: (config) => dispatch({ type: 'SAVE_CONFIG', payload: config }),
    addBlocker: (result) => dispatch({ type: 'ADD_BLOCKER', payload: result }),
    resolveBlocker: (threadTs) => dispatch({ type: 'RESOLVE_BLOCKER', payload: threadTs }),
    escalateBlocker: (blockerId, jiraTicket) => dispatch({ type: 'ESCALATE_BLOCKER', payload: { blockerId, jiraTicket } }),
    dismissBlocker: (blockerId) => dispatch({ type: 'DISMISS_BLOCKER', payload: blockerId }),
    snoozeBlocker: (blockerId, until) => dispatch({ type: 'SNOOZE_BLOCKER', payload: { blockerId, until } }),
    dismissDmAlert: (alertId) => dispatch({ type: 'DISMISS_DM_ALERT', payload: alertId }),
    dispatch,
  }

  return (
    <BlockerStoreContext.Provider value={value}>
      {children}
    </BlockerStoreContext.Provider>
  )
}

export function useBlockerStore() {
  const ctx = useContext(BlockerStoreContext)
  if (!ctx) throw new Error('useBlockerStore must be used within BlockerStoreProvider')
  return ctx
}
