import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { DocumentUploadField } from '../components/form/DocumentUploadField'
import { SignatureCanvasField } from '../components/form/SignatureCanvasField'
import { FieldWrapper } from '../components/form/FieldWrapper'
import type { LoanApplicationFormValues } from '../validation/schemas'

export default function DocumentsStep() {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<LoanApplicationFormValues>()

  const documents = watch('documents.documents')
  const signature = watch('documents.applicationSignature')

  useEffect(() => {
    return () => {
      documents.forEach((document) => {
        if (document.previewUrl) URL.revokeObjectURL(document.previewUrl)
      })
    }
  }, [documents])

  return (
    <div className="space-y-10">
      <div>
        <FieldWrapper label="Upload documents" htmlFor="document-upload" error={errors.documents?.documents?.message?.toString()}>
          <DocumentUploadField
            value={documents}
            onChange={(next) => setValue('documents.documents', next, { shouldValidate: true })}
          />
        </FieldWrapper>
      </div>

      <div>
        <FieldWrapper label="E-signature" htmlFor="application-signature" error={errors.documents?.applicationSignature?.message?.toString()}>
          <SignatureCanvasField value={signature} onChange={(next) => setValue('documents.applicationSignature', next, { shouldValidate: true })} />
        </FieldWrapper>
      </div>
    </div>
  )
}
