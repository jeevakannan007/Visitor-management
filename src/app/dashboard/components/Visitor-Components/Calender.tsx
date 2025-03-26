"use client";

import { useState } from "react";
import { DateRange, RangeKeyDict } from "react-date-range";
import { format, subDays, addDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from "date-fns";


interface CustomCalendarProps {
    onRangeSelect: (range: { startDate: Date; endDate: Date }) => void;
  }
  
  const Calendar: React.FC<CustomCalendarProps> = ({ onRangeSelect }) => {
  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: addDays(new Date(), 7),
      key: "selection",
    },
  ]);

  const [selectedPreset, setSelectedPreset] = useState<string>("");

  // Handle date range changes
  const handleSelect = (preset: string) => {
    let startDate: Date;
    let endDate: Date;

    switch (preset) {
      case "Today":
        startDate = new Date();
        endDate = new Date();
        break;
      case "This Week":
        startDate = startOfWeek(new Date());
        endDate = endOfWeek(new Date());
        break;
      case "Last Week":
        startDate = startOfWeek(subDays(new Date(), 7));
        endDate = endOfWeek(subDays(new Date(), 7));
        break;
      case "This Month":
        startDate = startOfMonth(new Date());
        endDate = endOfMonth(new Date());
        break;
      default:
        return;
    }

    setRange([
      {
        startDate,
        endDate,
        key: "selection",
      },
    ]);
    setSelectedPreset(preset);
  };

 
  const handleRangeChange = (item: RangeKeyDict) => {
    const selection = item.selection;

  setRange([
    {
      startDate: selection.startDate ?? new Date(),  
      endDate: selection.endDate ?? new Date(),      
      key: selection.key ?? "default",
    }
  ]);
  };

  return (
    <div className="flex w-[872px] h-[440px] bg-white shadow-lg rounded-lg overflow-hidden border">
      
      {/* Sidebar with Presets */}
      <div className="w-1/4 bg-gray-100 p-4">
        <h3 className="text-lg font-bold mb-4">📅 Select Date</h3>
        {["Today", "This Week", "Last Week", "This Month"].map((preset) => (
          <button
            key={preset}
            onClick={() => handleSelect(preset)}
            className={`w-full text-left px-4 py-2 rounded-md mb-2 hover:bg-gray-200 ${
              selectedPreset === preset ? "bg-blue-500 text-white" : "bg-gray-100 text-black"
            }`}
          >
            {preset}
          </button>
        ))}
      </div>

      {/* Calendar Display */}
      <div className="flex-1 p-4">
        <h2 className="text-lg font-bold mb-4">
          {format(range[0].startDate ?? new Date(), "dd MMM yyyy")} -{" "}
          {format(range[0].endDate ?? new Date(), "dd MMM yyyy")}
        </h2>

        <DateRange
          editableDateInputs={true}
          onChange={handleRangeChange}
          moveRangeOnFirstSelection={false}
          ranges={range}
          months={2}
          direction="horizontal"
          className="w-full"
        />
      </div>
    </div>
  );
};

export default Calendar;
