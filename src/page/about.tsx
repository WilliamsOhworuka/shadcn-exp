import { Autocomplete } from "@/components/autocomplete";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { BoltIcon, TrashIcon } from "lucide-react";

const Input = (props: React.ComponentProps<"input">) => (
  <input
    {...props}
    type="text"
    className={cn(
      "w-full inline-block h-9 px-4 py-2 text-sm focus:outline-none",
      props.className
    )}
  />
);

const Cell = (props: React.ComponentProps<"td">) => (
  <td
    className={cn(
      "focus-within:ring-black focus-within:ring-1 focus-within:ring-offset-0 ring-inset",
      props.className
    )}
    {...props}
  />
);

export const About = () => {
  return (
    <div className="rounded-md border">
      <table className="w-full">
        <thead>
          <tr
            className="text-left [&>th]:py-2.5 [&>th]:border-b [&>th]:border-r [&>th:first-child]:rounded-tl-md [&>th:last-child]:rounded-tr-md
          [&>th:not(:first-child):not(:last-child)]:px-4 text-gray-600 text-sm bg-accent [&>th]:font-medium"
          >
            <th className="max-w-1.5">
              <span className="flex items-center justify-center">
                <Checkbox />
              </span>
            </th>
            <th>No</th>
            <th>Acccount</th>
            <th>Description</th>
            <th>Type</th>
            <th className="text-right">Amount</th>
            <th>
              <span className="flex items-center justify-center">
                <BoltIcon size={16} />
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-left [&>td]:border-b last:[&>td]:border-b-0 [&>td]:border-r">
            <td className="py-2">
              <span className="flex items-center justify-center">
                <Checkbox />
              </span>
            </td>
            <td className="px-4">1</td>
            <Cell>
              {/* <Autocomplete
                value={null}
                options={[
                  { label: "Option 1", value: "1" },
                  { label: "Option 2", value: "2" },
                  { label: "Option 3", value: "3" },
                ]}
                onChange={(value) => {
                  console.log(value);
                }}
                getOptionLabel={(option) => option?.label ?? ""}
                className="[&_input]:border-none [&_input]:focus:ring-0"
              /> */}
            </Cell>
            <Cell>
              <Input />
            </Cell>
            <Cell>
              <Select>
                <SelectTrigger className="h-9 border-none! w-full! focus-visible:ring-0">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Debit</SelectItem>
                  <SelectItem value="2">Credit</SelectItem>
                </SelectContent>
              </Select>
            </Cell>
            <Cell>
              <Input className="text-right" />
            </Cell>
            <td>
              <span className="flex items-center justify-center">
                <TrashIcon size={16} className="" />
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
