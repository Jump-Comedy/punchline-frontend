import React from "react";

export function CityName({name}: {name: string}) {
    return <div className="p-1 bg-accent uppercase text-white text-2xl text-center bg-indigo-900">{name}</div>
}