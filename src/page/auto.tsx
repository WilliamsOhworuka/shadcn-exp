import { Autocomplete } from "@/components/autocomplete";
import { useState } from "react";

const options = [
    { label: "Williams", value: "1" },
    { label: "Johnson", value: "2" },
    { label: "Smith", value: "3" },
    { label: "Brown", value: "4" },
    { label: "Davis", value: "5" },
    { label: "Miller", value: "6" },
    { label: "Wilson", value: "7" },
    { label: "Moore", value: "8" },
    { label: "Taylor", value: "9" },
    { label: "Jackson", value: "10" },
    { label: "White", value: "11" },
    { label: "Harris", value: "12" },
    { label: "Martin", value: "13" },
    { label: "Thompson", value: "14" },
    { label: "Garcia", value: "15" },
    { label: "Martinez", value: "16" },
    { label: "Hernandez", value: "17" },
    { label: "Lopez", value: "18" },
    { label: "Gonzalez", value: "19" },
    { label: "Wilson", value: "20" },
    { label: "Anderson", value: "21" },
    { label: "Thomas", value: "22" },
    { label: "Taylor", value: "23" },
    { label: "Moore", value: "24" },
    { label: "Jackson", value: "25" },
];

export const Auto = () => {
    const [value, setValue] = useState<any>(null);

    return <div className="inline-flex items-center justify-center">
        <Autocomplete
            items={options}
            value={value as string}
            onChange={(value) => {
                setValue(value);
            }}
        />
    </div>;
};