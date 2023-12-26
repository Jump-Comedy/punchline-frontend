import GooglePlacesAutocomplete from "react-google-places-autocomplete";
import * as React from "react";
import {useEffect, useState} from "react";
import {PlaceAddress} from "../models/models";

export default function Places({defaultValue, onChange, name}: {defaultValue?: {label: string, value: string}, name: string, onChange: (place: PlaceAddress) => void}) {
    const [value, setValue] = useState<any>()
    useEffect(() => {
        if (defaultValue) {
            setValue(defaultValue)
        }
    }, [defaultValue])
    const setMyValue = async (obj: any) => {
        console.log("obj is ", obj)
        setValue(obj)
        onChange({
            name: obj.label,
            id: obj.value.place_id
        })

    }
    return <div>
        <GooglePlacesAutocomplete
            selectProps={{
                name,
                value,
                onChange: setMyValue,
                classNames: {
                    input: () => "w-full text-base sm:text-sm",
                }
            }}
            autocompletionRequest={{
                componentRestrictions: {
                    country: ['ca', 'us'],
                }
            }}
        apiKey={process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY} />
    </div>
}
