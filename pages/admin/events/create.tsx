import * as React from 'react';
import {Button, FormControl, InputLabel, MenuItem, Select, TextField} from "@mui/material";
import {DateTimePicker} from "@mui/x-date-pickers";
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import dayjs, {Dayjs} from 'dayjs';
import AdminLayout from "../../../components/layout/admin-layout";
import {FormEvent, useEffect, useState} from "react";
import {
    useAddEventMutation,
    useAddVenueMutation,
    useGetCurrenciesQuery,
    useGetVenueArrangementsQuery
} from "../../../store/apiSlice";

export default function CreateEvent() {

    const [addEvent, { isLoading }] = useAddEventMutation();

    const [venueArrangementId, setVenueArrangementId] = useState<string | undefined>();
    const [name, setName] = useState<string>();
    const [description, setDescription] = useState<string>();
    const [price, setPrice] = useState<string>();
    const [currencyCode, setCurrencyCode] = useState<string | undefined>();
    const [dateTime, setDateTime] = useState<Dayjs | null>(dayjs('2014-08-18T21:11:54'));

    const {
        data: currencies = [],
        isError: isGetCurrenciesQueryError,
        isSuccess: isGetCurrenciesQuerySuccess,
    } = useGetCurrenciesQuery()

    const {
        data: venueArrangements = [],
        isError: isGetVenueArrangementsError,
        isSuccess: isGetVenueArrangementsSuccess
    } = useGetVenueArrangementsQuery()

    useEffect(() => {
        if (venueArrangements.length !== 0) {
            setVenueArrangementId(venueArrangements[0]?.id)
        }
        if (currencies.length !== 0) {
            setCurrencyCode(currencies[0].code)
        }

    }, [venueArrangements, currencies])


    const handleDateTimeChange = (newValue: Dayjs | null) => {
        setDateTime(newValue)
    };

    const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const payload = {
            venueArrangementId, name, price, dateTime, description, currencyCode
        }
        try {
            await addEvent(payload).unwrap()
            console.log("success")
        } catch (e) {
            console.log("fail", e)
        }
    }


    return <AdminLayout>
        {currencyCode && venueArrangementId && <form onSubmit={handleFormSubmit}>
            <div className="grid grid-cols-1 gap-4">
                <div>
                    <FormControl fullWidth>
                        <InputLabel>Venue</InputLabel>
                        <Select
                            id="venueArrangement"
                            defaultValue={venueArrangementId}
                            label="Venue"
                            onChange={(e) => setVenueArrangementId(e.target.value)}
                        >
                            {venueArrangements.map((v: any) => <MenuItem key={v.id} value={v.id}>{`${v.name}`}</MenuItem>)}
                        </Select>
                    </FormControl>
                </div>
                <div>
                    <TextField onChange={event => setName(event.target.value)} name="name"
                               label="Name" variant="outlined"/>
                </div>
                <div>
                    <TextField multiline={true} onChange={event => setDescription(event.target.value)} name="name"
                               label="Description" variant="outlined"/>
                </div>
                <div>
                    <TextField onChange={e => setPrice(e.target.value)} name="price" label="Price" variant="outlined"/>
                </div>
                <div>
                    <FormControl fullWidth>
                        <InputLabel>Currency</InputLabel>
                        <Select
                            defaultValue={currencyCode}
                            label="Currency"
                            onChange={(e) => setCurrencyCode(e.target.value)}
                        >
                            {currencies.map((v: any) => <MenuItem key={v.code} value={v.code}>{`${v.name}`}</MenuItem>)}
                        </Select>
                    </FormControl>
                </div>
                <div>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimePicker
                            label="Date&Time picker"
                            onChange={handleDateTimeChange}
                            renderInput={(params) => <TextField {...params} />}
                            value={dateTime}/>
                    </LocalizationProvider>
                </div>
                <div>
                    <Button type={"submit"} variant="contained">Create Event</Button>
                </div>
            </div>
        </form>}
        {!currencyCode && <div>Please configure a currency first.</div>}
        {!venueArrangementId && <div>Please configure a venue first.</div>}
    </AdminLayout>
}

