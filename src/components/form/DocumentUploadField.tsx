import { useCallback, useEffect, useMemo, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { compressImageFile } from '../../utils/imageCompress'
import type { DocumentUploadState } from '../../types/loan'

interface DocumentUploadFieldProps {
  value: DocumentUploadState[]
  onChange: (files: DocumentUploadState[]) => void
  error?: string
}

const ACCEPTED_TYPES = {
  'application/pdf': [],
  'image/jpeg': [],
  'image/png': [],
}

export const DocumentUploadField = ({ value, onChange, error }: DocumentUploadFieldProps) => {
  const [internalFiles, setInternalFiles] = useState<DocumentUploadState[]>(value)

  useEffect(() => {
    setInternalFiles(value)
  }, [value])

  const localFiles = useMemo(() => internalFiles, [internalFiles])

  const processFiles = useCallback(
    async (files: File[]) => {
      const nextItems = await Promise.all(
        files.map(async (file) => {
          const compressed = await compressImageFile(file)
          const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(compressed) : undefined
          return {
            id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`,
            name: compressed.name,
            fileType: compressed.type,
            size: compressed.size,
            previewUrl,
            status: 'ready' as const,
            progress: 100,
          }
        }),
      )
      const merged = [...localFiles, ...nextItems]
      setInternalFiles(merged)
      onChange(merged)
    },
    [localFiles, onChange],
  )

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      await processFiles(acceptedFiles)
    },
    [processFiles],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxFiles: 5,
    maxSize: 5 * 1024 * 1024,
  })

  const removeFile = useCallback(
    (id: string) => {
      const next = internalFiles.filter((item) => item.id !== id)
      setInternalFiles(next)
      onChange(next)
    },
    [internalFiles, onChange],
  )

  useEffect(() => {
    return () => {
      internalFiles.forEach((item) => item.previewUrl && URL.revokeObjectURL(item.previewUrl))
    }
  }, [internalFiles])

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center transition hover:border-slate-400 focus-within:border-sky-500"
        aria-label="Document upload dropzone"
      >
        <input {...getInputProps()} aria-describedby="upload-description" />
        <p className="text-sm font-medium text-slate-900">Drag & drop files here</p>
        <p id="upload-description" className="mt-2 text-xs text-slate-500">
          PDF or JPEG/PNG up to 5MB. Preview and retry support included.
        </p>
        <p className="mt-3 text-xs text-slate-500">{isDragActive ? 'Drop files now' : 'Browse or drop documents'}</p>
      </div>
      {error ? <p role="alert" className="text-xs text-rose-600">{error}</p> : null}
      <ul className="space-y-3">
        {localFiles.map((file) => (
          <li key={file.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{file.name}</p>
                <p className="text-xs text-slate-500">{file.fileType} · {(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button
                type="button"
                onClick={() => removeFile(file.id)}
                className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs text-slate-700 transition hover:bg-slate-100"
              >
                Remove
              </button>
            </div>
            {file.previewUrl ? (
              <img src={file.previewUrl} alt={file.name} className="mt-4 h-24 w-full rounded-2xl object-cover" />
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
