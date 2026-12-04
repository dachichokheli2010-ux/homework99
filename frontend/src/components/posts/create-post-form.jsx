import { useState } from 'react'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { createPost } from '@/api/posts'
import { UserAvatar } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'
import { firstName } from '@/lib/format'
import { cn } from '@/lib/utils'

const DESC_MAX = 1000

export function CreatePostForm({ onCreated, titleRef }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ title: '', desc: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const canPost = form.title.trim() && form.desc.trim() && !submitting

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!canPost) return
    setSubmitting(true)
    setErrors({})
    try {
      const post = await createPost(form)
      onCreated(post)
      setForm({ title: '', desc: '' })
      toast.success('Posted to the feed')
    } catch (err) {
      const { message, fieldErrors } = parseApiError(err)
      setErrors(fieldErrors)
      if (!Object.keys(fieldErrors).length) toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Create a post"
      className="rounded-2xl border bg-card shadow-sheet transition-shadow focus-within:shadow-lift"
    >
      <div className="flex gap-3 p-4 pb-2 sm:p-5 sm:pb-2">
        <UserAvatar name={user?.fullName} seed={user?._id} size="lg" className="hidden sm:flex" />
        <div className="grid min-w-0 flex-1 gap-1">
          <input
            ref={titleRef}
            name="title"
            value={form.title}
            onChange={onChange}
            maxLength={100}
            placeholder={`What's on your mind, ${firstName(user?.fullName ?? '')}?`}
            aria-label="Post title"
            aria-invalid={Boolean(errors.title)}
            className="w-full bg-transparent py-1 font-heading text-[1.5rem] leading-tight font-extrabold tracking-[-0.02em] outline-none placeholder:text-muted-foreground focus-visible:outline-none sm:text-[1.75rem]"
          />
          {errors.title && <p className="text-[13px] font-medium text-destructive">{errors.title}</p>}
          <textarea
            name="desc"
            value={form.desc}
            onChange={onChange}
            maxLength={DESC_MAX}
            rows={2}
            placeholder="Add some details…"
            aria-label="Post text"
            aria-invalid={Boolean(errors.desc)}
            className="field-sizing-content max-h-72 min-h-14 w-full resize-none bg-transparent py-1 text-[15px] leading-relaxed outline-none placeholder:text-muted-foreground focus-visible:outline-none"
          />
          {errors.desc && <p className="text-[13px] font-medium text-destructive">{errors.desc}</p>}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t px-4 py-3 sm:px-5">
        <span
          className={cn(
            'text-xs tabular-nums text-muted-foreground transition-opacity',
            form.desc.length === 0 && 'opacity-0',
            form.desc.length > DESC_MAX * 0.9 && 'text-destructive'
          )}
        >
          {form.desc.length}/{DESC_MAX}
        </span>
        <Button type="submit" disabled={!canPost} className="h-9 rounded-full px-5 font-semibold disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-100">
          {submitting ? 'Posting…' : 'Post'}
        </Button>
      </div>
    </form>
  )
}
