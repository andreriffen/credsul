import type { ReactNode } from 'react'

export interface DataCell {
  label: string
  value: string
}

interface TwoColumnTableProps {
  rows: ReadonlyArray<readonly [DataCell, DataCell]>
  ariaLabel: string
}

export function TwoColumnTable({ rows, ariaLabel }: TwoColumnTableProps) {
  return (
    <table className="contract-table two-column-table" aria-label={ariaLabel}>
      <colgroup>
        <col style={{ width: '50%' }} />
        <col style={{ width: '50%' }} />
      </colgroup>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={`${ariaLabel}-${rowIndex}`}>
            {row.map((cell) => (
              <TableCell key={cell.label} cell={cell} />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

interface GridTableProps {
  rows: ReadonlyArray<readonly [DataCell, DataCell, DataCell, DataCell, DataCell]>
  ariaLabel: string
}

export function FiveColumnTable({ rows, ariaLabel }: GridTableProps) {
  return (
    <table className="contract-table five-column-table" aria-label={ariaLabel}>
      <colgroup>
        {rows[0]?.map((cell) => (
          <col key={cell.label} style={{ width: '20%' }} />
        ))}
      </colgroup>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={`${ariaLabel}-${rowIndex}`}>
            {row.map((cell) => (
              <TableCell key={cell.label} cell={cell} />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export interface FullWidthRow {
  label: string
  content: ReactNode
}

interface FullWidthTableProps {
  rows: ReadonlyArray<FullWidthRow>
  ariaLabel: string
}

export function FullWidthTable({ rows, ariaLabel }: FullWidthTableProps) {
  return (
    <table className="contract-table full-width-table" aria-label={ariaLabel}>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <td>
              <strong>{row.label}: </strong>
              {row.content}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

interface TableCellProps {
  cell: DataCell
}

function TableCell({ cell }: TableCellProps) {
  return (
    <td>
      <strong>{cell.label}</strong>
      <div>{cell.value.trim() || '—'}</div>
    </td>
  )
}
