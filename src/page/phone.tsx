import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/plain.css";

export default function Phone() {
  const [phone, setPhone] = useState("");

  return (
    <div>
      <div className="flex flex-col items-center justify-center">
        <PhoneInput
          country="us"
          value={phone}
          onChange={setPhone}
          inputClass="disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm 
          focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] rounded rounded-md h-9!"
          buttonClass="rounded-l-md"
        />
      </div>
    </div>
  );
}
