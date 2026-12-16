import { create } from "zustand"
import blogService from "../services/blogs"

const replace = (blogs, updated) =>
  blogs.map(b => (b.id === updated.id ? updated : b))

const useBlogStore = create(set => ({
  blogs: [],
  actions: {
    initialize: async () => {
      const blogs = await blogService.getAll()
      set(() => ({ blogs }))
    },
    add: async blog => {
      const newBlog = await blogService.create(blog)
      set(state => ({ blogs: state.blogs.concat(newBlog) }))
      return newBlog
    },
    like: async blog => {
      const updated = await blogService.update(blog.id, {
        user: blog.user?.id,
        likes: blog.likes + 1,
        author: blog.author,
        title: blog.title,
        url: blog.url,
      })
      set(state => ({ blogs: replace(state.blogs, updated) }))
    },
    remove: async id => {
      await blogService.remove(id)
      set(state => ({ blogs: state.blogs.filter(b => b.id !== id) }))
    },
    addComment: async (id, comment) => {
      const updated = await blogService.addComment(id, comment)
      set(state => ({ blogs: replace(state.blogs, updated) }))
    },
  },
}))

export const useBlogs = () => {
  const blogs = useBlogStore(state => state.blogs)
  return blogs.toSorted((a, b) => b.likes - a.likes)
}

export const useBlogActions = () => useBlogStore(state => state.actions)
