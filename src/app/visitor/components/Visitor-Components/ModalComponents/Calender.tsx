"use client";

import { useState, useEffect } from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  isSameMonth,
  subWeeks,
} from "date-fns";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import strings from "../../../../stringFiles/dashboard/visitor.json";

interface CustomCalendarProps {
  onCancel: () => void;
  onApply: (range: { startDate: Date; endDate: Date }) => void;
}

const Calendar: React.FC<CustomCalendarProps> = ({ onCancel, onApply }) => {
  const today = new Date();
  const [range, setRange] = useState<DateRange>({
    from: today,
    to: today,
  });

  const [month1, setMonth1] = useState<Date>(subMonths(today, 1));
  const [month2, setMonth2] = useState<Date>(today);
  const [selectedPreset, setSelectedPreset] = useState<string>("");
  const isCurrentMonth1 = isSameMonth(month1, today);
  const isCurrentMonth2 = isSameMonth(month2, today);

  const weekOptions: { weekStartsOn: 0 | 1 | 2 | 3 | 4 | 5 | 6 } = { weekStartsOn: 1 };

  useEffect(() => {
    handlePreset(strings.today_label);
  }, []);

  const handleSelect = (selected: DateRange | undefined) => {
    if (!selected) return;
    if (selected.to && selected.to > today) {
      selected.to = today;
    }
    setRange(selected);
    setSelectedPreset("");
  };

  const handlePreset = (preset: string) => {
    let from: Date;
    let to: Date;

    switch (preset) {
      case strings.today_label:
        from = to = today;
        break;
      case strings.this_week_label:
        from = startOfWeek(today, weekOptions);
        to = today;
        break;
      case strings.last_week_label:
        const lastWeek = subWeeks(today, 1);
        from = startOfWeek(lastWeek, weekOptions);
        to = endOfWeek(lastWeek, weekOptions);
        break;
      case strings.this_month_label:
        from = startOfMonth(today);
        to = today;
        break;
      default:
        return;
    }

    setRange({ from, to });
    setSelectedPreset(preset);
  };

  const handleMonthChange1 = (newMonth: Date) => setMonth1(newMonth);
  const handleMonthChange2 = (newMonth: Date) => setMonth2(newMonth);

  const formatDateRange = () => {
    if (!range.from && !range.to) return "Select range";
    if (range.from && !range.to) return `${format(range.from, "dd MMM yyyy")} - End`;
    if (!range.from && range.to) return `Start - ${format(range.to, "dd MMM yyyy")}`;
    return `${format(range.from!, "dd MMM yyyy")} - ${format(range.to!, "dd MMM yyyy")}`;
  };

  return (
    <div className="flex flex-col w-[345px] md:w-[770px] h-[455px] bg-white shadow-lg rounded-lg border font-inter">
      <div className="flex-1 py-4 px-3 flex flex-col items-center justify-start">
        <h2 className="text-[20px] font-medium flex justify-center mb-8">
          {formatDateRange()}
        </h2>
        <div className="flex w-full justify-start">

          <div className="w-[23%] pl-6  md:block hidden">
            <div className="text-[16px] font-medium mb-6 flex items-center">
              <img
                src="/calenderIcon.svg"
                alt="icon"
                className="w-[15px] h-[15px] mr-[8px] text-[16px]"
              />
              <span>{strings.select_date_label}</span>
            </div>
            {[strings.today_label, strings.this_week_label, strings.last_week_label, strings.this_month_label].map((preset) => (
              <button
                key={preset}
                onClick={() => handlePreset(preset)}
                className={`w-full text-left pl-3 py-2 rounded-md mb-2 text-[14px] transition ${selectedPreset === preset
                  ? "bg-[#285D76] text-white"
                  : "text-black hover:bg-[#285D7626]"
                  }`}
              >
                {preset}
              </button>
            ))}
          </div>



          <div className="flex w-full mx-7 justify-between">

            <div className="md:block hidden">
              <div className="flex justify-between mb-4 px-2">
                <button
                  onClick={() => handleMonthChange1(subMonths(month1, 1))}
                  className="text-sm text-gray-600 hover:text-black"
                >
                  <img src="/leftMonthArrow.svg" alt="left arrow" className="w-[5px] h-[9px]" />
                </button>
                <span className="text-sm font-medium">{format(month1, "MMMM yyyy")}</span>
                <button
                  onClick={() => handleMonthChange1(addMonths(month1, 1))}
                  className={`text-sm text-gray-600 hover:text-black ${isCurrentMonth1 ? "pointer-events-none opacity-50" : ""
                    }`
                  }
                >
                  <img src="/rightMonthArrow.svg" alt="left arrow" className="w-[5px] h-[9px]" />
                </button>
              </div>
              <DayPicker
                month={month1}
                disabled={{ after: new Date() }}
                modifiersClassNames={{
                  disabled: 'pointer-events-none opacity-50',
                }}
                selected={range}
                onSelect={handleSelect}
                mode="range"
                weekStartsOn={1}
              />
            </div>

            <div className="">
              <div className="flex justify-between mb-4 px-2">
                <button
                  onClick={() => handleMonthChange2(subMonths(month2, 1))}
                  className="text-sm text-gray-600 hover:text-black"
                >
                  <img src="/leftMonthArrow.svg" alt="left arrow" className="w-[5px] h-[9px]" />
                </button>
                <span className="text-sm font-medium">{format(month2, "MMMM yyyy")}</span>
                <button
                  onClick={() => handleMonthChange2(addMonths(month2, 1))}
                  className={`text-sm text-gray-600 hover:text-black ${isCurrentMonth2 ? "pointer-events-none opacity-50" : ""
                    }`
                  }
                >
                  <img src="/rightMonthArrow.svg" alt="left arrow" className="w-[5px] h-[9px]" />

                </button>
              </div>
              <DayPicker
                month={month2}
                disabled={{ after: new Date() }}
                modifiersClassNames={{
                  disabled: 'pointer-events-none opacity-50',
                }}
                selected={range}
                onSelect={handleSelect}
                mode="range"
                weekStartsOn={1}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end items-center border-t border-gray-300 gap-3 py-3 pr-7">
        <button
          onClick={onCancel}
          className="px-5 py-2 text-[14px] border border-[#CBD5E1] rounded-md hover:bg-gray-100"
        >
          {strings.cancel_button}
        </button>
        <button
          onClick={() =>
            onApply({
              startDate: range.from ?? today,
              endDate: range.to ?? today,
            })
          }
          className="px-6 py-2 text-[14px] bg-[#285D76] text-white rounded-md hover:bg-[#1F4A5C]"
        >
          {strings.apply_btn}
        </button>
      </div>
    </div>
  );
};

export default Calendar;