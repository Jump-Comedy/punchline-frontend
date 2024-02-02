//./components/Autocomplete.tsx

import classNames from "classnames";
import React, { memo, useRef, useState } from "react";

type Props = {
    items: any[];
    onChange(val: string): void;
    onSelect(val: any): void;
};

//we are using dropdown, input and menu component from daisyui
const Autocomplete = (props: Props) => {
    const { items, onChange, onSelect } = props;
    const ref = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    return (
        <div
            // use classnames here to easily toggle dropdown open
            className={classNames({
                "dropdown w-full z-10": true,
                "dropdown-open": open,
            })}
            ref={ref}
        >
            <input
                type="text"
                className="input input-bordered w-full"
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search for events"
                tabIndex={0}
            />
            {items.length !== 0 && <div className="dropdown-content bg-white border-solid border-l-2 border-r-2 border-b-2 border-t-0 jc-border-gray-600 rounded max-h-96 overflow-auto flex-col">
                <ul
                    tabIndex={0}
                    className="menu menu-compact "
                    // use ref to calculate the width of parent
                    style={{ width: ref.current?.clientWidth }}
                >
                    {items.map((item, index) => {
                        return (
                            <li
                                key={index}
                                tabIndex={index + 1}
                                className="w-full"
                            >
                                <a onClick={(e: any) => {
                                    e.preventDefault()
                                    onSelect(item);
                                //    setOpen(false);
                                }} href={"#"}>
                                    <div className={"flex flex-col"}>
                                        <div>{item.title}</div>
                                        <div className={"text-xs text-gray-500"}>{item.dates}</div>
                                    </div>
                                </a>
                            </li>
                        );
                    })}
                </ul>
                {/* add this part */}
            </div>}
        </div>
    );
};

export default memo(Autocomplete);
