import React from "react";

export function CityName({name}: {name: string}) {
    return <div className="font-sans p-1 bg-accent uppercase text-white text-xl text-center bg-indigo-900">{name}</div>
}