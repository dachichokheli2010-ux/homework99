import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function FormField({ id, label, error, hint, ...inputProps }) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-[13px] font-semibold">{label}</Label>
      <Input
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className="h-11 rounded-xl bg-card px-3.5 text-[15px] shadow-none"
        {...inputProps}
      />
      {error ? (
        <p id={`${id}-error`} className="text-[13px] font-medium text-destructive">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[13px] text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  )
}
