import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { deletePost, updatePost } from '@/api/posts'
import { UserAvatar } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { fullDate, timeAgo } from '@/lib/format'
import { cn } from '@/lib/utils'

function EditPostForm({ post, onSaved, onCancel }) {
  const [form, setForm] = useState({ title: post.title, desc: post.desc })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrors({})
    try {
      onSaved(await updatePost(post._id, form))
      toast.success('Post updated')
    } catch (err) {
      const { message, fieldErrors } = parseApiError(err)
      setErrors(fieldErrors)
      if (!Object.keys(fieldErrors).length) toast.error(message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 grid gap-2" aria-label="Edit post">
      <input
        name="title"
        value={form.title}
        onChange={onChange}
        maxLength={100}
        autoFocus
        aria-label="Post title"
        aria-invalid={Boolean(errors.title)}
        className="w-full rounded-xl border bg-background px-3 py-2 font-heading text-xl font-extrabold tracking-[-0.02em] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      {errors.title && <p className="text-[13px] font-medium text-destructive">{errors.title}</p>}
      <textarea
        name="desc"
        value={form.desc}
        onChange={onChange}
        maxLength={1000}
        rows={3}
        aria-label="Post text"
        aria-invalid={Boolean(errors.desc)}
        className="field-sizing-content max-h-72 min-h-20 w-full resize-none rounded-xl border bg-background px-3 py-2 text-[15px] leading-relaxed outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      {errors.desc && <p className="text-[13px] font-medium text-destructive">{errors.desc}</p>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onCancel} className="h-9 rounded-full px-4">
          Cancel
        </Button>
        <Button type="submit" disabled={saving} className="h-9 rounded-full px-5 font-semibold">
          {saving ? 'Saving…' : 'Save'}
        </Button>
      </div>
    </form>
  )
}

export function PostCard({ post, currentUserId, isNew = false, onUpdated, onDeleted }) {
  const [editing, setEditing] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const authorName = post.author?.fullName ?? 'Unknown'
  const isMine = post.author?._id === currentUserId
  const edited = post.updatedAt && post.updatedAt !== post.createdAt

  const onDelete = async () => {
    setDeleting(true)
    try {
      await deletePost(post._id)
      onDeleted(post._id)
      toast.success('Post deleted')
    } catch (err) {
      toast.error(parseApiError(err).message)
      setDeleting(false)
      setConfirming(false)
    }
  }

  return (
    <article
      className={cn(
        'overflow-hidden rounded-2xl border bg-card shadow-sheet',
        isMine && 'border-primary/25',
        isNew && 'animate-rise-in'
      )}
      aria-labelledby={`post-${post._id}-title`}
    >
      <div className="p-4 sm:p-5">
        <header className="flex items-center gap-3">
          <UserAvatar name={authorName} size="lg" seed={post.author?._id} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold">
              {authorName}
              {isMine && <span className="ml-1.5 font-normal text-muted-foreground">· you</span>}
            </p>
            <time dateTime={post.createdAt} title={fullDate(post.createdAt)} className="text-[13px] text-muted-foreground">
              {timeAgo(post.createdAt)}
              {edited && ' · edited'}
            </time>
          </div>

          {isMine && !editing && !confirming && (
            <div className="flex shrink-0 gap-1">
              <Button variant="ghost" size="icon" aria-label="Edit post" onClick={() => setEditing(true)} className="rounded-full text-muted-foreground">
                <Pencil />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Delete post" onClick={() => setConfirming(true)} className="rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                <Trash2 />
              </Button>
            </div>
          )}
        </header>

        {editing ? (
          <EditPostForm
            post={post}
            onCancel={() => setEditing(false)}
            onSaved={(updated) => {
              onUpdated(updated)
              setEditing(false)
            }}
          />
        ) : (
          <>
            <h3 id={`post-${post._id}-title`} className="mt-4 text-[1.375rem] leading-tight font-extrabold tracking-[-0.02em] break-words sm:text-2xl">
              {post.title}
            </h3>
            <p className="mt-1.5 max-w-[65ch] text-[15px] leading-relaxed break-words whitespace-pre-wrap text-foreground/80">
              {post.desc}
            </p>
          </>
        )}

        {confirming && (
          <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-destructive/8 px-4 py-3">
            <p className="text-sm font-semibold">Delete this post? This can't be undone.</p>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => setConfirming(false)} disabled={deleting} className="h-9 rounded-full px-4">
                Cancel
              </Button>
              <Button variant="destructive" onClick={onDelete} disabled={deleting} className="h-9 rounded-full px-4 font-semibold">
                {deleting ? 'Deleting…' : 'Delete'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
