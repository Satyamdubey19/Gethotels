import React, { useState, useEffect, useRef } from "react";
import Calendar from "react-calendar";
import { format, addDays, isBefore } from "date-fns";
import "react-calendar/dist/Calendar.css";
import "../calendar.css";

const DatePickerRange = ({
  checkin,
  checkout,
  onCheckinChange = () => {},
  onCheckoutChange = () => {},
  onRangeChange = () => {},
  dateFormat = "yyyy-MM-dd",
  placeholder = "Select date range",
  disabled = false,
}) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateRange, setDateRange] = useState([
    checkin ? new Date(checkin) : new Date(),
    checkout ? new Date(checkout) : addDays(new Date(), 1),
  ]);

  const calendarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        setShowCalendar(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDateChange = (range) => {
    if (!range) return;

    if (Array.isArray(range)) {
      const [start, end] = range;
      setDateRange(range);

      if (start && end) {
        if (isBefore(end, start)) return;

        const checkinVal = format(start, dateFormat);
        const checkoutVal = format(end, dateFormat);

        onCheckinChange(checkinVal);
        onCheckoutChange(checkoutVal);

        onRangeChange({
          checkin: checkinVal,
          checkout: checkoutVal,
        });

        setShowCalendar(false);
      }
    } else {
      setDateRange([range, addDays(range, 1)]);
    }
  };

  const displayText =
    dateRange[0] && dateRange[1]
      ? `${format(dateRange[0], dateFormat)} → ${format(
          dateRange[1],
          dateFormat
        )}`
      : placeholder;

  return (
    <div
      className={`date-picker-group ${disabled ? "disabled" : ""}`}
      ref={calendarRef}
    >
      <input
        type="text"
        value={displayText}
        onFocus={() => !disabled && setShowCalendar(true)}
        readOnly
        placeholder={placeholder}
      />

      {showCalendar && (
        <div className="calendar-popover">
          <Calendar
            selectRange
            onChange={handleDateChange}
            value={dateRange}
            minDate={new Date()}
            next2Label={null}
            prev2Label={null}
            className="custom-calendar"
          />
        </div>
      )}
    </div>
  );
};

export default DatePickerRange;
