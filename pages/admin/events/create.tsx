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
    useGetCurrenciesQuery,
    useGetVenueArrangementsQuery
} from "../../../store/apiSlice";
import {useFormik} from "formik";
import {useAppDispatch} from "../../../store/store";
import {addMessages} from "../../../store/messages-slice";
interface CreateEventValues {
    venueArrangementId?: string;
    name?: string;
    description?: string;
    price?: number;
    currencyCode?: string;
    dateTime?: Dayjs
}
export default function CreateEvent() {

    const [addEvent, { isLoading }] = useAddEventMutation();
    const dispatch = useAppDispatch();

    const [venueArrangementId, setVenueArrangementId] = useState<string | undefined>();
    const [currencyCode, setCurrencyCode] = useState<string | undefined>();
    const formik = useFormik<CreateEventValues>({
        initialValues: {
            venueArrangementId: '',
            currencyCode: '',
            name: '',
            description: '',
            price: 20,
            dateTime: dayjs()
        },
        onSubmit: async (values) => {
            try {
                await addEvent(values).unwrap()
                dispatch(addMessages(["Event successfully created"]))
                formik.resetForm()
                console.log("success")
            } catch (e) {
                console.log("fail", e)
            }
        },
    });
    const { data: currencies = [] } = useGetCurrenciesQuery()

    const { data: venueArrangements = [] } = useGetVenueArrangementsQuery()

    useEffect(() => {
        if (venueArrangements.length !== 0) {
            formik.values.venueArrangementId = venueArrangements[0]?.id
        }
        if (currencies.length !== 0) {
            formik.values.currencyCode = currencies[0]?.code
        }
    }, [venueArrangements, currencies])


    return <AdminLayout>
        {<form onSubmit={formik.handleSubmit}>
            <div className="grid grid-cols-1 gap-4">
                <div>
                    <FormControl fullWidth>
                        <InputLabel>Venue</InputLabel>
                        <Select
                            id="venueArrangement"
                            label="Venue"
                            value={formik.values.venueArrangementId}
                            onChange={formik.handleChange}
                        >
                            {venueArrangements.map((v: any) => <MenuItem key={v.id} value={v.id}>{`${v.name}`}</MenuItem>)}
                        </Select>
                    </FormControl>
                </div>
                <div>
                    <TextField name="name"
                               onChange={formik.handleChange}
                               value={formik.values.name}
                               label="Name" variant="outlined"/>
                </div>
                <div>
                    <TextField multiline={true}
                               onChange={formik.handleChange}
                               value={formik.values.description}
                               name="description"
                               label="Description" variant="outlined"/>
                </div>
                <div>
                    <TextField onChange={formik.handleChange}
                                        value={formik.values.price} name="price" label="Price" variant="outlined"/>
                </div>
                <div>
                    <FormControl fullWidth>
                        <InputLabel>Currency</InputLabel>
                        <Select
                            defaultValue={currencyCode}
                            name="currencyCode"
                            onChange={formik.handleChange}
                            value={formik.values.currencyCode}
                            label="Currency"
                        >
                            {currencies.map((v: any) => <MenuItem key={v.code} value={v.code}>{`${v.name}`}</MenuItem>)}
                        </Select>
                    </FormControl>
                </div>
                <div>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimePicker

                            value={formik.values.dateTime}
                            onChange={(value) => formik.setFieldValue('dateTime', value)}
                            label="Date&Time picker"
                            renderInput={(params) => <TextField {...params}  type={"text"} name="dateTime"

                                                                />}
                        />
                    </LocalizationProvider>
                </div>
                <div>
                    <Button type={"submit"} variant="contained">Create Event</Button>
                </div>
            </div>
        </form>}
    </AdminLayout>
}

