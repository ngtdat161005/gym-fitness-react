import { useContext, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import DataContext from '../../../context/DataContext.js'
import useMemberRequest from '../../../hooks/useMemberRequest.js'
import ClassDialog from './ClassDialog.jsx'
import DeleteDialog from '../DeleteDialog.jsx'

const BLOCKED_MESSAGE = 'This class has sessions on the schedule, so it cannot be deleted. ' +
  'You can still edit its name and description.'

function ClassList() {
  const list = useMemberRequest('admin/classes.php')
  const { reload } = useContext(DataContext)
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const keyword = search.trim().toLowerCase()
  const rows = (list.data || []).filter((item) => item.name.toLowerCase().includes(keyword))

  // After add, edit or delete: reload this table and the class list used by the rest of the site
  function handleChanged() {
    setEditing(null)
    setDeleting(null)
    list.reload()
    reload()
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
        <TextField label="Search classes" size="small" value={search}
          onChange={(event) => setSearch(event.target.value)} sx={{ flex: 1, minWidth: 180 }} />
        <Button variant="contained" onClick={() => setEditing({})}>Add class</Button>
      </Box>

      <DataStatus loading={list.loading} error={list.error} onRetry={list.reload}
        empty={Boolean(list.data) && rows.length === 0} emptyMessage="No classes found." />

      <TableContainer>
        <Table aria-label="Class list" sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell>Class</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell><Chip size="small" label={item.category} /></TableCell>
                <TableCell title={item.description}
                  sx={{ maxWidth: 350, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.description}
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <IconButton aria-label={'Edit ' + item.name} onClick={() => setEditing(item)}>
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton color="error" aria-label={'Delete ' + item.name} onClick={() => setDeleting(item)}>
                    <DeleteOutlineIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {editing && (
        <ClassDialog item={editing.id ? editing : null} onClose={() => setEditing(null)} onSaved={handleChanged} />
      )}
      {deleting && (
        <DeleteDialog
          item={deleting}
          endpoint="admin/class-delete.php"
          blockedMessage={BLOCKED_MESSAGE}
          onClose={() => setDeleting(null)}
          onDeleted={handleChanged}
        />
      )}
    </Box>
  )
}

export default ClassList
