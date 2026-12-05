'use client';

import { useSyncExternalStore } from 'react';

/*
  The time in Belgrade to the minute, with its zone (CET or CEST), read again every 15 seconds.
  The server has no reader's clock to go by, so it leaves a placeholder.
*/

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Belgrade',
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'short',
});

const read = () => format.format(new Date());

const subscribe = (tick: () => void) => {
  const id = window.setInterval(tick, 15000);
  return () => window.clearInterval(id);
};

const LocalTime = () => {
  const time = useSyncExternalStore(subscribe, read, () => '');
  return <time>{time || '--:-- CET'}</time>;
};

export default LocalTime;
