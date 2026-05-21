interface FormSectionProps {
  title?: string
  description?: string
  children?: React.ReactNode
}

export const FormSection = ({ title, description, children }: FormSectionProps) => {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_32px_120px_-90px_rgba(148,163,184,0.25)]">
      {title ? (
        <div className="border-b border-slate-200 px-6 py-5 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h2>
          {description ? <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p> : null}
        </div>
      ) : null}
      <div className="px-6 py-6 sm:px-8 sm:py-8">{children}</div>
    </section>
  )
}

export default FormSection
