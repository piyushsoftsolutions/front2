import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { Input } from "./input";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "./command";
import { Button } from "./button";
import { Plus, ChevronsUpDown } from "lucide-react";
import { cn } from "./utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

export interface AutocompleteOption {
  value: string;
  label: string;
  group?: string;
  description?: string;
  isHeader?: boolean; // For header/separator options
  disabled?: boolean;
  [key: string]: any;
}

export interface CreatableAutocompleteProps {
  value?: string | null;
  onChange?: (
    value: string | null,
    option?: AutocompleteOption,
  ) => void;
  onValueChange?: (value: string | null) => void; // Legacy support (deprecated)
  options: AutocompleteOption[];
  placeholder?: string;
  disabled?: boolean;

  // Search & Display
  searchable?: boolean; // If false, renders as simple dropdown (like SimpleAccountSelect)
  searchPlaceholder?: string; // Legacy support (deprecated)
  emptyText?: string; // Legacy support (deprecated)
  groupBy?: keyof AutocompleteOption;
  renderOption?: (
    option: AutocompleteOption,
    isActive: boolean,
  ) => React.ReactNode;
  noOptionsText?: string;
  loading?: boolean;

  // Quick Create
  allowCreate?: boolean; // Show + button for quick-add
  createLabel?: string;
  onCreateRender?: () => React.ReactNode; // Render form in dialog
  onCreateSuccess?: (newItem: any) => void; // Called when created (does NOT auto-select)

  // Validation
  required?: boolean;
  error?: string;
  className?: string;

  // Legacy support (deprecated)
  onCreate?: () => React.ReactNode; // @deprecated Use onCreateRender instead
}

export function Autocomplete({
  value,
  onChange,
  onValueChange, // Legacy support
  options,
  placeholder = "Search or create...",
  disabled = false,
  searchable = true,
  searchPlaceholder, // Legacy support (ignored)
  emptyText, // Legacy support
  groupBy,
  renderOption,
  onCreateRender,
  onCreate, // Legacy support
  createLabel = "Create new",
  noOptionsText,
  loading = false,
  allowCreate = false,
  onCreateSuccess,
  required = false,
  error,
  className,
}: CreatableAutocompleteProps) {
  // Support both onChange and onValueChange (legacy)
  const handleValueChange = (
    val: string | null,
    option?: AutocompleteOption,
  ) => {
    if (onChange) {
      onChange(val, option);
    }
    if (onValueChange) {
      onValueChange(val);
    }
  };

  // Support legacy noOptionsText names
  const effectiveNoOptionsText =
    noOptionsText || emptyText || "No results found.";
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false); // Track if user is actively typing
  const [showCreateDialog, setShowCreateDialog] =
    useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<
    number | null
  >(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const commandListRef = useRef<HTMLDivElement>(null);

  // Support both new and legacy onCreate
  const createRenderFunction = onCreateRender || onCreate;
  const showCreateButton = allowCreate || !!onCreate;

  // Filter out header options (they're for visual grouping only)
  const selectableOptions = options.filter(
    (opt) => !opt.isHeader,
  );

  // Sync input with selected value
  useEffect(() => {
    if (value !== undefined && value !== null) {
      const selected = selectableOptions.find(
        (opt) => opt.value === value,
      );
      setInputValue(selected ? selected.label : "");
    } else {
      setInputValue("");
    }
  }, [value]); // Only depend on value, not selectableOptions

  // Filter options (only if searchable AND user is typing)
  const filteredOptions = searchable && isTyping
    ? selectableOptions.filter(
        (option) =>
          option.label
            .toLowerCase()
            .includes(inputValue.toLowerCase()) ||
          option.value
            .toLowerCase()
            .includes(inputValue.toLowerCase()) ||
          (option.description &&
            option.description
              .toLowerCase()
              .includes(inputValue.toLowerCase())),
      )
    : selectableOptions; // Show all options when not typing

  const groupedOptions = groupBy
    ? filteredOptions.reduce<
        Record<string, AutocompleteOption[]>
      >((acc, option) => {
        const key = (option[groupBy] as string) || "Other";
        if (!acc[key]) acc[key] = [];
        acc[key].push(option);
        return acc;
      }, {})
    : { "": filteredOptions };

  const allOptionsFlat = Object.values(groupedOptions).flat();

  // Keyboard navigation
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (!open) {
      if (e.key === "ArrowDown") setOpen(true);
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        setHighlightedIndex((prev) => {
          const next =
            prev === null
              ? 0
              : Math.min(prev + 1, allOptionsFlat.length - 1);
          scrollIntoView(next);
          return next;
        });
        e.preventDefault();
        break;
      case "ArrowUp":
        setHighlightedIndex((prev) => {
          const next =
            prev === null
              ? allOptionsFlat.length - 1
              : Math.max(prev - 1, 0);
          scrollIntoView(next);
          return next;
        });
        e.preventDefault();
        break;
      case "Enter":
        if (highlightedIndex !== null) {
          handleSelect(allOptionsFlat[highlightedIndex]);
        }
        e.preventDefault();
        break;
      case "Escape":
        setOpen(false);
        break;
    }
  };

  const scrollIntoView = (index: number) => {
    const list = commandListRef.current;
    if (!list) return;
    const item = list.querySelectorAll("[role='option']")[
      index
    ] as HTMLElement;
    if (item) item.scrollIntoView({ block: "nearest" });
  };

  const handleSelect = (option: AutocompleteOption) => {
    handleValueChange(option.value, option);
    setInputValue(option.label);
    setOpen(false);
    setIsTyping(false); // Reset typing flag
  };

  const handleCreate = () => {
    setShowCreateDialog(true);
    setOpen(false);
    setIsTyping(false); // Reset typing flag
  };

  const handleCreateDialogClose = (newItem?: any) => {
    setShowCreateDialog(false);
    // Call the success callback if provided (does NOT auto-select)
    if (newItem && onCreateSuccess) {
      onCreateSuccess(newItem);
    }
    // Dropdown will refresh with new options automatically via props
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (!open) setOpen(true);
    setHighlightedIndex(null);
    setIsTyping(true);
  };

  const handleInputClick = () => {
    // When clicking the input, just open dropdown - keep showing current selection
    setOpen(true);
  };

  const handleInputFocus = () => {
    // When focusing the input, just open dropdown - keep showing current selection
    setOpen(true);
  };

  const handleClickOutside = useCallback(
    (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setIsTyping(false); // Reset typing flag
        // Reset input to show selected value label when clicking outside
        if (value !== undefined && value !== null) {
          const selected = selectableOptions.find(
            (opt) => opt.value === value,
          );
          setInputValue(selected ? selected.label : "");
        } else {
          setInputValue("");
        }
      }
    },
    [containerRef, value, selectableOptions],
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
  }, [handleClickOutside]);

  // Render simple dropdown mode (like SimpleAccountSelect)
  if (!searchable) {
    return (
      <>
        <div className="flex gap-2 items-start">
          <div className="flex-1">
            <Select
              value={value || ""}
              onValueChange={(val) =>
                handleValueChange(val || null)
              }
              disabled={disabled}
            >
              <SelectTrigger
                className={cn(
                  className,
                  error && "border-red-500",
                )}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {selectableOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    <div className="flex flex-col">
                      <span>{option.label}</span>
                      {option.description && (
                        <span className="text-sm text-muted-foreground">
                          {option.description}
                        </span>
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error && (
              <p className="text-xs text-red-500 mt-1">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Create Dialog */}
        <Dialog
          open={showCreateDialog}
          onOpenChange={(open) =>
            !open && handleCreateDialogClose()
          }
        >
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{createLabel}</DialogTitle>
              <DialogDescription>
                Fill in the details below to create a new entry.
              </DialogDescription>
            </DialogHeader>
            {createRenderFunction && createRenderFunction()}
          </DialogContent>
        </Dialog>
      </>
    );
  }

  // Render searchable autocomplete mode (default)
  return (
    <>
      <div className="flex gap-2 items-start">
        <div ref={containerRef} className="relative flex-1">
          <Input
            value={inputValue || ""}
            onChange={handleInputChange}
            onClick={handleInputClick}
            onFocus={handleInputFocus}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            role="combobox"
            aria-expanded={open}
            aria-autocomplete="list"
            aria-controls="autocomplete-listbox"
            className={cn(
              "w-full",
              error && "border-red-500",
              className,
            )}
          />
          {error && (
            <p className="text-xs text-red-500 mt-1">{error}</p>
          )}

          {open && (
            <div
              id="autocomplete-listbox"
              role="listbox"
              className="absolute z-50 w-full mt-1 bg-background border border-border shadow-lg rounded-md max-h-64 overflow-auto"
            >
              <Command
                ref={commandListRef}
                shouldFilter={false}
              >
                <CommandList>
                  {showCreateButton && (
                    <CommandGroup>
                      <CommandItem
                        key="create-new-item"
                        onSelect={handleCreate}
                        className="text-primary flex items-center gap-2"
                      >
                        <Plus className="h-4 w-4" />
                        {createLabel}
                      </CommandItem>
                    </CommandGroup>
                  )}

                  {loading ? (
                    <CommandEmpty>Loading...</CommandEmpty>
                  ) : filteredOptions.length === 0 ? (
                    <CommandEmpty>
                      {showCreateButton && (
                        <Button
                          variant="link"
                          size="sm"
                          className="mt-1 h-auto p-0"
                          onClick={handleCreate}
                        >
                          {createLabel}
                        </Button>
                      )}
                      {effectiveNoOptionsText}
                    </CommandEmpty>
                  ) : (
                    Object.keys(groupedOptions).map((group) => (
                      <CommandGroup
                        key={group}
                        heading={
                          group &&
                          group !== "Other" &&
                          group !== ""
                            ? group
                            : undefined
                        }
                      >
                        {groupedOptions[group].map((option) => {
                          const globalIndex =
                            allOptionsFlat.findIndex(
                              (o) => o.value === option.value,
                            );
                          const isActive =
                            highlightedIndex === globalIndex;
                          return (
                            <CommandItem
                              key={option.value}
                              onSelect={() =>
                                handleSelect(option)
                              }
                              className={cn(
                                "flex flex-col items-start py-2",
                                isActive &&
                                  "bg-accent text-accent-foreground",
                                option.disabled &&
                                  "opacity-50 cursor-not-allowed",
                              )}
                              disabled={option.disabled}
                              role="option"
                            >
                              {renderOption ? (
                                renderOption(option, isActive)
                              ) : (
                                <>
                                  <span className="font-medium">
                                    {option.label}
                                  </span>
                                  {option.description && (
                                    <span className="text-xs text-muted-foreground mt-0.5">
                                      {option.description}
                                    </span>
                                  )}
                                </>
                              )}
                            </CommandItem>
                          );
                        })}
                      </CommandGroup>
                    ))
                  )}
                </CommandList>
              </Command>
            </div>
          )}
        </div>
      </div>

      {/* Create Dialog */}
      <Dialog
        open={showCreateDialog}
        onOpenChange={(open) =>
          !open && handleCreateDialogClose()
        }
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{createLabel}</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new entry.
            </DialogDescription>
          </DialogHeader>
          {createRenderFunction && createRenderFunction()}
        </DialogContent>
      </Dialog>
    </>
  );
}