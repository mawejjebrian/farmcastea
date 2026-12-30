'use client';

import { useMemo, useState } from 'react';
import { useActionState } from 'react';
import { createCalendarEventAction, type CalendarActionState } from './actions';
import CalendarEventCard from './calendar-event-card';
import { useWorkspaceLanguage } from '../workspace-language';

type Farm = { id: string; farm_name: string | null };
type Crop = { id: string; farm_id: string; crop_name: string };
type EventRow = { id: string; farm_id: string; crop_id: string | null; title: string; description: string | null; event_date: string; status: string; farm_name: string; crop_name: string | null };
const initial: CalendarActionState = {};
const iso = (date: Date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

export default function CalendarBoard({ farms, crops, events, today }: { farms: Farm[]; crops: Crop[]; events: EventRow[]; today: string }) {
  const { language } = useWorkspaceLanguage();
  const locale = language === 'lg' ? 'lg-UG' : language === 'sw' ? 'sw-UG' : 'en-UG';
  const [month, setMonth] = useState(() => new Date(today + 'T12:00:00'));
  const [selectedDate, setSelectedDate] = useState(today);
  const [farmId, setFarmId] = useState(farms[0]?.id || '');
  const [cropId, setCropId] = useState('');
  const [state, action, pending] = useActionState(createCalendarEventAction, initial);
  const monthLabel = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(month);
  const days = useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(month.getFullYear(), month.getMonth(), 1 - offset + index);
      return { date: iso(day), day: day.getDate(), current: day.getMonth() === month.getMonth() };
    });
  }, [month]);
  const eventCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const event of events) map.set(event.event_date, (map.get(event.event_date) || 0) + 1);
    return map;
  }, [events]);
  const selectedEvents = events.filter((event) => event.event_date === selectedDate);
  const farmCrops = crops.filter((crop) => crop.farm_id === farmId);
  const upcoming = events.filter((event) => event.status === 'planned' && event.event_date >= today).slice(0, 12);

  function shiftMonth(direction: number) { setMonth((current) => new Date(current.getFullYear(), current.getMonth() + direction, 1)); }
  return <div className="calendar-workspace">
    <section className="calendar-main-panel">
      <div className="calendar-month-toolbar"><button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month">‹</button><div><span className="eyebrow dark">YOUR FARM PLAN</span><h2>{monthLabel}</h2></div><button type="button" onClick={() => shiftMonth(1)} aria-label="Next month">›</button></div>
      <div className="calendar-weekdays">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <span key={day}>{day}</span>)}</div>
      <div className="calendar-month-grid">{days.map((day) => {
        const count = eventCounts.get(day.date) || 0;
        return <button type="button" key={day.date} className={'calendar-date-cell' + (!day.current ? ' outside' : '') + (day.date === today ? ' today' : '') + (day.date === selectedDate ? ' selected' : '') + (count ? ' has-events' : '')} onClick={() => setSelectedDate(day.date)} aria-label={day.date + (count ? ', ' + count + ' activities' : '')} aria-pressed={day.date === selectedDate}><span>{day.day}</span>{count > 0 && <i>{count}</i>}</button>;
      })}</div>
      <div className="calendar-legend"><span><i className="legend-today"/>Today</span><span><i className="legend-event"/>Activity scheduled</span><span>Choose a date to view or add activities</span></div>
      <div className="selected-day-panel"><div className="selected-day-heading"><div><span className="eyebrow dark">SELECTED DAY</span><h3>{new Date(selectedDate + 'T12:00:00').toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })}</h3></div><span>{selectedEvents.length} activities</span></div>
        {selectedEvents.length ? <div className="calendar-event-list">{selectedEvents.map((event) => <CalendarEventCard key={event.id} event={event}/>)}</div> : <div className="calendar-no-events"><span>◌</span><strong>No activities on this date</strong><p>Use the planner to add a crop-care reminder.</p></div>}
      </div>
    </section>
    <aside className="calendar-side-panel">
      <div className="calendar-form-panel"><span className="eyebrow dark">PLAN YOUR FIELD WORK</span><h2>Add an activity</h2><p>Set a reminder for an important task on one of your farms.</p>
        {!farms.length ? <div className="calendar-no-farms"><strong>Register a farm first.</strong><a href="/app/farms">Open My Farms →</a></div> :
        <form action={action} className="calendar-create-form">
          <label>Farm<select name="farm_id" value={farmId} onChange={(event) => { setFarmId(event.target.value); setCropId(''); }} required>{farms.map((farm) => <option key={farm.id} value={farm.id}>{farm.farm_name || 'Unnamed farm'}</option>)}</select></label>
          <label>Crop (optional)<select name="crop_id" value={cropId} onChange={(event) => setCropId(event.target.value)}><option value="">General farm activity</option>{farmCrops.map((crop) => <option key={crop.id} value={crop.id}>{crop.crop_name}</option>)}</select></label>
          <label>Activity type<select name="category" defaultValue="Crop inspection"><option>Planting</option><option>Irrigation</option><option>Fertiliser application</option><option>Pest and disease monitoring</option><option>Weeding</option><option>Crop inspection</option><option>Harvest planning</option><option>Other</option></select></label>
          <label>Activity name<input name="title" required maxLength={110} placeholder="e.g. Check soil moisture" /></label>
          <label>Date<input name="event_date" type="date" required value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} /></label>
          <label>Notes (optional)<textarea name="description" rows={3} maxLength={1000} placeholder="Add details to help you remember…" /></label>
          {state.error && <p className="form-feedback error" role="alert">{state.error}</p>}{state.success && <p className="form-feedback success" role="status">{state.success}</p>}
          <button type="submit" disabled={pending}>{pending ? 'Saving activity…' : 'Add to my calendar'} <span>→</span></button>
        </form>}
      </div>
      <div className="calendar-upcoming-panel"><span className="eyebrow dark">COMING UP</span><h3>Next activities</h3>{upcoming.length ? upcoming.map((event) => <button type="button" key={event.id} onClick={() => { setSelectedDate(event.event_date); setMonth(new Date(event.event_date + 'T12:00:00')); }}><span>{new Date(event.event_date + 'T12:00:00').toLocaleDateString('en-UG', { day: 'numeric', month: 'short' })}</span><strong>{event.title}</strong></button>) : <p>No upcoming activities have been scheduled.</p>}</div>
    </aside>
  </div>;
}
