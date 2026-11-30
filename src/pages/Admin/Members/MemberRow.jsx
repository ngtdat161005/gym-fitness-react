import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import Collapse from '@mui/material/Collapse'
import IconButton from '@mui/material/IconButton'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import { getInitials } from '../../../utils/text.js'
import MemberDetails from './MemberDetails.jsx'
import PlanChip from './PlanChip.jsx'
import { displayDate } from './memberDates.js'

// One member = two table rows: the summary row and a hidden row that opens below it
function MemberRow({ member, open, onToggle, onAssigned }) {
  const detailsId = 'member-details-' + member.id

  function handleArrowClick(event) {
    event.stopPropagation()
    onToggle()
  }

  return (
    <>
      <TableRow hover onClick={onToggle} sx={{ cursor: 'pointer', bgcolor: open ? 'action.selected' : undefined }}>
        <TableCell component="th" scope="row">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar
              sx={{ width: 30, height: 30, fontSize: 12, bgcolor: 'primary.main', color: 'primary.contrastText' }}
            >
              {getInitials(member.name)}
            </Avatar>
            {member.name}
          </Box>
        </TableCell>
        <TableCell>{member.email}</TableCell>
        <TableCell sx={{ whiteSpace: 'nowrap' }}>{member.phone || '—'}</TableCell>
        <TableCell><PlanChip membership={member.membership} /></TableCell>
        <TableCell sx={{ whiteSpace: 'nowrap' }}>{displayDate(member.membership?.endDate)}</TableCell>
        <TableCell>
          <IconButton
            size="small"
            aria-label={(open ? 'Close ' : 'Open ') + member.name + ' profile'}
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={handleArrowClick}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={6} sx={{ p: 0, borderBottom: open ? undefined : 0 }}>
          <Collapse in={open} timeout="auto" unmountOnExit id={detailsId}>
            <MemberDetails memberId={member.id} onAssigned={onAssigned} />
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  )
}

export default MemberRow
