import { useEffect, useRef, useState } from 'react'
import SignatureCanvas from 'react-signature-canvas'

interface SignatureCanvasFieldProps {
  value?: string
  onChange: (value: string) => void
}

export const SignatureCanvasField = ({ value, onChange }: SignatureCanvasFieldProps) => {
  const sigRef = useRef<SignatureCanvas | null>(null)
  const [touched, setTouched] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    return () => {
      sigRef.current?.clear()
    }
  }, [])

  const handleClear = () => {
    sigRef.current?.clear()
    onChange('')
    setError('')
  }

  const handleSave = () => {
    if (!sigRef.current) return
    if (sigRef.current.isEmpty()) {
      setError('Please draw your signature before capturing it.')
      return
    }

    const trimmedCanvas = sigRef.current.getTrimmedCanvas()
    onChange(trimmedCanvas.toDataURL('image/png'))
    setTouched(true)
    setError('')
  }

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-slate-300 bg-white p-4">
        <SignatureCanvas
          ref={sigRef}
          penColor="#134e8c"
          canvasProps={{ className: 'h-56 w-full rounded-3xl border border-slate-200', width: 900, height: 240 }}
          onEnd={() => setTouched(true)}
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-2xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
        >
          Capture signature
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50"
        >
          Clear
        </button>
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      {value ? (
        <img src={value} alt="Captured signature" className="h-28 w-full rounded-3xl border border-slate-200 object-contain" />
      ) : (
        touched && <p className="text-sm text-rose-600">Please sign in the canvas above to capture your e-signature.</p>
      )}
    </div>
  )
}
