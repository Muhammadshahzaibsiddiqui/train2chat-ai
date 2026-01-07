// MUI Imports
import Typography from '@mui/material/Typography'
import Card from '@mui/material/Card'

// Styles Imports
import tableStyles from '@core/styles/table.module.css'

type Column<T> = {
  key: keyof T;
  header: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
};

type TableProps<T> = {
  columns: Column<T>[];
  data: T[];
};

export default function Table<T extends { id: string | number }>({
  columns,
  data,
}: TableProps<T>) {
  return (
    <Card>
      <div className='overflow-x-auto'>
        <table className={tableStyles.table}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={String(col.key)}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index}>
                {columns.map((col) => (
                  <td key={String(col.key)} className='!plb-1'>
                    {
                      col.render ? col.render(row[col.key], row) : <Typography color='text.primary' className='font-medium'>{String(row[col.key])}</Typography>
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
