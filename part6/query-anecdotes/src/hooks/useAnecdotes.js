import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query"
import { getAnecdotes, createAnecdote, updateAnecdote } from "../requests"
import useNotify from "./useNotify"

export const useAnecdotes = () => {
  const queryClient = useQueryClient()
  const notify = useNotify()

  const result = useQuery({
    queryKey: ["anecdotes"],
    queryFn: getAnecdotes,
    retry: 1,
    refetchOnWindowFocus: false,
  })

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: newAnecdote => {
      const anecdotes = queryClient.getQueryData(["anecdotes"])
      queryClient.setQueryData(
        ["anecdotes"],
        anecdotes.concat(newAnecdote),
      )
      notify(`anecdote '${newAnecdote.content}' created`)
    },
    onError: error => {
      notify(error.message)
    },
  })

  const updateAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: updatedAnecdote => {
      const anecdotes = queryClient.getQueryData(["anecdotes"])
      queryClient.setQueryData(
        ["anecdotes"],
        anecdotes.map(a =>
          a.id === updatedAnecdote.id ? updatedAnecdote : a,
        ),
      )
      notify(`anecdote '${updatedAnecdote.content}' voted`)
    },
  })

  return {
    anecdotes: result.data,
    isPending: result.isPending,
    isError: result.isError,
    addAnecdote: content =>
      newAnecdoteMutation.mutate({ content, votes: 0 }),
    voteAnecdote: anecdote =>
      updateAnecdoteMutation.mutate({
        ...anecdote,
        votes: anecdote.votes + 1,
      }),
  }
}
