import type { ReactNode, Ref } from 'react'
import type { OperationDraft, OperationField } from '../../domain/operation'
import {
  contractNumberField,
  operationFieldGroups,
} from './operation-field-definitions'
import type { OperationFieldDefinition } from './operation-field-definitions'

interface OperationFormProps {
  formRef: Ref<HTMLFormElement>
  operation: OperationDraft
  onChange: <K extends OperationField>(
    field: K,
    value: OperationDraft[K],
  ) => void
}

export function OperationForm({
  formRef,
  operation,
  onChange,
}: OperationFormProps) {
  return (
    <form
      className="operation-form"
      onSubmit={(event) => event.preventDefault()}
      ref={formRef}
    >
      <Field
        definition={contractNumberField}
        value={operation.contractNumber}
        onChange={(value) => onChange('contractNumber', value)}
      />

      <FieldGroup title="Dados do cliente">
        {operationFieldGroups.client.map((definition) => (
          <Field
            definition={definition}
            key={definition.field}
            value={operation[definition.field]}
            onChange={(value) => onChange(definition.field, value)}
          />
        ))}
      </FieldGroup>

      <FieldGroup title="Características do plano contratado">
        {operationFieldGroups.plan.map((definition) => (
          <Field
            definition={definition}
            key={definition.field}
            value={operation[definition.field]}
            onChange={(value) => onChange(definition.field, value)}
          />
        ))}
      </FieldGroup>

      <FieldGroup title="Resumo da operação">
        {operationFieldGroups.summary.map((definition) => (
          <Field
            definition={definition}
            key={definition.field}
            value={operation[definition.field]}
            onChange={(value) => onChange(definition.field, value)}
          />
        ))}
      </FieldGroup>

      <FieldGroup title="Condições da operação">
        {operationFieldGroups.conditions.map((definition) => (
          <Field
            definition={definition}
            key={definition.field}
            value={operation[definition.field]}
            onChange={(value) => onChange(definition.field, value)}
          />
        ))}
      </FieldGroup>

      <FieldGroup title="Datas e horários">
        {operationFieldGroups.dates.map((definition) => (
          <Field
            definition={definition}
            key={definition.field}
            value={operation[definition.field]}
            onChange={(value) => onChange(definition.field, value)}
          />
        ))}
      </FieldGroup>
    </form>
  )
}

interface FieldGroupProps {
  title: string
  children: ReactNode
}

function FieldGroup({ title, children }: FieldGroupProps) {
  return (
    <fieldset className="form-group">
      <legend>{title}</legend>
      <div className="form-group-fields">{children}</div>
    </fieldset>
  )
}

interface FieldProps {
  definition: OperationFieldDefinition
  value: string
  onChange: (value: string) => void
}

function Field({ definition, value, onChange }: FieldProps) {
  const {
    field,
    label,
    placeholder,
    type = 'text',
    autoComplete,
    inputMode,
    step,
    min,
    max,
    pattern,
    digitsOnly = false,
    wide = false,
  } = definition

  return (
    <div className={`field ${wide ? 'field-wide' : ''}`}>
      <label htmlFor={field}>{label}</label>
      <input
        autoComplete={autoComplete}
        id={field}
        inputMode={inputMode}
        max={max}
        min={min}
        name={field}
        onChange={(event) => {
          const nextValue = event.target.value
          onChange(digitsOnly ? nextValue.replace(/\D/g, '') : nextValue)
        }}
        pattern={pattern}
        placeholder={placeholder}
        step={step}
        type={type}
        value={value}
      />
    </div>
  )
}
