/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";

import { Input } from "./ui/input";
import { Popover, PopoverAnchor, PopoverContent } from "./ui/popover";
import { Check, Loader, X } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface AutocompleteProps {
  value: any;
  async?: boolean;
  loading?: boolean;
  disabled?: boolean;
  freeSolo?: boolean;
  clearable?: boolean;
  options: any[];
  placeholder?: string;
  onBlur?: () => void;
  onChange: (value: any) => void;
  onInputChange?: (input: string) => void;
  getOptionLabel?: (option: any) => string;
  getOptionDisabled?: (option: any) => boolean;
  getOptionKey?: (option: any) => string;
  renderOption?: (option: any) => React.ReactNode;
  getOptionSelected?: (option: any) => boolean;
  emptyMessage?: string;
  className?: string;
}

export const Autocomplete = ({
  clearable = true,
  ...props
}: AutocompleteProps) => {
  // Get the option label from the props or use the default option label
  const getOptionLabel =
    props.getOptionLabel ?? ((option: any) => option.label || option);

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [filteredItems, setFilteredItems] = useState<any[]>(
    props.options || []
  );
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(getOptionLabel(props.value) ?? "");
  }, [props.value]);

  const onHandleNavigate = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const activeItem: HTMLLIElement | null | undefined =
      listRef.current?.querySelector("[data-state='active']");

    const lastItem = listRef.current?.lastElementChild;
    const firstItem = listRef.current?.firstElementChild;

    // If there is no active item, set the first or last item as active
    if (!activeItem) {
      switch (e.key) {
        case "ArrowDown":
          firstItem?.scrollIntoView({ behavior: "smooth" });
          firstItem?.setAttribute("data-state", "active");

          break;
        case "ArrowUp":
          lastItem?.scrollIntoView({ behavior: "smooth" });
          lastItem?.setAttribute("data-state", "active");

          break;
        default:
          break;
      }
    }

    const previousItem = activeItem?.previousElementSibling;
    const nextItem = activeItem?.nextElementSibling;

    // If there is an active item, navigate to the next or previous item
    switch (e.key) {
      case "ArrowDown":
        activeItem?.removeAttribute("data-state");

        if (nextItem) {
          nextItem?.setAttribute("data-state", "active");
        } else {
          firstItem?.setAttribute("data-state", "active");
        }

        break;

      case "ArrowUp":
        activeItem?.removeAttribute("data-state");

        if (previousItem) {
          previousItem?.setAttribute("data-state", "active");
        } else {
          lastItem?.setAttribute("data-state", "active");
        }
        break;

      case "Enter":
      case " ":
        activeItem?.click();
        activeItem?.removeAttribute("data-state");

        break;

      case "Escape":
        activeItem?.removeAttribute("data-state");
        setOpen(false);

        break;

      default:
        break;
    }
  };

  const onMouseEnter = (e: React.MouseEvent<HTMLLIElement>) => {
    // Remove the active state from the current active item
    const activeItem: HTMLLIElement | null | undefined =
      listRef.current?.querySelector("[data-state='active']");

    activeItem?.removeAttribute("data-state");
    e.currentTarget.setAttribute("data-state", "active");
  };

  const onMouseLeave = (e: React.MouseEvent<HTMLLIElement>) => {
    // Remove the active state from the current active item
    const activeItem: HTMLLIElement | null | undefined =
      listRef.current?.querySelector("[data-state='active']");

    activeItem?.removeAttribute("data-state");
    e.currentTarget.removeAttribute("data-state");
  };

  const handleBlur = () => {
    const prevValue = getOptionLabel(props.value) ?? "";

    if (!props.freeSolo && prevValue !== value) {
      setValue(prevValue);
    } else if (props.freeSolo && value) {
      props.onChange(value);
    }

    props.onBlur?.();

    if (props.async) {
      return;
    }

    setOpen(false);
    setFilteredItems(props.options);
  };

  const getOptionKey = (item: any, index: number) => {
    return props.getOptionKey?.(item) ?? (item.id || index);
  };

  const getOptionSelected = (item: any) => {
    return (
      props.getOptionSelected?.(item) ??
      getOptionLabel(item) === getOptionLabel(props.value)
    );
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    props.onInputChange?.(e.target.value);

    if (props.async) {
      return;
    }

    setFilteredItems(
      props.options.filter((item) =>
        getOptionLabel(item)
          ?.toLowerCase()
          .includes(e.target.value.toLowerCase())
      )
    );
  };

  const items = props.async ? props.options : filteredItems;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor className={cn("w-full", props.className)}>
        <div className="relative">
          <Input
            value={value}
            placeholder={props.placeholder ?? "Search"}
            onChange={handleInputChange}
            onClick={() => setOpen(true)}
            onKeyDown={onHandleNavigate}
            disabled={props.disabled ?? false}
            onBlur={handleBlur}
            className="pr-10"
          />
          {props.loading ? (
            <Loader
              className="absolute right-2 top-1/2 -translate-y-1/2 animate-spin"
              size={16}
            />
          ) : null}
          {clearable && !props.loading && props.value ? (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 size-6"
              onClick={() => {
                props.onChange(null);
              }}
            >
              <X size={16} />
            </Button>
          ) : null}
        </div>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="min-w-32 w-(--radix-popover-trigger-width) p-1"
      >
        <ul ref={listRef}>
          {items.length > 0
            ? items.map((item, index) => (
                <li
                  key={getOptionKey(item, index)}
                  className="pl-2 pr-8 py-1.5 text-sm data-[state=active]:bg-accent data-[state=disabled]:opacity-50 
                  data-[state=active]:text-accent-foreground rounded-sm select-none relative data-[selected=true]:bg-blue-50"
                  data-selected={getOptionSelected(item)}
                  data-state={index === 0 ? "active" : undefined}
                  onMouseMove={onMouseEnter}
                  onMouseLeave={onMouseLeave}
                  tabIndex={-1}
                  onClick={(e: React.MouseEvent<HTMLLIElement>) => {
                    const disabled = props.getOptionDisabled?.(item) ?? false;

                    if (disabled) {
                      e.currentTarget.setAttribute("data-state", "disabled");
                    }

                    props.onChange(item);
                    setValue(getOptionLabel(item) ?? "");
                    setOpen(false);
                  }}
                >
                  {props.renderOption?.(item) ?? getOptionLabel(item)}
                  {getOptionSelected(item) ? (
                    <Check
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-500"
                      size={16}
                    />
                  ) : null}
                </li>
              ))
            : null}

          {items.length === 0 && !props.loading ? (
            <li className="px-2 py-1.5 text-sm text-muted-foreground pointer-events-none">
              {props.emptyMessage ?? "No results found"}
            </li>
          ) : null}

          {items.length === 0 && props.loading ? (
            <li className="px-2 py-1.5 text-sm text-muted-foreground pointer-events-none">
              Loading...
            </li>
          ) : null}
        </ul>
      </PopoverContent>
    </Popover>
  );
};
