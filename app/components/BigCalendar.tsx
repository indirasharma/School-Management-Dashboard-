"use client";

import { Calendar, momentLocalizer, View, Views } from "react-big-calendar";
import moment from "moment";
import { calendarEvents } from "@/lib/data";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useState } from "react";

const localizer = momentLocalizer(moment);

const BigCalendar = () => {
  const [view, setView] = useState<View>(Views.WORK_WEEK);

  const handleOnChangeView = (selectedView: View) => {
    setView(selectedView);
  };

  return (
    <Calendar
      localizer={localizer}
      events={calendarEvents}
      startAccessor="start"
      endAccessor="end"
      views={["work_week", "day"]}
      view={view}
      style={{ height: "98%" }}
      onView={handleOnChangeView}
      // REPO FIX: Kyunki data 2024 ka hai, toh min aur max date ke instance mein year 2024 hona chahiye
      min={new Date(2024, 7, 12, 8, 0, 0)}
      max={new Date(2024, 7, 12, 17, 0, 0)}
      // REPO FIX: Calendar open hote hi direct 12 August 2024 par khule jahan data maujood hai
      defaultDate={new Date(2024, 7, 12)}
    />
  );
};

export default BigCalendar;