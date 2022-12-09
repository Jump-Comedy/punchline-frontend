import * as React from 'react';
import {Button, TextField} from "@mui/material";
import AdminLayout from "../../../components/layout/admin-layout";
import {useFormik} from "formik";
import {useAddVenueMutation} from "../../../store/apiSlice";
import {useAppDispatch} from "../../../store/store";
import {addMessages} from "../../../store/messages-slice";

type AddVenueValues = {
    name: string;
    capacity: number
}
export default function Create(props: any) {

    const [addVenue ] = useAddVenueMutation();
    const dispatch = useAppDispatch();

    const formik = useFormik<AddVenueValues>({
        initialValues: {
            name: '',
            capacity: 0,
        },
        onSubmit: async (values) => {
            try {
                await addVenue(values).unwrap()
                dispatch(addMessages(["Venue successfully created"]))
                formik.resetForm()
            } catch (e) {
                dispatch(addMessages(["Problem creating venue"]))
            }
        },
    });

    return <AdminLayout>
        <form onSubmit={formik.handleSubmit}>
            <div className="grid grid-cols-1 gap-4">
                <TextField value={formik.values.name} name={"name"} label="Name" variant="outlined" onChange={formik.handleChange}/>
            </div>
            <div className="grid grid-cols-1 gap-4">
                <TextField value={formik.values.capacity} name={"capacity"} label="Capacity" variant="outlined" onChange={formik.handleChange}/>
            </div>
            <div>
                <Button type={"submit"} variant="contained">Create Venue</Button>
            </div>
        </form>
    </AdminLayout>
}