import { DatePicker } from "@/components/date-picker";
import { useState } from "react";

const Home = () => {
  const [date, setDate] = useState<Date | undefined>(undefined);

  console.log(date);

  return (
    <div className="w-[200px] h-1/2">
      <DatePicker value={date} onChange={setDate} />
    </div>
  );
};

export default Home;
