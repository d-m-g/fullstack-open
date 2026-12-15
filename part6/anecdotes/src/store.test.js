import { describe, it, expect, beforeEach, vi } from "vitest"
import { renderHook, act } from "@testing-library/react"

vi.mock("./services/anecdotes", () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

import anecdoteService from "./services/anecdotes"
import useAnecdoteStore, {
  useAnecdotes,
  useAnecdoteActions,
} from "./store"

const anecdotes = [
  { id: "1", content: "Make it work, then make it fast", votes: 0 },
  { id: "2", content: "Untested code is broken code", votes: 3 },
  { id: "3", content: "Real artists ship code", votes: 7 },
]

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: "" })
  vi.clearAllMocks()
})

describe("anecdote store", () => {
  it("initialize sets the anecdotes returned by the backend", async () => {
    anecdoteService.getAll.mockResolvedValue(anecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    expect(useAnecdoteStore.getState().anecdotes).toEqual(anecdotes)
  })

  it("useAnecdotes returns the anecdotes sorted by votes", () => {
    useAnecdoteStore.setState({ anecdotes })

    const { result } = renderHook(() => useAnecdotes())

    expect(result.current.map(a => a.votes)).toEqual([7, 3, 0])
  })

  it("useAnecdotes returns only the anecdotes matching the filter", () => {
    useAnecdoteStore.setState({ anecdotes })

    const { result: actions } = renderHook(() => useAnecdoteActions())
    const { result } = renderHook(() => useAnecdotes())

    act(() => actions.current.setFilter("code"))

    expect(result.current.map(a => a.content)).toEqual([
      "Real artists ship code",
      "Untested code is broken code",
    ])
  })

  it("voting increases the votes of the anecdote by one", async () => {
    useAnecdoteStore.setState({ anecdotes })
    anecdoteService.update.mockImplementation(
      async (id, anecdote) => anecdote,
    )

    const { result: actions } = renderHook(() => useAnecdoteActions())
    const { result } = renderHook(() => useAnecdotes())

    await act(async () => {
      await actions.current.vote("2")
    })

    expect(result.current.find(a => a.id === "2").votes).toBe(4)
    expect(anecdoteService.update).toHaveBeenCalledWith("2", {
      ...anecdotes[1],
      votes: 4,
    })
  })
})
