import {useGetRegionsQuery} from "../store/apiSlice";
import {Form, Formik} from "formik";
import {useSelector} from "react-redux";
import {assignRegion, fetchCart, RegionStatus, selectRegionStatus} from "../store/cart-slice";
import {SelectInput} from "./forms/select-input";
import * as React from "react";
import {useAppDispatch} from "../store/store";

type RegionSelectorValues = {
    id: string
}
export default function RegionSelector() {
    const {data: regions = []} = useGetRegionsQuery()
    const regionStatus = useSelector(selectRegionStatus)
    const dispatch = useAppDispatch()

    return <Formik initialValues={{id: ''}} onSubmit={(values: RegionSelectorValues) => {
        const region = regions.find(r => r.id === values.id)
        localStorage.setItem("region", JSON.stringify(region))
        dispatch(assignRegion())
        dispatch(fetchCart())
    }}>{props => <Form>
        <div className={`modal ${regionStatus === RegionStatus.INITIALIZED_NOT_ASSIGNED ? 'modal-open' : ''}`}>
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Select a Country</h3>
                    <div className="py-4">
                        <div className="mb-3">
                            {regions.length > 1 && <SelectInput label="Select a Region" className="select select-bordered"
                                         name="id" optionDisplayField="name"
                                         optionValueField="id" defaultDisplay="Choose a country"
                                         options={regions}/>}
                        </div>
                    </div>
                    <div className="modal-action">
                        <button type={"submit"} className={"btn btn-primary"}>Select</button>
                    </div>
                </div>
        </div>

    </Form>}</Formik>
}