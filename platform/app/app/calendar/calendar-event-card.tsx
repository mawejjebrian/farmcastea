'use client';

import { useActionState } from 'react';
import { deleteCalendarEventAction, setCalendarEventStatusAction, updateCalendarEventAction, type CalendarActionState } from './actions';

const initial: CalendarActionState = {};
type EventRow = { id: string; title: string; description: string | null; event_date: string; status: string; farm_name: string; crop_name: string | null };
export default function CalendarEventCard({ event }: { event: EventRow }) {
  const [editState, editAction, editing] = useActionState(updateCalendarEventAction, initial);
  const [statusState, statusAction, changing] = useActionState(setCalendarEventStatusAction, initial);
  const [deleteState, deleteAction, deleting] = useActionState(deleteCalendarEventAction, initial);
  return <article className={'calendar-event-card status-' + event.status}>
    <div className="calendar-event-head"><div><span className="calendar-event-farm">{event.farm_name}{event.crop_name ? ' · ' + event.crop_name : ''}</span><strong>{event.title}</strong></div><span className="calendar-event-status">{event.status}</span></div>
    {event.description && <p>{event.description}</p>}
    <div className="calendar-event-date">{new Date(event.event_date + 'T12:00:00.000Z').toLocaleDateString('en-UG', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
    {event.status === 'planned' && <div className="calendar-event-actions"><form action={statusAction}><input type="hidden" name="event_id" value={event.id}/><button name="status" value="completed" disabled={changing}>Mark complete</button><button name="status" value="skipped" disabled={changing}>Skip</button></form></div>}
    <details className="calendar-edit"><summary>Edit activity</summary>
      <form action={editAction} className="calendar-edit-form"><input type="hidden" name="event_id" value={event.id}/><label>Activity name<input name="title" defaultValue={event.title} required maxLength={140}/></label><label>Date<input name="event_date" type="date" defaultValue={event.event_date} required/></label><label>Notes<textarea name="description" defaultValue={event.description || ''} maxLength={1000} rows={2}/></label><button type="submit" disabled={editing}>{editing ? 'Saving…' : 'Save changes'}</button></form>
    </details>
    <form action={deleteAction} onSubmit={(event) => { if (!window.confirm('Delete this farm activity? This cannot be undone.')) event.preventDefault(); }} className="calendar-delete-form"><input type="hidden" name="event_id" value={event.id}/><button type="submit" disabled={deleting}>{deleting ? 'Deleting…' : 'Delete activity'}</button></form>
    {(editState.error || statusState.error || deleteState.error) && <p className="form-feedback error" role="alert">{editState.error || statusState.error || deleteState.error}</p>}
    {(editState.success || statusState.success || deleteState.success) && <p className="form-feedback success" role="status">{editState.success || statusState.success || deleteState.success}</p>}
  </article>;
}
