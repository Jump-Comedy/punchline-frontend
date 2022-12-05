import * as React from 'react';
import {Button, TextField} from "@mui/material";
import AdminLayout from "../../../components/layout/admin-layout";
import {useFormik} from "formik";
import {useAddVenueMutation} from "../../../store/apiSlice";

type AddVenueValidationError = {
    capacity?: string;
    name?: string
}
type AddVenueFormValues = {
    name: string;
    capacity: number
}
export default function Create(props: any) {

    const [addVenue, { isLoading }] = useAddVenueMutation();


    const validate = (values: AddVenueFormValues) => {
        const errors: AddVenueValidationError = {};
        if (values.capacity === 0) {
            errors.capacity = "Capacity must be non-zero"
        }
        return errors;
    };

    const formik = useFormik({
        initialValues: {
            name: '',
            capacity: 0,
        },
        validate,
        onSubmit: async (values) => {
            try {
                const result = await addVenue(values).unwrap()
                console.log("created ", result)
            } catch (e) {
               console.log("problem creating ", e)
            }
        },
    });



    return <AdminLayout>
        {formik.errors.capacity ? <div>{formik.errors.capacity}</div> : null}

        <form onSubmit={formik.handleSubmit}>
            <div className="grid grid-cols-1 gap-4">
                <TextField defaultValue={formik.values.name} name={"name"} label="Name" variant="outlined" onChange={formik.handleChange}/>
            </div>
            <div className="grid grid-cols-1 gap-4">
                <TextField defaultValue={formik.values.capacity} name={"capacity"} label="Capacity" variant="outlined" onChange={formik.handleChange}/>
            </div>
            <div>
                <Button type={"submit"} variant="contained">Create Venue</Button>
            </div>
        </form>
    </AdminLayout>
}