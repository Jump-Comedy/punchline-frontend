import {useEffect, useState} from "react";
import {LocationResult} from "../models/models";

export default function useLocationInfo() {
    const [locationInfo, setLocationInfo] = useState<LocationResult | undefined>();

    useEffect(() => {
        const result = localStorage.getItem("location")
        if (result) {
            setLocationInfo((JSON.parse(result)))
        }
    }, [])

    return locationInfo
}