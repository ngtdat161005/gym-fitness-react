import { useContext, useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'
import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import IconButton from '@mui/material/IconButton'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import DataContext from '../../../context/DataContext.js'
import useMemberRequest from '../../../hooks/useMemberRequest.js'
import { getInitials } from '../../../utils/text.js'
import TrainerDialog from './TrainerDialog.jsx'
import DeleteDialog from '../DeleteDialog.jsx'

const BLOCKED_MESSAGE = 'This trainer is assigned to sessions, so they cannot be deleted. ' +
  'Give those sessions to another trainer first.'

const columns = ['Photo', 'Name', 'Specialty', 'Biography', 'Actions']

function AdminTrainers() {
  const list = useMemberRequest('admin/trainers.php')
  const { reload } = useContext(DataContext)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const trainers = list.data || []

  // After add, edit or delete: reload this table and the trainer list used by the rest of the site
  function handleChanged() {
    setEditing(null)
    setDeleting(null)
    list.reload()
    reload()
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 3 }}>
        <Typography component="h1" variant="h4" sx={{ fontWeight: 'bold' }}>Trainers</Typography>
        <Button variant="contained" onClick={() => setEditing({})}>Add trainer</Button>
      </Box>

      <DataStatus loading={list.loading} error={list.error} onRetry={list.reload}
        empty={Boolean(list.data) && trainers.length === 0} emptyMessage="No trainers found." />

      <TableContainer>
        <Table aria-label="Trainers" sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              {columns.map((label) => <TableCell key={label}>{label}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {trainers.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <Avatar src={item.image ? import.meta.env.BASE_URL + item.image : undefined} alt={item.name}>
                    {getInitials(item.name)}
                  </Avatar>
                </TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.specialty}</TableCell>
                <TableCell title={item.biography}
                  sx={{ maxWidth: 350, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.biography}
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
        <TrainerDialog item={editing.id ? editing : null} onClose={() => setEditing(null)} onSaved={handleChanged} />
      )}
      {deleting && (
        <DeleteDialog
          item={deleting}
          endpoint="admin/trainer-delete.php"
          blockedMessage={BLOCKED_MESSAGE}
          onClose={() => setDeleting(null)}
          onDeleted={handleChanged}
        />
      )}
    </Box>
  )
}

export default AdminTrainers
